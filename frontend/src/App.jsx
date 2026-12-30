import { useEffect, useMemo, useRef, useState } from "react";
import { ChatInput } from "./components/ChatInput";
import { ChatMessage } from "./components/ChatMessage";
import { Header } from "./components/Header";
import { BrainLogoIcon, PlusIcon } from "./components/Icons";
import { Sidebar } from "./components/Sidebar";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { askPsychologyQuestion } from "./services/chatApi";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeView, setActiveView] = useState("Chat");

  const abortRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const sessionSources = useMemo(() => {
    const seen = new Set();
    const unique = [];
    for (const msg of messages) {
      if (msg.role !== "assistant" || !Array.isArray(msg.sources)) continue;
      for (const src of msg.sources) {
        const key = `${src.book_name ?? ""}:${src.page ?? ""}`;
        if (!seen.has(key)) {
          seen.add(key);
          unique.push(src);
        }
      }
    }
    return unique;
  }, [messages]);

  async function submitQuestion(rawText = question, { appendUser = true } = {}) {
    const text = rawText.trim();
    if (!text || loading) return;

    setActiveView("Chat");

    if (appendUser) {
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "user", content: text },
      ]);
      setQuestion("");
    }

    setLoading(true);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const result = await askPsychologyQuestion(text, {
        signal: controller.signal,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: result.answer,
          sources: result.sources,
          evidence: result.evidence,
        },
      ]);
    } catch (error) {
      if (error.name === "AbortError") return;
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: error.message,
          sources: [],
          error: true,
          retryQuestion: text,
        },
      ]);
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setLoading(false);
    }
  }

  function handleRetry(failedId, retryText) {
    setMessages((prev) => prev.filter((msg) => msg.id !== failedId));
    submitQuestion(retryText, { appendUser: false });
  }

  function handleNewChat() {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
    setMessages([]);
    setQuestion("");
    setActiveView("Chat");
  }

  return (
    <div className="app-shell">
      <Sidebar activeView={activeView} onSelectView={setActiveView} />

      <main className="main-content">
        <Header />

        {activeView === "Chat" && (
          <section className="workspace-card" aria-label="Psychology chat">
            <div className="workspace-topbar">
              <div className="workspace-identity">
                <div className="workspace-avatar" aria-hidden="true">
                  <BrainLogoIcon size={18} />
                </div>
                <div>
                  <div className="workspace-title">Psychology Research Space</div>
                  <div className="workspace-status">
                    <span
                      className={loading ? "status-dot busy" : "status-dot"}
                      aria-hidden="true"
                    />
                    <span>
                      {loading ? "Retrieving passages..." : "Ready to explore"}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="new-chat-btn"
                onClick={handleNewChat}
                disabled={messages.length === 0 && !loading}
              >
                <PlusIcon size={14} />
                <span>New Chat</span>
              </button>
            </div>

            <div className="conversation-scroll">
              {messages.length === 0 ? (
                <WelcomeScreen
                  onSelectQuestion={(q) => submitQuestion(q)}
                  disabled={loading}
                />
              ) : (
                <div className="messages-stack" aria-live="polite">
                  {messages.map((msg) => (
                    <ChatMessage
                      key={msg.id}
                      message={msg}
                      onRetry={handleRetry}
                      disabled={loading}
                    />
                  ))}

                  {loading && (
                    <div className="loading-status" role="status">
                      <span className="status-dot busy" aria-hidden="true" />
                      <span>
                        Searching psychology texts and checking evidence...
                      </span>
                    </div>
                  )}

                  <div ref={bottomRef} />
                </div>
              )}
            </div>

            <ChatInput
              value={question}
              onChange={setQuestion}
              onSubmit={() => submitQuestion()}
              loading={loading}
            />
          </section>
        )}

        {activeView === "About Psychology" && (
          <section className="info-section" aria-label="About Psychology">
            <button
              type="button"
              className="info-back-btn"
              onClick={() => setActiveView("Chat")}
            >
              ← Back to Chat
            </button>
            <h2>About Psychology</h2>
            <p className="info-lead">
              MindSpace is an educational companion designed to help students,
              educators, and curious readers explore foundational concepts in
              human psychology grounded in textbook literature.
            </p>

            <div className="info-cards">
              <div className="info-card">
                <h3>Cognition &amp; Memory</h3>
                <p>
                  Examine how attention, perception, encoding, and retrieval
                  shape learning and everyday reasoning.
                </p>
              </div>
              <div className="info-card">
                <h3>Emotion &amp; Motivation</h3>
                <p>
                  Understand how affective states interact with decision-making,
                  stress responses, and subjective well-being.
                </p>
              </div>
              <div className="info-card">
                <h3>Biological Foundations</h3>
                <p>
                  Explore neural communication, synaptic plasticity, and how
                  brain systems coordinate behavior.
                </p>
              </div>
            </div>
          </section>
        )}

        {activeView === "How It Works" && (
          <section className="info-section" aria-label="How It Works">
            <button
              type="button"
              className="info-back-btn"
              onClick={() => setActiveView("Chat")}
            >
              ← Back to Chat
            </button>
            <h2>How It Works</h2>
            <p className="info-lead">
              Every question is processed by a multi-stage Retrieval-Augmented
              Generation (RAG) pipeline running on your local FastAPI backend.
            </p>

            <div className="info-cards">
              <div className="info-card">
                <h3>1. Hybrid Search &amp; RRF</h3>
                <p>
                  Combines dense vector search in Qdrant with BM25 keyword
                  matching, merged via Reciprocal Rank Fusion.
                </p>
              </div>
              <div className="info-card">
                <h3>2. Cross-Encoder Reranking</h3>
                <p>
                  Candidate passages are scored against your exact question to
                  surface the most relevant textbook excerpts.
                </p>
              </div>
              <div className="info-card">
                <h3>3. Evidence Check &amp; Synthesis</h3>
                <p>
                  Retrieved passages are checked against a relevance threshold
                  before generating a grounded response with Qwen3.
                </p>
              </div>
            </div>
          </section>
        )}

        {activeView === "Sources" && (
          <section className="info-section" aria-label="Sources">
            <button
              type="button"
              className="info-back-btn"
              onClick={() => setActiveView("Chat")}
            >
              ← Back to Chat
            </button>
            <h2>Sources</h2>
            <p className="info-lead">
              Answers are grounded in your indexed psychology textbooks and
              reference manuals. Expand “View Sources” under any response to
              inspect the exact book name and page number.
            </p>

            {sessionSources.length > 0 ? (
              <ul className="session-sources-list">
                {sessionSources.map((src, idx) => (
                  <li
                    key={`${src.book_name ?? "src"}-${src.page ?? idx}-${idx}`}
                    className="session-sources-item"
                  >
                    <span className="sources-book">
                      {src.book_name || "Unknown source"}
                    </span>
                    <span className="sources-page">
                      {src.page != null ? `Page ${src.page}` : "Page n/a"}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="info-cards">
                <div className="info-card">
                  <h3>No citations in this session yet</h3>
                  <p>
                    Ask a question in Chat to retrieve passages from your local
                    knowledge base. Cited books and pages will appear here and
                    beneath each answer.
                  </p>
                </div>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
