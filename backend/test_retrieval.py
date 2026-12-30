
from app.embeddings.embedding_model import generate_embeddings
from app.retrieval.vector_store import client, COLLECTION_NAME


def search_psychology(query: str, top_k: int = 5):
    """Find the most relevant psychology passages for a question."""

    # 1. Convert the user's question into a vector.
    query_embedding = generate_embeddings([query])[0]

    # 2. Search Qdrant for similar vectors.
    results = client.query_points(
        collection_name=COLLECTION_NAME,
        query=query_embedding.tolist(),
        limit=top_k,
        with_payload=True,
    ).points

    # 3. Display the retrieved passages.
    for rank, result in enumerate(results, start=1):
        payload = result.payload or {}

        print(f"\n--- Result {rank} ---")
        print(f"Similarity score: {result.score:.4f}")
        print(f"Book: {payload.get('book_name', 'Unknown')}")
        print(f"Page: {payload.get('page', 'Unknown')}")
        print(f"Text: {payload.get('text', '')[:800]}")


if __name__ == "__main__":
    try:
        question = input("Ask a psychology question: ")
        search_psychology(question)
    finally:
        client.close()
