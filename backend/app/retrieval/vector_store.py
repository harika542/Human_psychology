
from qdrant_client import QdrantClient, models



COLLECTION_NAME = "human_psychology"

# Local Qdrant database stored on disk.
client = QdrantClient(path="./qdrant_data")


def create_collection():
    """Create the collection if it does not already exist."""

    if not client.collection_exists(COLLECTION_NAME):
        client.create_collection(
            collection_name=COLLECTION_NAME,
            vectors_config=models.VectorParams(
                size=384,
                distance=models.Distance.COSINE,
            ),
        )

        print(f"Created collection: {COLLECTION_NAME}")
    else:
        print(f"Collection already exists: {COLLECTION_NAME}")


def create_payload_indexes():
    """Create an index for filtering by book name."""

    if not client.collection_exists(COLLECTION_NAME):
        raise RuntimeError(
            f"Collection does not exist: {COLLECTION_NAME}"
        )

    client.create_payload_index(
        collection_name=COLLECTION_NAME,
        field_name="book_name",
        field_schema=models.PayloadSchemaType.KEYWORD,
    )

    print("Payload index created for book_name.")


def close_vector_store():
    """Close the Qdrant client cleanly."""
    client.close()

