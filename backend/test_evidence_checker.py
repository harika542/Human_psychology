from app.retrieval.evidence_checker import check_evidence


def main():
    query = "What is working memory?"

    good_passages = [
        {
            "text": (
                "Working memory is the form of memory used to hold "
                "information temporarily while performing a task."
            )
        }
    ]

    empty_passages = []

    print("Test 1: Relevant passage")
    print(check_evidence(query, good_passages))

    print("\nTest 2: No retrieved passages")
    print(check_evidence(query, empty_passages))


if __name__ == "__main__":
    main()