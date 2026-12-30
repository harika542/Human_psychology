
from sentence_transformers import CrossEncoder

MODEL_NAME = "cross-encoder/ms-marco-MiniLM-L-6-v2"

# Load the reranking model.
reranker_model = CrossEncoder(MODEL_NAME)


def rerank_results(query: str, passages: list[dict], top_k: int = 5):
    """Reorder retrieved passages by relevance to the query."""

    if not passages:
        return []

    # Create a (question, passage) pair for each candidate.
    pairs = [
        (query, passage["text"])
        for passage in passages
    ]

    # Score each question-passage pair.
    scores = reranker_model.predict(pairs)

    # Attach scores to their corresponding passages.
    reranked_results = []

    for passage, score in zip(passages, scores):
        result = passage.copy()
        result["rerank_score"] = float(score)
        reranked_results.append(result)

    # Sort from highest to lowest relevance score.
    reranked_results.sort(
        key=lambda result: result["rerank_score"],
        reverse=True,
    )

    return reranked_results[:top_k]
