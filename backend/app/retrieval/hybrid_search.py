
from qdrant_client import models

from app.embeddings.embedding_model import generate_embeddings
from app.retrieval.vector_store import client, COLLECTION_NAME

from app.retrieval.keyword_search import (
    get_bm25_resources,
    keyword_search,
)



def semantic_search(
    query: str,
    top_k: int = 10,
    book_name: str | None = None,
):
    """Retrieve passages using vector similarity and optional metadata filtering."""

    query_embedding = generate_embeddings([query])[0]

    query_filter = None

    if book_name:
        query_filter = models.Filter(
            must=[
                models.FieldCondition(
                    key="book_name",
                    match=models.MatchValue(value=book_name),
                )
            ]
        )

    results = client.query_points(
        collection_name=COLLECTION_NAME,
        query=query_embedding.tolist(),
        query_filter=query_filter,
        limit=top_k,
        with_payload=True,
    ).points

    passages = []

    for result in results:
        payload = result.payload or {}

        passages.append({
            "text": payload.get("text", ""),
            "book_name": payload.get("book_name", "Unknown"),
            "page": payload.get("page", "Unknown"),
            "score": float(result.score),
            "id": str(result.id),
        })

    return passages


def reciprocal_rank_fusion(
    semantic_results,
    keyword_results,
    rrf_k: int = 60,
    top_k: int = 5,
):
    """Combine ranked results using Reciprocal Rank Fusion."""

    fused_scores = {}
    passage_data = {}

    for results in [semantic_results, keyword_results]:
        for rank, passage in enumerate(results, start=1):
            passage_id = passage.get("id")

            if passage_id is None:
                passage_id = (
                    passage.get("book_name", "Unknown"),
                    passage.get("page", "Unknown"),
                    passage.get("text", ""),
                )

            fused_scores[passage_id] = (
                fused_scores.get(passage_id, 0.0)
                + 1.0 / (rrf_k + rank)
            )

            passage_data[passage_id] = passage

    ranked_ids = sorted(
        fused_scores,
        key=fused_scores.get,
        reverse=True,
    )

    fused_results = []

    for passage_id in ranked_ids[:top_k]:
        passage = passage_data[passage_id].copy()
        passage["rrf_score"] = fused_scores[passage_id]
        fused_results.append(passage)

    return fused_results




def hybrid_search(
    query: str,
    top_k: int = 5,
    book_name: str | None = None,
):
    """Combine semantic and keyword retrieval using cached BM25."""

    documents, bm25 = get_bm25_resources()

    if book_name and not any(
        doc["book_name"] == book_name for doc in documents
    ):
        return []

    semantic_results = semantic_search(
        query,
        top_k=20,
        book_name=book_name,
    )

    keyword_results = keyword_search(
        query,
        documents,
        bm25,
        top_k=20,
        book_name=book_name,
    )

    return reciprocal_rank_fusion(
        semantic_results,
        keyword_results,
        top_k=20,
    )

