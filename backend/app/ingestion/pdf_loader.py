
from pathlib import Path
from langchain_community.document_loaders import PyPDFLoader


def load_pdf(file_path: str):
    """Load a PDF and return its pages as documents."""

    path = Path(file_path)

    if not path.exists():
        raise FileNotFoundError(f"PDF not found: {path}")

    if path.suffix.lower() != ".pdf":
        raise ValueError("The input file must be a PDF.")

    loader = PyPDFLoader(str(path))
    pages = loader.load()

    print(f"PDF loaded: {path.name}")
    print(f"Total pages: {len(pages)}")

    return pages
