
from pathlib import Path
from uuid import uuid4

from qdrant_client import models

from app.ingestion.pdf_loader import load_pdf
from app.ingestion.chunker import create_chunks
from app.embeddings.embedding_model import generate_embeddings
from app.retrieval.vector_store import client, create_collection, COLLECTION_NAME


BOOKS_DIR = Path("data/books")
BATCH_SIZE = 32


def main():
    pdf_files = sorted(BOOKS_DIR.glob("*.pdf"))

    if not pdf_files:
        print("No PDF files found in data/books/")
        return

    create_collection()

    total_chunks = 0

    for pdf_path in pdf_files:
        print(f"\nProcessing: {pdf_path.name}")

        pages = load_pdf(str(pdf_path))
        chunks = create_chunks(pages)

        # Add the book name to every chunk's metadata.
        for chunk in chunks:
            chunk.metadata["book_name"] = pdf_path.name

        # Process chunks in small batches to limit memory use.
        for start in range(0, len(chunks), BATCH_SIZE):
            batch = chunks[start:start + BATCH_SIZE]

            texts = [chunk.page_content for chunk in batch]
            embeddings = generate_embeddings(texts)

            points = []

            for chunk, embedding in zip(batch, embeddings):
                payload = {
                    "text": chunk.page_content,
                    **chunk.metadata,
                }

                points.append(
                    models.PointStruct(
                        id=str(uuid4()),
                        vector=embedding.tolist(),
                        payload=payload,
                    )
                )

            client.upsert(
                collection_name=COLLECTION_NAME,
                points=points,
            )

            total_chunks += len(batch)

            print(
                f"Stored {total_chunks} chunks so far"
            )

    print("\n========== INGESTION COMPLETE ==========")
    print(f"PDF files processed: {len(pdf_files)}")
    print(f"Chunks stored in this run: {total_chunks}")
    print(
        "Total points in Qdrant:",
        client.count(
            collection_name=COLLECTION_NAME,
            exact=True,
        ).count,
    )


if __name__ == "__main__":
    main()
