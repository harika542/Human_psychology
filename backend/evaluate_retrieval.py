from app.retrieval.vector_store import client
from app.retrieval.hybrid_search import semantic_search, hybrid_search
from app.retrieval.reranker import rerank_results 
from evolution_dataset import evaluation_cases


def hit_rate_at_k(results, relevant_pages, k=5):
    """Return 1 if at least one relevant passage appears in the top k."""
    relevant_pages = set(relevant_pages)

    for result in results[:k]:
        page_key = (result["book_name"], result["page"])
        if page_key in relevant_pages:
            return 1

    return 0


def reciprocal_rank(results, relevant_pages):
    """Return the reciprocal rank of the first relevant passage."""
    relevant_pages = set(relevant_pages)

    for rank, result in enumerate(results, start=1):
        page_key = (result["book_name"], result["page"])

        if page_key in relevant_pages:
            return 1 / rank

    return 0


def main():
    methods = {
        "Semantic Search": [],
        "Hybrid Search": [],
        "Hybrid + Reranking": [],
    }

    try:
        for case in evaluation_cases:
            query = case["question"]
            relevant_pages = set(case["relevant_pages"])

            semantic_results = semantic_search(query, top_k=5)
            hybrid_results = hybrid_search(query, top_k=20)
            reranked_results = rerank_results(
                query, hybrid_results, top_k=5
            )

            results_by_method = {
                "Semantic Search": semantic_results,
                "Hybrid Search": hybrid_results[:5],
                "Hybrid + Reranking": reranked_results,
            }

            print(f"\nQuestion: {query}")

            for method_name, results in results_by_method.items():
                hit = hit_rate_at_k(results, relevant_pages, k=5)
                rr = reciprocal_rank(results, relevant_pages)

                methods[method_name].append((hit, rr))

                print(
                    f"{method_name}: "
                    f"Hit@5={hit}, MRR contribution={rr:.3f}"
                )

        print("\n========== FINAL EVALUATION ==========")

        for method_name, scores in methods.items():
            hit_rate = sum(hit for hit, _ in scores) / len(scores)
            mrr = sum(rr for _, rr in scores) / len(scores)

            print(f"\n{method_name}")
            print(f"Hit Rate@5: {hit_rate:.3f}")
            print(f"MRR:        {mrr:.3f}")

    finally:
        client.close()


if __name__ == "__main__":
    main()