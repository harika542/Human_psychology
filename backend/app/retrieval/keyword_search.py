

import re
from functools import lru_cache

from rank_bm25 import BM25Okapi
from app.retrieval.vector_store import client, COLLECTION_NAME


def load_documents():
    """Load stored text chunks from Qdrant."""

    documents = []
    offset = None

    while True:
        records, next_offset = client.scroll(
            collection_name=COLLECTION_NAME,
            limit=256,
            offset=offset,
            with_payload=True,
            with_vectors=False,
        )

        for record in records:
            payload = record.payload or {}
            text = payload.get("text", "").strip()

            if text:
                documents.append({
                    "id": str(record.id),
                    "text": text,
                    "book_name": payload.get("book_name", "Unknown"),
                    "page": payload.get("page", "Unknown"),
                })

        if next_offset is None:
            break

        offset = next_offset

    return documents


def tokenize(text: str) -> list[str]:
    """Convert text into lowercase words without punctuation."""

    return re.findall(r"\b[a-zA-Z]+\b", text.lower())


def build_bm25_index(documents):
    """Build a BM25 keyword-search index."""

    tokenized_documents = [
        tokenize(document["text"])
        for document in documents
    ]

    return BM25Okapi(tokenized_documents)


@lru_cache(maxsize=1)
def get_bm25_resources():
    """Load documents and build the BM25 index once."""

    documents = load_documents()
    bm25 = build_bm25_index(documents)

    print(f"BM25 index initialized with {len(documents)} documents.")

    return documents, bm25


def keyword_search(
    query: str,
    documents=None,
    bm25=None,
    top_k: int = 5,
    book_name: str | None = None,
):
    """Search the reusable BM25 index for relevant passages."""

    if documents is None or bm25 is None:
        documents, bm25 = get_bm25_resources()

    if not documents:
        return []

    query_tokens = tokenize(query)

    if not query_tokens:
        return []

    scores = bm25.get_scores(query_tokens)
    results = []

    # Rank the full corpus, then apply the optional book filter.
    ranked_indices = scores.argsort()[::-1]

    for index in ranked_indices:
        document = documents[index]

        if scores[index] <= 0:
            break

        if book_name and document["book_name"] != book_name:
            continue

        results.append({
            **document,
            "score": float(scores[index]),
        })

        if len(results) >= top_k:
            break

    return results


