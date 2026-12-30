
from app.retrieval.hybrid_search import hybrid_search
from app.retrieval.reranker import rerank_results
from app.retrieval.evidence_checker import check_evidence
from app.generation.answer_generator import generate_answer
from app.retrieval.vector_store import close_vector_store

def ask_psychology_question(query: str) -> dict:
    # 1. Retrieve relevant passages using hybrid search.
    retrieved_passages = hybrid_search(query, top_k=20)

    # 2. Rerank passages by relevance to the question.
    reranked_passages = rerank_results(
        query,
        retrieved_passages,
        top_k=5,
    )

    # 3. Check whether the passages provide sufficient evidence.
    evidence = check_evidence(query, reranked_passages)

    if not evidence["sufficient"]:
        return {
            "answer": (
                "I could not find sufficient supporting evidence "
                "in the psychology knowledge base."
            ),
            "sources": [],
            "evidence": evidence,
        }

    # 4. Generate an answer from the retrieved evidence.
    result = generate_answer(query, reranked_passages)

    result["evidence"] = evidence
    return result



if __name__ == "__main__":
    try:
        question = input("Enter a psychology question: ").strip()

        if not question:
            print("Please enter a question.")
        else:
            result = ask_psychology_question(question)

            print("\n--- Answer ---")
            print(result["answer"])

            print("\n--- Sources ---")
            if result["sources"]:
                for source in result["sources"]:
                    print(
                        f'{source["book_name"]}, '
                        f'page {source["page"]}'
                    )
            else:
                print("No sources available.")

            print("\n--- Evidence Check ---")
            print("Sufficient:", result["evidence"]["sufficient"])
            print("Reason:", result["evidence"]["reason"])

    finally:
        close_vector_store()

