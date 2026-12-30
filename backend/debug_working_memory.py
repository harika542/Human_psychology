from app.retrieval.vector_store import client
from app.retrieval.hybrid_search import hybrid_search
from app.retrieval.reranker import rerank_results


def main():
    query = "What is working memory?"

    candidates = hybrid_search(query, top_k=20)
    results = rerank_results(query, candidates, top_k=10)

    for rank, result in enumerate(results, start=1):
        print(f"\n--- Result {rank} ---")
        print(f"Book: {result['book_name']}")
        print(f"Page: {result['page']}")
        print(f"Rerank score: {result['rerank_score']:.4f}")
        print(f"Text: {result['text'][:1000]}")


if __name__ == "__main__":
    try:
        main()
    finally:
        client.close()