const DEFAULT_API_BASE_URL = "http://localhost:8000";

function getApiBaseUrl() {
  const configured = import.meta.env.VITE_API_BASE_URL;
  if (typeof configured === "string" && configured.trim()) {
    return configured.trim().replace(/\/+$/, "");
  }
  return DEFAULT_API_BASE_URL;
}

/**
 * Send a psychology question to the FastAPI RAG backend.
 * Returns normalized { answer, sources, evidence }.
 */
export async function askPsychologyQuestion(question, { signal } = {}) {
  const endpoint = `${getApiBaseUrl()}/chat`;

  let response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
      signal,
    });
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }
    throw new Error(
      "Unable to connect to the psychology service. Please ensure the FastAPI backend is running.",
      { cause: error }
    );
  }

  if (!response.ok) {
    throw new Error(
      `The psychology service returned an unexpected response (${response.status}). Please try again.`
    );
  }

  let data;
  try {
    data = await response.json();
  } catch (parseError) {
    throw new Error("Received an unreadable response from the server.", {
      cause: parseError,
    });
  }

  if (!data || typeof data.answer !== "string") {
    throw new Error("The server response did not include a valid answer.");
  }

  const sources = Array.isArray(data.sources)
    ? data.sources.filter(
        (item) =>
          item &&
          typeof item === "object" &&
          (item.book_name != null || item.page != null)
      )
    : [];

  const evidence =
    data.evidence && typeof data.evidence === "object" ? data.evidence : null;

  return {
    answer: data.answer,
    sources,
    evidence,
  };
}
