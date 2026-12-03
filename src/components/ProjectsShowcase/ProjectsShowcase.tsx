import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type Transition,
} from "motion/react";
import "./ProjectsShowcase.css";
import { DEFAULT_SECTION_TITLES, fillerParagraphs } from "./filler";
import { Artwork } from "./Artwork";
import { MoreWork } from "./MoreWork";
import { CaseBlocks, CaseCaption, type Block, type Caption } from "./CaseBlocks";

export type Project = {
  id: string;
  title: string;
  /** Short label shown on the artwork, e.g. "Landing page". */
  kind: string;
  summary: string;
  tags: string[];
  /** Screenshot URL. Falls back to a drawn gradient from `palette`. */
  image?: string;
  /** [glow, base, highlight] colours for the fallback artwork. */
  palette: [string, string, string];
  liveUrl?: string;
  sourceUrl?: string;
  /** Optional case study intro: a mono eyebrow line, a headline, and label/value facts (role, scope…). */
  eyebrow?: string;
  headline?: string;
  meta?: { label: string; value: string }[];
  /** Caption under the hero image in the case study. */
  imageCaption?: Caption;
  /** Case study sections, shown in the side navigation. Filler sections are generated when omitted. */
  sections?: Section[];
};

export type Section = {
  /** Short name used in the side navigation (and as the heading when `heading` is not set). */
  title: string;
  /** Longer heading shown in the page, with `title` as a small numbered label above it. */
  heading?: string;
  paragraphs?: string[];
  /** Rich content (figures, stats, tables…). Rendered after `paragraphs`. */
  blocks?: Block[];
};

type Props = {
  projects: Project[];
  heading?: string;
};

// Only one preview and one detail image exist at a time, so they share a single stable layoutId
// ("ps-media"). A per-project id would change on hover, and Motion would lose track of it.
// One spring drives every shared-element morph so title and image land together.
// Case study layout: Skiper60's 48px padding | 300px nav | 48px gap, then the content fills the rest,
// then a 10% "Back to all works" close zone (the grid's right padding, everything right of the content).
// Below this width the case study is a single column with no side nav (Skiper hides its nav below 768px).
const WIDE = 768;
// Layout guides: vertical lines at the 35% / 85% zone boundaries of the open case study.
// For checking the layout only. Set to false to hide them.
const SHOW_GUIDES = false;

const morph: Transition = { type: "spring", stiffness: 260, damping: 32, mass: 0.9 };

export function ProjectsShowcase({ projects, heading = "Selected work" }: Props) {
  const [active, setActive] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  // Drag offset lives here so the preview stays where it was thrown after a detail view closes.
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const didDrag = useRef(false);
  // True while a case study was opened from the "More work" carousel (it fades in instead of morphing).
  const fromCarousel = useRef(false);

  const open = projects.find((p) => p.id === openId) ?? null;
  const current = projects[active];
  const t: Transition = reduce ? { duration: 0 } : morph;

  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenId(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId]);

  return (
    <div className="ps-stage" ref={stageRef}>
      <LayoutGroup>
        {open ? (
          <Detail
            // Keyed by project so opening another case study from "More work" starts fresh at the top.
            key={open.id}
            project={open}
            projects={projects}
            fadeIn={fromCarousel.current}
            onOpen={(id) => {
              fromCarousel.current = true;
              setActive(Math.max(0, projects.findIndex((p) => p.id === id)));
              setOpenId(id);
            }}
            onClose={() => setOpenId(null)}
            transition={t}
            reduce={!!reduce}
          />
        ) : (
          <>
            <motion.div
              key="preview"
              className="ps-preview"
              style={{ x: dragX, y: dragY }}
              drag
              dragMomentum
              dragConstraints={stageRef}
              dragElastic={0.15}
              dragTransition={{ power: 0.6, timeConstant: 500 }}
              whileDrag={{ scale: 1.03, cursor: "grabbing" }}
              // A plain click opens the case study; a drag/throw doesn't.
              onPointerDown={() => (didDrag.current = false)}
              onDragStart={() => (didDrag.current = true)}
              onTap={() => {
                if (didDrag.current) return;
                fromCarousel.current = false;
                setOpenId(current.id);
              }}
              aria-hidden
            >
              <motion.div layoutId="ps-media" className="ps-media" transition={t}>
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={current.id}
                    className="ps-media-fill"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    <Artwork project={current} />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </motion.div>

            <ul className="ps-list">
              <li className="ps-label">{heading}</li>
              {projects.map((p, i) => (
                <li key={p.id}>
                  <motion.button
                    type="button"
                    className="ps-item"
                    onPointerEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => {
                      setActive(i);
                      fromCarousel.current = false;
                      setOpenId(p.id);
                    }}
                    animate={{ opacity: i === active ? 1 : 0.42 }}
                    transition={{ duration: 0.25 }}
                    aria-current={i === active}
                  >
                    <motion.span layoutId={`title-${p.id}`} className="ps-item-text" transition={t}>
                      {p.title}
                    </motion.span>
                    <AnimatePresence>
                      {i === active && (
                        <motion.i
                          className="ps-dot"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          transition={{ type: "spring", stiffness: 500, damping: 22 }}
                        />
                      )}
                    </AnimatePresence>
                  </motion.button>
                </li>
              ))}
            </ul>
            <p className="ps-hint">drag the preview · click a title</p>
          </>
        )}
      </LayoutGroup>
    </div>
  );
}

