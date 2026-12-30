
from app.retrieval.vector_store import client
from app.retrieval.hybrid_search import (
    semantic_search,
    hybrid_search,
)
from app.retrieval.reranker import rerank_results


def evaluate_query(query: str):
    print("\n" + "=" * 70)
    print(f"QUESTION: {query}")
    print("=" * 70)

    # 1. Semantic search
    semantic_results = semantic_search(query, top_k=5)

    # 2. Hybrid search using RRF
    hybrid_results = hybrid_search(query, top_k=20)

    # 3. Rerank the hybrid candidates
    reranked_results = rerank_results(
        query,
        hybrid_results,
        top_k=5,
    )

    methods = [
        ("SEMANTIC SEARCH", semantic_results),
        ("HYBRID SEARCH (RRF)", hybrid_results[:5]),
        ("HYBRID + RERANKING", reranked_results),
    ]

    for method_name, results in methods:
        print(f"\n--- {method_name} ---")

        for rank, result in enumerate(results, start=1):
            print(f"\nRank: {rank}")
            print(f"Book: {result.get('book_name', 'Unknown')}")
            print(f"Page: {result.get('page', 'Unknown')}")

            if "rerank_score" in result:
                print(
                    f"Rerank score: "
                    f"{result['rerank_score']:.4f}"
                )

            print(f"Text: {result['text'][:350]}")


def main():
    test_queries = [
        "What is general adaptation syndrome?",
        "What is the fight-or-flight response?",
        "What is classical conditioning?",
        "What is working memory?",
        "What is observational learning?",
    ]

    for query in test_queries:
        evaluate_query(query)


if __name__ == "__main__":
    try:
        main()
    finally:
        client.close()
