import re

from app.retrieval.reranker import reranker_model

STOP_WORDS = {
    "what", "is", "are", "was", "were", "the", "a", "an",
    "of", "in", "on", "to", "for", "and", "or", "do",
    "does", "did", "how", "why", "who", "which", "with",
    "explain", "describe", "define", "me", "about"
}

def tokenize(text: str) -> set[str]:
    """Extract meaningful words, excluding common question words."""
    words = set(re.findall(r"\b[a-zA-Z]+\b", text.lower()))
    return words - STOP_WORDS









from app.retrieval.reranker import reranker_model


def check_evidence(
    query: str,
    passages: list[dict],
    min_relevance_score: float = 0.0,
    min_passages: int = 1,
) -> dict:
    """Check whether retrieved passages provide relevant evidence."""

    if not passages:
        return {
            "sufficient": False,
            "coverage": None,
            "matched_words": [],
            "reason": "No passages were retrieved.",
        }

    relevant_passages = [
        passage for passage in passages
        if passage.get("text", "").strip()
    ]

    if len(relevant_passages) < min_passages:
        return {
            "sufficient": False,
            "coverage": None,
            "matched_words": [],
            "reason": "Not enough non-empty passages were retrieved.",
        }

    pairs = [
        (query, passage["text"])
        for passage in relevant_passages
    ]

    scores = reranker_model.predict(pairs)
    best_score = float(max(scores))

    sufficient = best_score >= min_relevance_score

    return {
        "sufficient": sufficient,
        "coverage": round(best_score, 3),
        "matched_words": [],
        "reason": (
            "Retrieved passages meet the configured relevance threshold."
            if sufficient
            else "Retrieved passages do not meet the configured relevance threshold."
        ),
    }
