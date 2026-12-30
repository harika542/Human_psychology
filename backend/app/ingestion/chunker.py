
from langchain_text_splitters import RecursiveCharacterTextSplitter


def create_chunks(pages):
    """Split PDF pages into smaller, overlapping text chunks."""

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=2000,
        chunk_overlap=200,
        separators=[
            "\n# ",
            "\n## ",
            "\n### ",
            "\n\n",
            "\n",
            ". ",
            " ",
            "",
        ],
        add_start_index=True,
    )

    chunks = splitter.split_documents(pages)

    print(f"Total chunks created: {len(chunks)}")

    return chunks
