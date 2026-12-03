import type { Project } from "./ProjectsShowcase";
import { curaos } from "./curaos";
import { zoomShiksha } from "./zoomShiksha";
import { atlanticAvenue } from "./atlanticAvenue";

// Swap `image` for a real screenshot path (e.g. "/work/pegasus.jpg") when you have one.
// Until then the drawn gradient built from `palette` is shown.
export const projects: Project[] = [
  zoomShiksha,
  {
    id: "miss-luna",
    title: "Miss Luna",
    kind: "Brand site",
    summary: "A brand site for Miss Luna with a soft, nocturnal palette and an editorial layout for collections.",
    tags: ["Brand", "E-commerce", "Editorial"],
    palette: ["#8b7bff", "#14112b", "#f2c6ff"],
  },
  curaos,
  {
    id: "kyoto",
    title: "Kyoto Planner",
    kind: "Trip planner",
    summary: "A trip planner for Kyoto stays: pick neighbourhoods, compare listings and build a day-by-day plan.",
    tags: ["Planner", "Itinerary", "Data"],
    palette: ["#2fbf8f", "#0b1f19", "#d4ffe9"],
    sourceUrl: "https://github.com/ab-n-jain/AirbnbKyotoPlanner",
  },
  atlanticAvenue,
];
