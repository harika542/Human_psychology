
from pathlib import Path

from app.ingestion.pdf_loader import load_pdf
from app.ingestion.chunker import create_chunks


BOOKS_DIR = Path("data/books")


def main():
    pdf_files = sorted(BOOKS_DIR.glob("*.pdf"))

    if not pdf_files:
        print("No PDF files found in data/books/")
        return

    all_chunks = []

    print(f"PDF files found: {len(pdf_files)}")

    for pdf_path in pdf_files:
        print(f"\n{'=' * 50}")
        print(f"Processing: {pdf_path.name}")

        try:
            pages = load_pdf(str(pdf_path))
            chunks = create_chunks(pages)

            # Store the book name in each chunk's metadata.
            for chunk in chunks:
                chunk.metadata["book_name"] = pdf_path.name

            all_chunks.extend(chunks)

            print(f"Chunks from this book: {len(chunks)}")

        except Exception as error:
            print(f"Failed to process {pdf_path.name}: {error}")

    print(f"\n{'=' * 50}")
    print("INGESTION SUMMARY")
    print(f"PDF files found: {len(pdf_files)}")
    print(f"Total chunks created: {len(all_chunks)}")

    if all_chunks:
        print("\n--- First chunk preview ---")
        print(all_chunks[0].page_content[:1000])
        print("\nMetadata:", all_chunks[0].metadata)


if __name__ == "__main__":
    main()

