

from app.retrieval.vector_store import client
from app.retrieval.hybrid_search import (
    semantic_search,
    reciprocal_rank_fusion,
)
from app.retrieval.keyword_search import (
    load_documents,
    build_bm25_index,
    keyword_search,
)


def print_results(title, results):
    print(f"\n========== {title} ==========")

    if not results:
        print("No results found.")
        return

    for rank, result in enumerate(results, start=1):
        print(f"\n--- Result {rank} ---")
        print(f"Book: {result.get('book_name', 'Unknown')}")
        print(f"Page: {result.get('page', 'Unknown')}")

        if "score" in result:
            print(f"Score: {result['score']:.6f}")

        if "rrf_score" in result:
            print(f"RRF score: {result['rrf_score']:.6f}")

        print(f"Text: {result.get('text', '')[:500]}")


def main():
    query = input("Enter a psychology question: ")

    # 1. Semantic retrieval
    semantic_results = semantic_search(query, top_k=10)
    print_results("SEMANTIC SEARCH", semantic_results)

    # 2. BM25 keyword retrieval
    documents = load_documents()
    bm25 = build_bm25_index(documents)
    keyword_results = keyword_search(
        query, documents, bm25, top_k=10
    )
    print_results("BM25 KEYWORD SEARCH", keyword_results)

    # 3. Reciprocal Rank Fusion
    fused_results = reciprocal_rank_fusion(
        semantic_results,
        keyword_results,
        top_k=10,
    )
    print_results("RRF FUSED RESULTS", fused_results)


if __name__ == "__main__":
    try:
        main()
    finally:
        client.close()
