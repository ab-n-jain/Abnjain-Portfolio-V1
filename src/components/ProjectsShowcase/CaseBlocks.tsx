import { Fragment, type ReactNode } from "react";

// Content blocks for a full case study. A section can use plain `paragraphs` (filler/simple copy)
// or `blocks` for richer layouts: figures, stat rows, question cards, tables and so on.

/** Caption with a bold lead-in sentence, e.g. { lead: "The current flow.", text: "Seven hand-offs…" }. */
export type Caption = { lead?: string; text?: string };

export type Figure = {
  src: string;
  alt: string;
  caption?: Caption;
  /** Small heading above the image (audit grid). */
  title?: string;
  /** Pill above the image, e.g. "Before" / "After". */
  tag?: string;
  tagTone?: "muted" | "accent";
  /** Narrow phone-sized shots are centred at this max width (px) instead of filling the column. */
  maxWidth?: number;
  /** Very tall images (IA trees) are capped at this height (px) and scroll inside their frame. */
  maxHeight?: number;
};

export type ListCard = { kind: "list"; title: string; items: string[] };

export type Block =
  | { type: "p"; text: string; placeholder?: string }
  | { type: "hinge"; text: string }
  | { type: "voice"; text: string }
  | { type: "h4"; text: string }
  | { type: "quote"; text: string }
  | { type: "eyebrow"; text: string }
  | { type: "figure"; figure: Figure }
  /** Figures side by side. `ratios` sets relative column widths (default equal). */
  | { type: "figures"; items: (Figure | ListCard)[]; ratios?: number[] }
  | { type: "stats"; items: { value: string; label: string }[] }
  /** Question cards. `plain` drops the arrow before the answer (e.g. audit cards); `placeholder` adds an amber draft note. */
  | { type: "cards"; plain?: boolean; items: { chip: string; title: string; answer: string; placeholder?: string }[] }
  /** Numbered rules; `bullets` renders an unordered list instead. */
  | { type: "rules"; bullets?: boolean; items: { lead: string; text: string; placeholder?: string }[] }
  | { type: "tree"; items: { title: string; children: string[] }[] }
  | { type: "table"; head: string[]; rows: string[][]; quoteLastColumn?: boolean }
  /** Text beside figures. `placeholder` follows the last paragraph; `notes` are amber boxes in the figure column. */
  | {
      type: "feature";
      eyebrow: string;
      title: string;
      paragraphs: string[];
      placeholder?: string;
      figures?: Figure[];
      notes?: { label: string; text: string }[];
    }
  | { type: "measures"; items: { title: string; before: string; after: string }[] }
  | { type: "reframe"; was: string; now: string }
  /** Drafting note: something still to add. Shown as a dashed amber box. */
  | { type: "note"; label: string; text: string };

const isList = (x: Figure | ListCard): x is ListCard => (x as ListCard).kind === "list";

function CaptionText({ caption }: { caption?: Caption }) {
  if (!caption) return null;
  return (
    <p className="cs-caption">
      {caption.lead && <strong>{caption.lead}</strong>}
      {caption.lead && caption.text ? " " : null}
      {caption.text}
    </p>
  );
}

function FigureView({ f }: { f: Figure }) {
  return (
    <figure className="cs-figure" style={f.maxWidth ? { maxWidth: f.maxWidth, marginInline: "auto" } : undefined}>
      {f.title && <h4 className="cs-h4">{f.title}</h4>}
      {f.tag && <span className={`cs-tag${f.tagTone === "accent" ? " is-accent" : ""}`}>{f.tag}</span>}
      <div className="cs-shot" style={f.maxHeight ? { maxHeight: f.maxHeight, overflowY: "auto" } : undefined}>
        <img src={f.src} alt={f.alt} loading="lazy" draggable={false} />
      </div>
      <CaptionText caption={f.caption} />
    </figure>
  );
}

