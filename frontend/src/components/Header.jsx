import { BookOpenIcon } from "./Icons";

export function Header() {
  return (
    <header className="main-header">
      <div className="header-copy">
        <h1>Human Psychology Assistant</h1>
        <p>
          Discover the science behind thoughts, feelings, emotions, and human
          behavior.
        </p>
      </div>

      <div className="knowledge-pill">
        <span className="knowledge-pill-icon">
          <BookOpenIcon size={15} />
        </span>
        <span className="knowledge-pill-text">
          Powered by Your Psychology Knowledge Base
        </span>
      </div>
    </header>
  );
}
