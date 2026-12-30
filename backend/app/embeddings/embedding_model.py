
from sentence_transformers import SentenceTransformer


MODEL_NAME = "BAAI/bge-small-en-v1.5"


# Load the embedding model.
model = SentenceTransformer(MODEL_NAME)


def generate_embeddings(texts: list[str]):
    """Convert a list of text chunks into numerical vectors."""

    if not texts:
        return []

    embeddings = model.encode(
        texts,
        normalize_embeddings=True,
        show_progress_bar=True,
    )

    return embeddings
