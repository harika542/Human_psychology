
from app.embeddings.embedding_model import generate_embeddings


texts = [
    "Memory is the process of retaining information.",
    "Learning involves acquiring new knowledge and skills.",
    "The human brain controls thoughts and behavior.",
]

embeddings = generate_embeddings(texts)

print("\nNumber of text chunks:", len(texts))
print("Embedding shape:", embeddings.shape)
print("First vector, first 10 numbers:", embeddings[0][:10])
