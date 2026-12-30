
from app.retrieval.vector_store import client
from app.retrieval.hybrid_search import hybrid_search


def main():
    query = "What is working memory?"

    print("\n========== UNFILTERED SEARCH ==========")

    all_results = hybrid_search(query)

    for result in all_results[:5]:
        print(
            result["book_name"],
            "| Page:",
            result["page"],
        )

    print("\n========== FILTERED SEARCH ==========")

    selected_book = "textbook-noba (1).pdf"

    filtered_results = hybrid_search(
        query,
        book_name=selected_book,
    )

    for result in filtered_results[:5]:
        print(
            result["book_name"],
            "| Page:",
            result["page"],
        )

    # Verify that every filtered result comes from the selected book.
    assert all(
        result["book_name"] == selected_book
        for result in filtered_results
    ), "A result from another book was returned!"

    print("\nMetadata filter test passed!")


if __name__ == "__main__":
    try:
        main()
    finally:
        client.close()
