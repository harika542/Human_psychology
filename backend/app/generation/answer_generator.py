
import ollama


MODEL_NAME = "qwen3:4b"


def generate_answer(query: str, passages: list[dict]) -> dict:
    """Generate an answer using retrieved psychology passages."""

    # Step 1: Check whether passages are available.
    if not passages:
        return {
            "answer": (
                "I could not find sufficient supporting evidence "
                "in the psychology knowledge base."
            ),
            "sources": [],
        }

    # Step 2: Prepare the context and source citations.
    context_parts = []
    sources = []

    for passage in passages:
        text = passage.get("text", "").strip()

        if not text:
            continue

        book = passage.get("book_name", "Unknown")
        page = passage.get("page", "Unknown")

        context_parts.append(
            f"Source: {book}, page {page}\n{text}"
        )

        source = {
            "book_name": book,
            "page": page,
        }

        if source not in sources:
            sources.append(source)

    # Step 3: Check whether any usable text remains.
    if not context_parts:
        return {
            "answer": (
                "I could not find sufficient supporting evidence "
                "in the psychology knowledge base."
            ),
            "sources": [],
        }

    context = "\n\n".join(context_parts)

    # Step 4: Ask the local LLM to answer from the context.
    response = ollama.chat(
        model=MODEL_NAME,
        messages=[
            {
                "role": "system",
                "content": (
                    "You are a human psychology assistant. "
                    "Answer using only the supplied source passages. "
                    "Use simple, clear English. Do not invent facts "
                    "or citations. If the passages do not support "
                    "an answer, clearly say that the knowledge base "
                    "does not contain sufficient evidence. Cite "
                    "supporting claims using the exact book name "
                    "and page number provided."
                ),
            },
            {
                "role": "user",
                "content": (
                    f"Question: {query}\n\n"
                    f"Source passages:\n{context}\n\n"
                    "Answer the question using the passages above "
                    "and include source citations."
                ),
            },
        ],
        options={"temperature": 0},
    )

    # Step 5: Return the generated answer and source metadata.
    return {
        "answer": response["message"]["content"],
        "sources": sources,
    }
