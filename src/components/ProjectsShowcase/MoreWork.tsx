import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useTransform,
  type Variants,
} from "motion/react";
import type { Project } from "./ProjectsShowcase";
import { Artwork } from "./Artwork";

// "More work" carousel at the bottom of a case study. Inspired by Skiper UI's auto-playing carousel
// (skiper78); original implementation. Loops through every project except the open one, starting with
// the next project in the list.

/** Seconds each slide stays before moving on. */
const SLIDE_SECONDS = 6;
/** Pixels (or px/s of flick velocity) a swipe needs to change slide. */
const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;
/** Share of the image width on each side that acts as Previous / Next. The middle opens the project. */
const SIDE_ZONE = 0.15;

type Zone = "prev" | "open" | "next";
const ZONE_LABEL: Record<Zone, string> = { prev: "Previous", open: "Open Project", next: "Next" };
// Icon paths (24px grid, stroked): arrow left, arrow right, arrow up-right.
const ZONE_ICON: Record<Zone, string> = {
  prev: "M19 12H5M11 6l-6 6 6 6",
  next: "M5 12h14M13 6l6 6-6 6",
  open: "M7 17 17 7M8 7h9v9",
};

// The new slide moves in from the side it is coming from while the old one leaves the other way.
// The two overlap (popLayout), so there is never an empty frame between them.
const slideVariants: Variants = {
  enter: (dir: number) => ({ x: `${24 * dir}%`, opacity: 0, filter: "blur(6px)" }),
  center: {
    x: "0%",
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir: number) => ({
    x: `${-24 * dir}%`,
    opacity: 0,
    filter: "blur(6px)",
    transition: { duration: 0.3, ease: [0.4, 0, 1, 1] },
  }),
};
// Reduced motion: a short cross-fade, nothing moves.
const fadeVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

type Props = {
  projects: Project[];
  currentId: string;
  onOpen: (id: string) => void;
  reduce: boolean;
};