function Detail({
  project,
  projects,
  fadeIn,
  onOpen,
  onClose,
  transition,
  reduce,
}: {
  project: Project;
  projects: Project[];
  fadeIn: boolean;
  onOpen: (id: string) => void;
  onClose: () => void;
  transition: Transition;
  reduce: boolean;
}) {
  const backRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const navRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lockRef = useRef<number | null>(null);

  const sections = useMemo<Section[]>(
    () =>
      project.sections ??
      DEFAULT_SECTION_TITLES.map((title, i) => ({
        title,
        paragraphs: fillerParagraphs(`${project.id}-${i}`, 2 + (i % 2)),
      })),
    [project]
  );
  // Nav items: "Overview" (top of the page) followed by every section.
  const navItems = ["Overview", ...sections.map((s) => s.title)];
  const [activeSec, setActiveSec] = useState(0);
  const [bar, setBar] = useState({ y: 0, h: 0 });

  const isWide = () => (rootRef.current?.clientWidth ?? 0) >= WIDE;
  const colRef = useRef<HTMLDivElement>(null);
  const asideRef = useRef<HTMLElement>(null);
  // Close zones: left of the nav column (the left padding) and right of the content (the 10% strip).
  const isInCloseZone = (x: number) => {
    const col = colRef.current?.getBoundingClientRect();
    const aside = asideRef.current?.getBoundingClientRect();
    return !!col && !!aside && isWide() && (x < aside.left || x > col.right);
  };

  // Cursor label shown over the right-hand close zone
  const [overSide, setOverSide] = useState(false);
  const labelX = useMotionValue(0);
  const labelY = useMotionValue(0);
  const cursorLabelRef = useRef<HTMLDivElement>(null);
  useEffect(() => backRef.current?.focus({ preventScroll: true }), []);

  // Scroll spy: the active item is the last section whose top has passed a line 30% down the view.
  // At the very bottom the last section wins, so short final sections can still be selected.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onScroll = () => {
      if (lockRef.current !== null) return;
      const line = root.getBoundingClientRect().top + root.clientHeight * 0.3;
      let cur = 0;
      sectionRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) cur = i + 1;
      });
      if (root.scrollTop + root.clientHeight >= root.scrollHeight - 2) cur = navItems.length - 1;
      setActiveSec(cur);
    };
    root.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => root.removeEventListener("scroll", onScroll);
  }, [navItems.length]);

  // Slide the indicator bar to the active nav item.
  useLayoutEffect(() => {
    const el = navRefs.current[activeSec];
    if (el) setBar({ y: el.offsetTop, h: el.offsetHeight });
  }, [activeSec]);

  // Clicking a nav item scrolls there and holds the highlight on it until the scroll settles.
  const goTo = (i: number) => {
    const root = rootRef.current;
    if (!root) return;
    const target = i === 0 ? 0 : (() => {
      const el = sectionRefs.current[i - 1]!;
      return el.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop - 72;
    })();
    setActiveSec(i);
    if (lockRef.current) window.clearTimeout(lockRef.current);
    lockRef.current = window.setTimeout(() => (lockRef.current = null), reduce ? 50 : 900);
    root.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  };

  // Opening another case study from the carousel: fade this one out, jump to the top, then swap.
  // At the top the hero sits exactly where the next one will, so the shared "ps-media" morph stays put.
  const openOther = async (id: string) => {
    const root = rootRef.current;
    if (root && !reduce) await animate(root, { opacity: 0 }, { duration: 0.22, ease: "easeOut" });
    if (root) root.scrollTop = 0;
    onOpen(id);
  };

  const after = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.45, delay: reduce ? 0 : delay },
  });

  return (
    <motion.div
      className="ps-detail"
      initial={fadeIn ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.25 }}
      role="region"
      aria-label={`${project.title} case study`}
      ref={rootRef}
      // Only the strips left of the nav and right of the content column close the case study.
      // Keyboard-activated clicks (detail 0) carry no pointer position, so they never count as a close-zone click.
      onClick={(e) => e.detail !== 0 && isInCloseZone(e.clientX) && onClose()}
      onPointerMove={(e) => {
        const side = e.pointerType === "mouse" && isInCloseZone(e.clientX);
        e.currentTarget.dataset.side = side ? "close" : "";
        // Keep the whole label on screen: the close strips are narrower than the label near the edges.
        const half = (cursorLabelRef.current?.offsetWidth ?? 180) / 2 + 12;
        labelX.set(Math.min(Math.max(e.clientX, half), window.innerWidth - half));
        labelY.set(e.clientY);
        setOverSide(side);
      }}
      onPointerLeave={() => setOverSide(false)}
    >
      <AnimatePresence>
        {overSide && (
          <motion.div
            ref={cursorLabelRef}
            className="ps-cursor-label"
            style={{ left: labelX, top: labelY }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.18 }}
            aria-hidden
          >
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
            <span>Back to all works</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="ps-detail-grid">
        {/* Guides live inside the scrolling grid so they line up with the real columns
            (the case study's scrollbar narrows the page on Windows). */}
        {SHOW_GUIDES && (
          <div className="ps-guides" aria-hidden>
            <span className="g-left"><b>Back</b></span>
            <span className="g-nav"><b>Nav · 300px</b></span>
            <span className="g-content"><b>Content · fills</b></span>
            <span className="g-back"><b>Back · 10%</b></span>
          </div>
        )}
        <aside className="ps-aside" ref={asideRef}>
          <motion.button ref={backRef} type="button" className="ps-back" onClick={onClose} {...after(0.25)}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
            Back to all work
          </motion.button>
          <motion.nav className="ps-toc" aria-label="Case study sections" {...after(0.35)}>
            <motion.span
              className="ps-toc-bar"
              aria-hidden
              initial={false}
              animate={{ y: bar.y, height: bar.h }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 30 }}
            />
            {navItems.map((label, i) => (
              <button
                key={label}
                ref={(el) => (navRefs.current[i] = el)}
                type="button"
                className="ps-toc-item"
                aria-current={i === activeSec ? "true" : undefined}
                onClick={() => goTo(i)}
              >
                {label}
              </button>
            ))}
          </motion.nav>
        </aside>

        <div className="ps-detail-col" ref={colRef}>
          <div className="ps-title-row">
            <motion.h2 layoutId={`title-${project.id}`} className="ps-detail-title" transition={transition}>
              {project.title}
            </motion.h2>
            {/* Right edge lines up with the hero image and the content column */}
            <motion.a
              className="ps-preview-btn"
              href={project.liveUrl ?? "#"}
              target={project.liveUrl ? "_blank" : undefined}
              rel="noreferrer"
              onClick={(e) => !project.liveUrl && e.preventDefault()}
              {...after(0.3)}
            >
              Preview
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </motion.a>
          </div>
          <motion.div layoutId="ps-media" className="ps-media ps-detail-media" transition={transition}>
            <div className="ps-media-fill">
              <Artwork project={project} />
            </div>
          </motion.div>
          {project.imageCaption && (
            <motion.div className="ps-hero-caption" {...after(0.3)}>
              <CaseCaption caption={project.imageCaption} />
            </motion.div>
          )}
          <motion.div className="ps-detail-body" {...after(0.3)}>
            <div className="ps-rule">
              Overview
              <motion.span
                className="ps-rule-line"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              />
            </div>
            {project.eyebrow && <p className="cs-eyebrow">{project.eyebrow}</p>}
            {project.headline && <p className="ps-headline">{project.headline}</p>}
            <p>{project.summary}</p>
            {project.meta && (
              <dl className="ps-meta">
                {project.meta.map((m) => (
                  <div key={m.label}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="ps-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            {(project.liveUrl || project.sourceUrl) && (
              <div className="ps-links">
                {project.liveUrl && (
                  <a className="ps-btn ps-btn-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                    Live site ↗
                  </a>
                )}
                {project.sourceUrl && (
                  <a className="ps-btn" href={project.sourceUrl} target="_blank" rel="noreferrer">
                    Source code ↗
                  </a>
                )}
              </div>
            )}

            {sections.map((s, i) => (
              <section key={s.title} className="ps-section" ref={(el) => (sectionRefs.current[i] = el)}>
                {s.heading ? (
                  <div className="ps-section-head">
                    <span className="cs-eyebrow">
                      {String(i + 1).padStart(2, "0")} · {s.title}
                    </span>
                    <h3>{s.heading}</h3>
                  </div>
                ) : (
                  <h3>{s.title}</h3>
                )}
                {s.paragraphs?.map((p, k) => (
                  <p key={k}>{p}</p>
                ))}
                {s.blocks && <CaseBlocks blocks={s.blocks} />}
              </section>
            ))}
          </motion.div>

          <MoreWork projects={projects} currentId={project.id} onOpen={openOther} reduce={reduce} />
        </div>
      </div>
    </motion.div>
  );
}
