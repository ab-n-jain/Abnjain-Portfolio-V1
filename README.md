# Projects Showcase

A hover-to-preview project list with a throwable preview and a shared-element morph into a detail view.
Inspired by the interaction in Skiper UI's "Projects Showcase" (skiper80). This is an original
implementation: no Skiper code or assets are used.

Built with React 18 and Motion 11 (`motion/react`, formerly Framer Motion). Plain CSS, no Tailwind needed.

## Run the demo

```bash
npm install
npm run dev
```

## Drop it into the portfolio

1. `npm install motion` in the portfolio.
2. Copy `src/components/ProjectsShowcase/` into the portfolio's components folder.
3. Edit `projects.ts` with your projects. Each project can take `sections: [{ title, paragraphs }]`;
   without them, seeded filler sections from `filler.ts` are shown. For a full case study, give a section a `heading` and
   `blocks` (figures, stats, cards, tables, notes and more; see `CaseBlocks.tsx`). `curaos.ts` is a complete example. Add `image: "/work/<name>.jpg"` for real screenshots,
   and `liveUrl` / `sourceUrl` for the buttons.
4. Render it:

```tsx
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { projects } from "@/components/ProjectsShowcase/projects";

<ProjectsShowcase projects={projects} heading="Selected work" />
```

**Next.js App Router:** add `"use client";` as the first line of `ProjectsShowcase.tsx`.

## Intro preloader

`src/components/Preloader/` is an intro curtain that flashes a greeting in several languages, then lifts away
with a curved bottom edge that flattens as it leaves, revealing the page. Inspired by Skiper UI's "Words preloader"
(skiper8); original implementation, no Skiper code.

```tsx
import { Preloader } from "@/components/Preloader";

<Preloader />            {/* render once, above the page */}
<ProjectsShowcase ... />
```

It leaves when **both** the word sequence has played (or `minDurationMs`) **and** the page is ready (web fonts,
window load, and an optional `waitFor` promise), but never later than `maxWaitMs` (default 6s).
Only transforms are animated, nothing is measured in JavaScript (resize-safe), timers are cleaned up, and with
reduced motion it shows one word and fades out.

| Prop | Default | What it does |
| --- | --- | --- |
| `words` | Hello, Bonjour, Ciao, Olà, やあ, Hallå, Guten Tag, नमस्ते | Greetings in order |
| `firstWordMs` / `wordMs` | 900 / 160 | Hold time for the first word / each following word |
| `minDurationMs` | full word sequence + 250ms | Never leaves earlier than this |
| `maxWaitMs` | 6000 | Always leaves by this time |
| `waitFor` | none | Extra promise to wait for (keep it stable, e.g. created outside the component) |
| `exitDuration` | 0.85 | Curtain lift, seconds |
| `curveDepth` | `22vh` | How deep the curved edge is |
| `oncePerSession` | false | Skip it on later page loads in the same tab |
| `onExitStart` / `onDone` | none | Callbacks when it starts lifting / is gone |

Colours, font and word size are CSS custom properties at the top of `Preloader.css`
(`--pl-bg`, `--pl-fg`, `--pl-font`, `--pl-size`). **Next.js App Router:** add `"use client";` to `Preloader.tsx`.

## More Works carousel

At the bottom of every case study, `MoreWork.tsx` loops through all the other projects (never the open one),
starting with the next project in the list. Inspired by Skiper UI's auto-playing carousel (skiper78); original
implementation. Each slide shows the project's title and description above its image.

- Image zones (mouse): the left 15% shows a "← Previous" label and goes back a slide, the right 15% shows "Next →",
  and the middle 70% shows "Open Project ↗" and opens that case study (the page fades out and the new one opens at
  the top). The label replaces the cursor. Change the width with `SIDE_ZONE` in `MoreWork.tsx`.
- Keyboard: the image is a button, so Enter opens the project; arrows, dots and left/right arrow keys change slide.
  On touch screens a tap opens and a swipe changes slide.
- Autoplays every `SLIDE_SECONDS` (6s); the active dot fills up as a timer and restarts on every slide change, including
  manual ones. Pauses while the pointer is over the slide's title, description or image (not the controls), while a control in it has keyboard (Tab) focus, while it is less than half on screen, while the tab is hidden, and with
  the pause button. With reduced motion it doesn't autoplay and cross-fades.
- Slide motion: the new slide comes in from the side it's coming from while the old one leaves the other way,
  both with a short blur. Tune `slideVariants` in `MoreWork.tsx`; styles are the `.ps-more-*` rules in `ProjectsShowcase.css`.

## How it works

| Behaviour | Technique |
| --- | --- |
| Title dims/brightens, dot appears | `animate={{ opacity }}` on each title, `AnimatePresence` spring on the dot |
| Preview swaps on hover | `AnimatePresence mode="popLayout"` cross-fade inside the preview |
| Preview can be thrown | `drag` + `dragMomentum` with `dragConstraints` set to the stage, so it can't be lost |
| Title and image morph into detail view (click a title or the preview) | Shared `layoutId` inside a `LayoutGroup` (Motion does FLIP + corner correction) |
| Detail copy and rule line | Delayed fade-up, rule grows with `scaleX` 0 → 1 |
| Case study layout | Skiper60 nav columns (48px padding, 300px nav, 48px gap), content fills the rest, 10% close zone on the right. Single column below 768px |
| Side navigation | Sticky list of sections; the one you're reading lights up and a bar springs to it. Click to jump |
| Close | "Back to all work" (top left), click the right 10% of the screen or the strip left of the nav (a "Back to all works" label replaces the cursor there), or Esc |
| Accessibility | Keyboard focus selects a project, `useReducedMotion` turns the motion off |

Layout guide lines (dashed lines at the case study column edges) are off; set `SHOW_GUIDES = true` in `ProjectsShowcase.tsx` to show them while checking the layout.

Tune the morph feel with the `morph` spring at the top of `ProjectsShowcase.tsx`, and colours/fonts with the
CSS custom properties at the top of `ProjectsShowcase.css`.
