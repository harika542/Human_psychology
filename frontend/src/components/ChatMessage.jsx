import { useEffect, useRef, useState } from "react";
import { MarkdownContent } from "../utils/markdown";
import { BrainLogoIcon, CheckIcon, CopyIcon } from "./Icons";
import { SourceList } from "./SourceList";

export function ChatMessage({ message, onRetry, disabled }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    if (!message.content) return;
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  }

  if (message.role === "user") {
    return (
      <div className="message-row user">
        <div className="user-bubble">{message.content}</div>
      </div>
    );
  }

  const evidenceSufficient = message.evidence?.sufficient;

  return (
    <article className="message-row assistant">
      <div className="assistant-avatar-sm" aria-hidden="true">
        <BrainLogoIcon size={16} />
      </div>

      <div className="assistant-card">
        <div className="assistant-card-header">
          <div className="assistant-identity">
            <span className="assistant-name">
              {message.error ? "Service Notice" : "MindSpace Assistant"}
            </span>
            {!message.error && typeof evidenceSufficient === "boolean" && (
              <span
                className={
                  evidenceSufficient
                    ? "evidence-tag evidence-sufficient"
                    : "evidence-tag evidence-limited"
                }
                title={
                  message.evidence?.reason ||
                  "Automated retrieval relevance check"
                }
              >
                {evidenceSufficient
                  ? "Evidence matched"
                  : "Limited evidence in corpus"}
              </span>
            )}
          </div>

          {!message.error && (
            <button
              type="button"
              className="copy-btn"
              onClick={handleCopy}
              aria-label="Copy response"
            >
              {copied ? (
                <>
                  <CheckIcon size={13} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon size={13} />
                  <span>Copy</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="assistant-body">
          <MarkdownContent content={message.content} />
        </div>

        {message.error && message.retryQuestion && (
          <div className="error-retry-row">
            <button
              type="button"
              className="retry-btn"
              onClick={() => onRetry(message.id, message.retryQuestion)}
              disabled={disabled}
            >
              Try again
            </button>
          </div>
        )}

        <SourceList sources={message.sources} />
      </div>
    </article>
  );
}
