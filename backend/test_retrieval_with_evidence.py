from app.retrieval.vector_store import client
from app.retrieval.hybrid_search import hybrid_search
from app.retrieval.reranker import rerank_results
from app.retrieval.evidence_checker import check_evidence


def main():
    query = input("Enter a psychology question: ")

    # 1. Retrieve candidate passages.
    candidates = hybrid_search(query, top_k=20)

    # 2. Rerank the candidates.
    passages = rerank_results(query, candidates, top_k=5)

    # 3. Check whether the retrieved text has enough query-word overlap.
    evidence = check_evidence(query, passages)

    print("\n========== EVIDENCE CHECK ==========")
    print(f"Question: {query}")
    print(f"Sufficient: {evidence['sufficient']}")
    print(f"Coverage: {evidence['coverage']}")
    print(f"Reason: {evidence['reason']}")

    # 4. Display the evidence for inspection.
    print("\n========== RETRIEVED PASSAGES ==========")

    for rank, passage in enumerate(passages, start=1):
        print(f"\n--- Passage {rank} ---")
        print(f"Book: {passage['book_name']}")
        print(f"Page: {passage['page']}")
        print(f"Text: {passage['text'][:700]}")

    # 5. Report the next action.
    if evidence["sufficient"]:
        print("\nNext action: Ready for answer generation.")
    else:
        print("\nNext action: More evidence is needed.")


if __name__ == "__main__":
    try:
        main()
    finally:
        client.close()