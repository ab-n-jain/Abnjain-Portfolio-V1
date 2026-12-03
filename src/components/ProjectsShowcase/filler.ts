// Seeded filler text so each case study has stable placeholder sections until real copy is written.
const WORDS = (
  "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore " +
  "magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat " +
  "duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat " +
  "cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum"
).split(" ");

function rng(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
}

export function fillerParagraphs(seed: string, count: number): string[] {
  const r = rng(seed);
  const pick = () => WORDS[Math.floor(r() * WORDS.length)];
  return Array.from({ length: count }, () => {
    const sentences = 3 + Math.floor(r() * 3);
    return Array.from({ length: sentences }, () => {
      const n = 9 + Math.floor(r() * 12);
      const s = Array.from({ length: n }, pick).join(" ");
      return s[0].toUpperCase() + s.slice(1) + ".";
    }).join(" ");
  });
}

export const DEFAULT_SECTION_TITLES = ["The brief", "Research", "Information architecture", "Visual design", "Build", "Outcome", "What I learned"];
