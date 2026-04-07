// ============================================================
//  markdown.jsx — Lightweight markdown → JSX renderer
// ============================================================
import { useState } from 'react';
import { Icons } from '../components/Icons';

/**
 * Parse a full markdown string and return an array of React elements.
 * Supports:
 *   - Fenced code blocks  (``` lang\n...\n```)
 *   - Inline code         (`code`)
 *   - Bold                (**text**)
 *   - Italic              (*text* or _text_)
 *   - H1/H2/H3            (# / ## / ###)
 *   - Unordered lists     (- item / * item)
 *   - Ordered lists       (1. item)
 *   - Blockquotes         (> text)
 *   - Horizontal rules    (---)
 *   - Line breaks         (\n)
 *   - Streaming cursor    (appended when streaming=true)
 */

// --------------- Code Block Component ---------------
function CodeBlock({ lang, code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  return (
    <div style={{ margin: '10px 0', borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="code-block-header">
        <span>{lang || 'code'}</span>
        <button className="code-copy-btn" onClick={handleCopy}>
          {copied ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Icons.Check /> Copied!
            </span>
          ) : (
            <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Icons.Copy /> Copy
            </span>
          )}
        </button>
      </div>
      <pre style={{ background: 'var(--bg-code)', padding: '14px 16px', margin: 0, overflowX: 'auto' }}>
        <code style={{ fontFamily: "'SF Mono','Fira Code','JetBrains Mono',monospace", fontSize: 13, color: 'var(--text-primary)' }}>
          {code}
        </code>
      </pre>
    </div>
  );
}

// --------------- Inline text renderer ---------------
function renderInline(text, keyPrefix = '') {
  // Process bold (**text**) and italic (*text*) inline
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return <code key={key}>{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

// --------------- Main parse function ---------------
export function parseMarkdown(text, streaming = false) {
  if (!text) return streaming ? [<span key="cursor" className="cursor-blink" />] : [];

  const elements = [];
  const lines = text.split('\n');
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];

    // ---- Fenced code block ----
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(<CodeBlock key={`code-${blockKey++}`} lang={lang} code={codeLines.join('\n')} />);
      i++; // skip closing ```
      continue;
    }

    // ---- Headings ----
    if (line.startsWith('### ')) {
      elements.push(<h3 key={`h3-${blockKey++}`}>{renderInline(line.slice(4), `h3-${blockKey}`)}</h3>);
      i++; continue;
    }
    if (line.startsWith('## ')) {
      elements.push(<h2 key={`h2-${blockKey++}`}>{renderInline(line.slice(3), `h2-${blockKey}`)}</h2>);
      i++; continue;
    }
    if (line.startsWith('# ')) {
      elements.push(<h1 key={`h1-${blockKey++}`}>{renderInline(line.slice(2), `h1-${blockKey}`)}</h1>);
      i++; continue;
    }

    // ---- Horizontal rule ----
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line.trim())) {
      elements.push(<hr key={`hr-${blockKey++}`} style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '12px 0' }} />);
      i++; continue;
    }

    // ---- Blockquote ----
    if (line.startsWith('> ')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].startsWith('> ')) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <blockquote key={`bq-${blockKey++}`}>
          {quoteLines.map((l, j) => <span key={j}>{renderInline(l, `bq-l-${j}`)}<br /></span>)}
        </blockquote>
      );
      continue;
    }

    // ---- Unordered list ----
    if (/^[-*+] /.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*+] /.test(lines[i])) {
        items.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul key={`ul-${blockKey++}`}>
          {items.map((item, j) => <li key={j}>{renderInline(item, `ul-item-${j}`)}</li>)}
        </ul>
      );
      continue;
    }

    // ---- Ordered list ----
    if (/^\d+\. /.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\. /, ''));
        i++;
      }
      elements.push(
        <ol key={`ol-${blockKey++}`}>
          {items.map((item, j) => <li key={j}>{renderInline(item, `ol-item-${j}`)}</li>)}
        </ol>
      );
      continue;
    }

    // ---- Empty line (paragraph break) ----
    if (line.trim() === '') {
      i++; continue;
    }

    // ---- Paragraph ----
    const paraLines = [];
    while (i < lines.length && lines[i].trim() !== '' && !lines[i].startsWith('#') && !lines[i].startsWith('```') && !lines[i].startsWith('>') && !/^[-*+] /.test(lines[i]) && !/^\d+\. /.test(lines[i])) {
      paraLines.push(lines[i]);
      i++;
    }
    if (paraLines.length > 0) {
      const content = paraLines.join('\n');
      // Split by explicit \n to handle inline line breaks
      const inlineLines = content.split('\n');
      elements.push(
        <p key={`p-${blockKey++}`}>
          {inlineLines.map((l, j) => (
            <span key={j}>
              {renderInline(l, `p-l-${j}`)}
              {j < inlineLines.length - 1 && <br />}
            </span>
          ))}
        </p>
      );
    }
  }

  // Append streaming cursor to last element
  if (streaming) {
    elements.push(<span key="cursor" className="cursor-blink" />);
  }

  return elements;
}

// --------------- MsgText Component ---------------
export function MsgText({ text, streaming = false }) {
  return (
    <div className="msg-text">
      {parseMarkdown(text, streaming)}
    </div>
  );
}

export default MsgText;