const Placeholder = ({ children }: { children: ReactNode }) => <span className="cs-placeholder">{children}</span>;

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "p":
      return (
        <p className="cs-p">
          {b.text}
          {b.placeholder && <> <Placeholder>{b.placeholder}</Placeholder></>}
        </p>
      );
    case "hinge":
      return <p className="cs-p cs-hinge">{b.text}</p>;
    case "voice":
      return <p className="cs-voice">{b.text}</p>;
    case "h4":
      return <h4 className="cs-h4">{b.text}</h4>;
    case "quote":
      return <blockquote className="cs-quote">{b.text}</blockquote>;
    case "eyebrow":
      return <p className="cs-eyebrow">{b.text}</p>;
    case "figure":
      return <FigureView f={b.figure} />;
    case "figures":
      return (
        <div
          className="cs-grid"
          style={{ ["--cs-cols" as string]: (b.ratios ?? b.items.map(() => 1)).map((r) => `minmax(0, ${r}fr)`).join(" ") }}
        >
          {b.items.map((it, i) =>
            isList(it) ? (
              <div key={i} className="cs-card cs-list">
                <h4 className="cs-h4">{it.title}</h4>
                <ul>
                  {it.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <FigureView key={i} f={it} />
            )
          )}
        </div>
      );
    case "stats":
      return (
        <div className="cs-stats">
          {b.items.map((s) => (
            <div key={s.value}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      );
    case "cards":
      return (
        <div className="cs-cards">
          {b.items.map((c, i) => (
            <div key={i} className="cs-card">
              <span className="cs-chip">{c.chip}</span>
              <h4 className="cs-card-title">{c.title}</h4>
              <p className="cs-card-answer">
                {!b.plain && <span aria-hidden>→ </span>}
                {c.answer}
              </p>
              {c.placeholder && (
                <p className="cs-card-answer">
                  <Placeholder>{c.placeholder}</Placeholder>
                </p>
              )}
            </div>
          ))}
        </div>
      );
    case "rules":
      return (
        <ol className={`cs-rules${b.bullets ? " is-bullets" : ""}`}>
          {b.items.map((r) => (
            <li key={r.lead}>
              <strong>{r.lead}</strong> {r.text}
              {r.placeholder && <> <Placeholder>{r.placeholder}</Placeholder></>}
            </li>
          ))}
        </ol>
      );
    case "tree":
      return (
        <div className="cs-tree">
          {b.items.map((t) => (
            <div key={t.title} className="cs-card">
              <h4 className="cs-card-title">{t.title}</h4>
              <ul>
                {t.children.map((c) => (
                  <li key={c}>
                    <span aria-hidden>└ </span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "table":
      return (
        <div className="cs-table-wrap">
          <table className="cs-table">
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className={b.quoteLastColumn && j === row.length - 1 ? "is-quote" : undefined}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "feature":
      return (
        <div className="cs-feature">
          <div className="cs-feature-text">
            <p className="cs-eyebrow is-accent">{b.eyebrow}</p>
            <h4 className="cs-h4">{b.title}</h4>
            {b.paragraphs.map((p, i) => (
              <p key={p} className="cs-p">
                {p}
                {b.placeholder && i === b.paragraphs.length - 1 && <> <Placeholder>{b.placeholder}</Placeholder></>}
              </p>
            ))}
          </div>
          <div className="cs-feature-figs">
            {b.figures?.map((f) => (
              <FigureView key={f.src} f={f} />
            ))}
            {b.notes?.map((n) => (
              <BlockView key={n.label + n.text} b={{ type: "note", ...n }} />
            ))}
          </div>
        </div>
      );
    case "measures":
      return (
        <div className="cs-measures">
          {b.items.map((m) => (
            <div key={m.title} className="cs-card">
              <h4 className="cs-card-title">{m.title}</h4>
              <p className="cs-card-answer">
                {m.before} After: <Placeholder>{m.after}</Placeholder>
              </p>
            </div>
          ))}
        </div>
      );
    case "reframe":
      return (
        <div className="cs-reframe">
          <p>
            I used to ask, <s>{b.was}</s>
          </p>
          <p>Now I ask, {b.now}</p>
        </div>
      );
    case "note":
      return (
        <div className="cs-note" role="note">
          <span>{b.label}</span>
          <p>{b.text}</p>
        </div>
      );
  }
}

export function CaseBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <Fragment key={i}>
          <BlockView b={b} />
        </Fragment>
      ))}
    </>
  );
}

export function CaseCaption({ caption }: { caption?: Caption }) {
  return <CaptionText caption={caption} />;
}