export function MoreWork({ projects, currentId, onOpen, reduce }: Props) {
  // Every other project, in list order starting after the open one, so it reads as "next".
  const others = useMemo(() => {
    const i = projects.findIndex((p) => p.id === currentId);
    return [...projects.slice(i + 1), ...projects.slice(0, Math.max(i, 0))].filter((p) => p.id !== currentId);
  }, [projects, currentId]);
  const count = others.length;

  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(reduce); // no autoplay with reduced motion
  const [pageHidden, setPageHidden] = useState(typeof document !== "undefined" && document.hidden);
  const rootRef = useRef<HTMLElement>(null);
  const inView = useInView(rootRef, { amount: 0.5 });
  const didDrag = useRef(false);

  // Cursor label over the image: which zone the pointer is in, and where it is.
  const [zone, setZone] = useState<Zone | null>(null);
  const labelX = useMotionValue(0);
  const labelY = useMotionValue(0);
  const zoneAt = (el: HTMLElement, clientX: number): Zone => {
    const r = el.getBoundingClientRect();
    const f = (clientX - r.left) / r.width;
    if (count > 1 && f < SIDE_ZONE) return "prev";
    if (count > 1 && f > 1 - SIDE_ZONE) return "next";
    return "open";
  };

  // 0 → 1 over SLIDE_SECONDS. Kept when paused, so the bar resumes where it stopped.
  const progress = useMotionValue(0);
  const fillInset = useTransform(progress, (v) => `${(1 - v) * 100}%`);
  const fillClip = useMotionTemplate`inset(0 ${fillInset} 0 0 round 999px)`;

  const syncFocus = () => {
    const el = document.activeElement;
    setFocused(!!el && !!rootRef.current?.contains(el) && el.matches(":focus-visible"));
  };

  const playing = count > 1 && inView && !hovered && !focused && !userPaused && !pageHidden;

  const go = (to: number, d: number) => {
    progress.jump(0); // jump also stops any running timer animation, so it can't overwrite the reset
    setDir(d);
    setIndex(((to % count) + count) % count);
  };
  const step = (d: number) => go(index + d, d);

  useEffect(() => {
    setIndex(0);
    progress.jump(0); // jump also stops any running timer animation, so it can't overwrite the reset
  }, [currentId, progress]);

  useEffect(() => {
    const onVis = () => setPageHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const remaining = SLIDE_SECONDS * (1 - progress.get());
    const ctrl = animate(progress, 1, {
      duration: remaining,
      ease: "linear",
      onComplete: () => {
        progress.jump(0); // jump also stops any running timer animation, so it can't overwrite the reset
        setDir(1);
        setIndex((i) => (i + 1) % count);
      },
    });
    return () => ctrl.stop();
  }, [playing, index, count, progress]);

  // Warm the next screenshot so it doesn't pop in.
  useEffect(() => {
    const next = others[(index + 1) % Math.max(count, 1)];
    if (next?.image) new Image().src = next.image;
  }, [index, others, count]);

  if (count === 0) return null;
  const p = others[Math.min(index, count - 1)];
  const variants = reduce ? fadeVariants : slideVariants;

  return (
    <section
      ref={rootRef}
      className="ps-more"
      aria-roledescription="carousel"
      aria-label="More case studies"
      // Only keyboard focus pauses. A mouse click also focuses the button it hits, and that focus would
      // otherwise keep the carousel paused after the pointer leaves.
      onFocus={syncFocus}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setFocused(false)}
      onKeyDown={(e) => {
        if (count < 2) return;
        if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      }}
    >
      <div className="ps-more-head">
        <h3>More Works</h3>
        {count > 1 && (
          <div className="ps-more-ctrl">
            <button type="button" className="ps-more-arrow" aria-label="Previous case study" onClick={() => step(-1)}>
              <svg viewBox="0 0 24 24" aria-hidden><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <div className="ps-more-dots">
              {others.map((o, i) => (
                <motion.button
                  key={o.id}
                  type="button"
                  className="ps-more-dot"
                  aria-label={`Show ${o.title}`}
                  aria-current={i === index ? "true" : undefined}
                  initial={false}
                  animate={{ width: i === index ? 28 : 8 }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  onClick={() => i !== index && go(i, i > index ? 1 : -1)}
                >
                  {i === index && <motion.span className="ps-more-fill" style={{ clipPath: fillClip }} />}
                </motion.button>
              ))}
            </div>
            <button type="button" className="ps-more-arrow" aria-label="Next case study" onClick={() => step(1)}>
              <svg viewBox="0 0 24 24" aria-hidden><path d="m9 18 6-6-6-6" /></svg>
            </button>
            <button
              type="button"
              className="ps-more-arrow"
              aria-label={userPaused ? "Play carousel" : "Pause carousel"}
              aria-pressed={userPaused}
              onClick={() => setUserPaused((v) => !v)}
            >
              {userPaused ? (
                <svg viewBox="0 0 24 24" aria-hidden><path d="M8 5.5v13l10-6.5z" className="fill" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden><path d="M9 6v12M15 6v12" /></svg>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Lives outside the moving slide so position: fixed follows the page, not the slide's transform. */}
      <AnimatePresence>
        {zone && (
          <motion.div
            key="cursor"
            className="ps-more-cursor"
            style={{ left: labelX, top: labelY }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: reduce ? 0 : 0.18 }}
            aria-hidden
          >
            {zone === "prev" && <ZoneIcon d={ZONE_ICON.prev} />}
            <span>{ZONE_LABEL[zone]}</span>
            {zone !== "prev" && <ZoneIcon d={ZONE_ICON[zone]} />}
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="ps-more-viewport"
        aria-live={playing ? "off" : "polite"}
        // Tracked on the viewport, not the image, so the label stays put when a click swaps the slide under it.
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          // Hover pauses only over the slide's title, description or image, not the controls or gaps.
          setHovered(!!(e.target as HTMLElement).closest(".ps-more-text, .ps-more-media"));
          const media = (e.target as HTMLElement).closest<HTMLElement>(".ps-more-media");
          labelX.set(e.clientX);
          labelY.set(e.clientY);
          setZone(media ? zoneAt(media, e.clientX) : null);
        }}
        onPointerLeave={() => {
          setZone(null);
          setHovered(false);
        }}
      >
        {/* A focused slide that leaves drops focus without a blur event, so check again once it's gone. */}
        <AnimatePresence initial={false} mode="popLayout" custom={dir} onExitComplete={syncFocus}>
          <motion.div
            key={p.id}
            className="ps-more-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            drag={count > 1 && !reduce ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onPointerDown={() => (didDrag.current = false)}
            onDragStart={() => (didDrag.current = true)}
            onDragEnd={(_, info) => {
              if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) step(1);
              else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) step(-1);
            }}
          >
            <div className="ps-more-text">
              <span className="ps-more-title">{p.title}</span>
              <span className="ps-more-summary">{p.summary}</span>
            </div>
            {/* The image is one button for keyboard and screen readers (Enter opens the project).
                With a pointer, its left/right 15% go to the previous/next slide and the middle opens it. */}
            <button
              type="button"
              className="ps-more-media"
              aria-label={`Open the ${p.title} case study`}
              onClick={(e) => {
                if (didDrag.current) return;
                // Keyboard activation has no pointer position (detail 0): always open.
                const z = e.detail === 0 ? "open" : zoneAt(e.currentTarget, e.clientX);
                if (z === "prev") step(-1);
                else if (z === "next") step(1);
                else onOpen(p.id);
              }}
            >
              <motion.span
                className="ps-media-fill ps-more-zoom"
                initial={reduce ? false : { scale: 1.06 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <Artwork project={p} />
              </motion.span>
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ZoneIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d={d} />
    </svg>
  );
}
