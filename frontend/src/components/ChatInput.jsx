import { useRef } from "react";
import { ArrowUpIcon } from "./Icons";

export function ChatInput({ value, onChange, onSubmit, loading }) {
  const textareaRef = useRef(null);

  function resize(el) {
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 150)}px`;
  }

  function handleChange(event) {
    onChange(event.target.value);
    resize(event.target);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!loading && value.trim()) {
        onSubmit();
        if (textareaRef.current) {
          textareaRef.current.style.height = "auto";
        }
      }
    }
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    if (!loading && value.trim()) {
      onSubmit();
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  }

  return (
    <div className="composer-container">
      <form className="composer-form" onSubmit={handleFormSubmit}>
        <textarea
          ref={textareaRef}
          rows={1}
          className="composer-textarea"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question about human psychology..."
          aria-label="Ask a question about human psychology"
          disabled={loading}
        />
        <button
          type="submit"
          className="composer-submit"
          aria-label="Send question"
          disabled={loading || !value.trim()}
        >
          <ArrowUpIcon size={16} />
        </button>
      </form>
      <p className="composer-hint">
        Press Enter to send, Shift + Enter for a new line. Always verify cited
        pages for full context.
      </p>
    </div>
  );
}
