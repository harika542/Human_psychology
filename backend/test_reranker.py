
from app.retrieval.vector_store import client
from app.retrieval.hybrid_search import hybrid_search
from app.retrieval.reranker import rerank_results


def main():
    query = input("Enter a psychology question: ")

    # Step 1: Retrieve candidate passages.
    candidates = hybrid_search(query, top_k=20)

    # Step 2: Rerank candidates and keep the best five.
    results = rerank_results(
        query,
        candidates,
        top_k=5,
    )

    for rank, result in enumerate(results, start=1):
        print(f"\n--- Reranked Result {rank} ---")
        print(f"Rerank score: {result['rerank_score']:.4f}")
        print(f"Book: {result['book_name']}")
        print(f"Page: {result['page']}")
        print(f"Text: {result['text'][:800]}")


if __name__ == "__main__":
    try:
        main()
    finally:
        client.close()
