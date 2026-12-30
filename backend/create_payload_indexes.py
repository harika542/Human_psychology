
from app.retrieval.vector_store import (
    client,
    create_payload_indexes,
)

if __name__ == "__main__":
    try:
        create_payload_indexes()
    finally:
        client.close()
