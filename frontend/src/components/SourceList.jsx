import { BookOpenIcon, ChevronDownIcon } from "./Icons";

export function SourceList({ sources }) {
  if (!Array.isArray(sources) || sources.length === 0) {
    return null;
  }

  return (
    <details className="sources-drawer">
      <summary className="sources-summary">
        <span className="sources-summary-left">
          <BookOpenIcon size={14} />
          <span>View Sources ({sources.length})</span>
        </span>
        <span className="sources-chevron" aria-hidden="true">
          <ChevronDownIcon size={14} />
        </span>
      </summary>

      <ul className="sources-items">
        {sources.map((source, index) => {
          const bookName = source.book_name || "Unknown source";
          const pageLabel =
            source.page !== undefined && source.page !== null
              ? `Page ${source.page}`
              : "Page n/a";

          return (
            <li
              key={`${bookName}-${source.page ?? "na"}-${index}`}
              className="sources-item"
            >
              <span className="sources-book">{bookName}</span>
              <span className="sources-page">{pageLabel}</span>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
