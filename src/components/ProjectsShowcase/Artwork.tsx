import type { Project } from "./ProjectsShowcase";

/** Project screenshot, or a gradient drawn from the project palette when there is no image. */
export function Artwork({ project }: { project: Project }) {
  if (project.image) {
    return <img className="ps-img" src={project.image} alt="" draggable={false} />;
  }
  const [glow, base, hi] = project.palette;
  return (
    <div
      className="ps-art"
      style={{
        background: `radial-gradient(60% 90% at 35% 110%, ${glow} 0%, transparent 60%),
          radial-gradient(40% 60% at 80% 10%, ${hi}55 0%, transparent 70%),
          linear-gradient(135deg, ${base} 0%, #0a0a0c 100%)`,
      }}
    >
      <span>{project.kind}</span>
    </div>
  );
}
