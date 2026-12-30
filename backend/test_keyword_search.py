
from app.retrieval.vector_store import client
from app.retrieval.keyword_search import (
    load_documents,
    build_bm25_index,
    keyword_search,
)


def main():
    documents = load_documents()
    print(f"Loaded {len(documents)} text chunks.")

    bm25 = build_bm25_index(documents)

    query = input("\nEnter a psychology question: ")
    results = keyword_search(query, documents, bm25, top_k=5)

    for rank, result in enumerate(results, start=1):
        print(f"\n--- Result {rank} ---")
        print(f"BM25 score: {result['score']:.4f}")
        print(f"Book: {result['book_name']}")
        print(f"Page: {result['page']}")
        print(f"Text: {result['text'][:800]}")


if __name__ == "__main__":
    try:
        main()
    finally:
        client.close()
