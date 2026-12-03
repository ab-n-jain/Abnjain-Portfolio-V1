import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import "./Preloader.css";

/**
 * Intro preloader: a curtain flashes a greeting in several languages, then lifts away with a
 * curved bottom edge that flattens as it leaves.
 *
 * Inspired by Skiper UI's "Words preloader" (skiper8). Original implementation, with these changes:
 * - waits for real readiness (web fonts, window load, and an optional promise), with a minimum
 *   display time and a maximum wait, instead of a fixed timer
 * - animates transforms only (y and scaleY), so it stays smooth and needs no window measuring
 * - resize-safe: the curve is a percentage-based SVG, nothing is measured in JavaScript
 * - every timer is cleaned up (safe under React Strict Mode)
 * - reduced motion: one word, then a short fade
 */

export const DEFAULT_GREETINGS = [
  "Hello",
  "Bonjour",
  "Ciao",
  "Olà",
  "やあ",
  "Hallå",
  "Guten Tag",
  "नमस्ते",
];

export type PreloaderProps = {
  /** Words shown in order. The first one holds longer, the last one stays until the exit. */
  words?: string[];
  /** How long the first word holds, in ms. */
  firstWordMs?: number;
  /** Time each following word is shown, in ms. */
  wordMs?: number;
  /** The curtain never leaves before this many ms, even if everything is ready. */
  minDurationMs?: number;
  /** The curtain always leaves after this many ms, even if something is still loading. */
  maxWaitMs?: number;
  /** Extra work to wait for (e.g. preloading hero images). */
  waitFor?: Promise<unknown>;
  /** Exit duration in seconds (curtain lift). */
  exitDuration?: number;
  /** Depth of the curved edge, as a CSS length. */
  curveDepth?: string;
  /** Show it only once per browser tab session. */
  oncePerSession?: boolean;
  /** Called when the curtain starts lifting. */
  onExitStart?: () => void;
  /** Called when the curtain is fully gone. */
  onDone?: () => void;
};

const EASE = [0.76, 0, 0.24, 1] as const;
const SESSION_KEY = "preloader:seen";

function windowLoaded(): Promise<void> {
  if (document.readyState === "complete") return Promise.resolve();
  return new Promise((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
}

function fontsReady(): Promise<unknown> {
  return document.fonts?.ready ?? Promise.resolve();
}

function alreadySeen(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function Preloader({
  words = DEFAULT_GREETINGS,
  firstWordMs = 900,
  wordMs = 160,
  minDurationMs,
  maxWaitMs = 6000,
  waitFor,
  exitDuration = 0.85,
  curveDepth = "22vh",
  oncePerSession = false,
  onExitStart,
  onDone,
}: PreloaderProps) {
  const reduce = useReducedMotion();
  const list = words.length ? words : DEFAULT_GREETINGS;
  const [skip] = useState(() => oncePerSession && alreadySeen());
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [minElapsed, setMinElapsed] = useState(false);
  const [visible, setVisible] = useState(!skip);
  const doneRef = useRef(false);

  // Time for every word to get its turn, so the sequence is never cut short.
  const sequenceMs = reduce ? 0 : firstWordMs + (list.length - 1) * wordMs + 250;
  const minMs = minDurationMs ?? (reduce ? 500 : sequenceMs);

  // Word sequence: first word holds, then the rest step through. Last word stays.
  useEffect(() => {
    if (!visible || reduce || index >= list.length - 1) return;
    const id = window.setTimeout(() => setIndex((i) => i + 1), index === 0 ? firstWordMs : wordMs);
    return () => window.clearTimeout(id);
  }, [index, visible, reduce, list.length, firstWordMs, wordMs]);

  // Minimum display time.
  useEffect(() => {
    if (!visible) return;
    const id = window.setTimeout(() => setMinElapsed(true), minMs);
    return () => window.clearTimeout(id);
  }, [visible, minMs]);

  // Real readiness: fonts + window load + optional promise, capped by maxWaitMs.
  useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    const cap = new Promise((r) => window.setTimeout(r, maxWaitMs));
    const work = Promise.all([fontsReady(), windowLoaded(), waitFor ?? Promise.resolve()]).catch(() => undefined);
    Promise.race([work, cap]).then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [visible, maxWaitMs, waitFor]);

  // Leave once both conditions hold.
  useEffect(() => {
    if (visible && ready && minElapsed) {
      setVisible(false);
      onExitStart?.();
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* storage blocked: the intro just plays again next time */
      }
    }
  }, [visible, ready, minElapsed, onExitStart]);

  // Keep the page from scrolling under the curtain.
  useEffect(() => {
    if (!visible) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [visible]);

  // If skipped (seen this session), report done right away.
  useEffect(() => {
    if (skip && !doneRef.current) {
      doneRef.current = true;
      onDone?.();
    }
  }, [skip, onDone]);

  const handleExitComplete = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone?.();
  };

  const curtainExit = reduce
    ? { opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }
    : { y: "-100%", transition: { duration: exitDuration, ease: EASE, delay: 0.1 } };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {visible && (
        <motion.div
          key="preloader"
          className="pl-curtain"
          role="status"
          aria-live="polite"
          aria-label="Loading"
          initial={false}
          exit={curtainExit}
          style={{ ["--pl-curve" as string]: curveDepth }}
        >
          <motion.p
            className="pl-word"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 } }}
            exit={reduce ? undefined : { opacity: 0, y: -24, transition: { duration: 0.35, ease: "easeIn" } }}
          >
            <span className="pl-dot" aria-hidden="true" />
            <span aria-hidden="true">{list[index]}</span>
            <span className="pl-sr">Loading</span>
          </motion.p>

          {!reduce && (
            <motion.svg
              className="pl-curve"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              initial={false}
              exit={{ scaleY: 0, transition: { duration: exitDuration * 0.85, ease: EASE, delay: 0.1 + exitDuration * 0.15 } }}
            >
              {/* Quadratic edge: control point at 200 puts the deepest point at exactly 100. */}
              <path d="M0 0 L100 0 Q50 200 0 0 Z" />
            </motion.svg>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
