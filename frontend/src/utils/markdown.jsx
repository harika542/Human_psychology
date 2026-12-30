/**
 * Safely renders a practical subset of Markdown into React elements
 * without using dangerouslySetInnerHTML.
 * Supports headings, paragraphs, unordered/ordered lists, bold, italic,
 * inline code, and fenced code blocks.
 */

function renderInline(text, keyPrefix) {
  const tokens = [];
  // Match `code`, **bold**, or *italic*
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match;
  let tokenIndex = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }

    const raw = match[0];
    const key = `${keyPrefix}-${tokenIndex++}`;

    if (raw.startsWith("`") && raw.endsWith("`")) {
      tokens.push(
        <code key={key} className="md-inline-code">
          {raw.slice(1, -1)}
        </code>
      );
    } else if (raw.startsWith("**") && raw.endsWith("**")) {
      tokens.push(
        <strong key={key} className="md-bold">
          {renderInline(raw.slice(2, -2), `${key}-b`)}
        </strong>
      );
    } else if (raw.startsWith("*") && raw.endsWith("*")) {
      tokens.push(
        <em key={key} className="md-italic">
          {renderInline(raw.slice(1, -1), `${key}-i`)}
        </em>
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return tokens.length > 0 ? tokens : [text];
}

export function MarkdownContent({ content }) {
  if (!content) return null;

  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1; // skip closing fence
      elements.push(
        <pre key={`pre-${i}`} className="md-code-block">
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      continue;
    }

    // Headings (#, ##, ###)
    const headingMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const HeadingTag = level === 1 ? "h3" : level === 2 ? "h4" : "h5";
      elements.push(
        <HeadingTag key={`h-${i}`} className={`md-heading md-h${level}`}>
          {renderInline(headingMatch[2], `h-${i}`)}
        </HeadingTag>
      );
      i += 1;
      continue;
    }

    // Unordered list (- or *)
    if (/^[-*•]\s+/.test(trimmed)) {
      const items = [];
      const start = i;
      while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) {
        const itemText = lines[i].replace(/^\s*[-*•]\s+/, "");
        items.push(
          <li key={`ul-${i}`}>{renderInline(itemText, `ul-${i}`)}</li>
        );
        i += 1;
      }
      elements.push(
        <ul key={`ul-wrap-${start}`} className="md-list">
          {items}
        </ul>
      );
      continue;
    }

    // Ordered list (1. 2. ...)
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      const start = i;
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        const itemText = lines[i].replace(/^\s*\d+\.\s+/, "");
        items.push(
          <li key={`ol-${i}`}>{renderInline(itemText, `ol-${i}`)}</li>
        );
        i += 1;
      }
      elements.push(
        <ol key={`ol-wrap-${start}`} className="md-list md-ordered">
          {items}
        </ol>
      );
      continue;
    }

    // Paragraph: gather consecutive non-empty, non-block lines
    const paraLines = [];
    const start = i;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("```") &&
      !/^#{1,3}\s+/.test(lines[i].trim()) &&
      !/^\s*[-*•]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }

    elements.push(
      <p key={`p-${start}`} className="md-paragraph">
        {renderInline(paraLines.join(" "), `p-${start}`)}
      </p>
    );
  }

  return <div className="md-root">{elements}</div>;
}
