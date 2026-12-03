import { Preloader } from "./components/Preloader";
import { ProjectsShowcase } from "./components/ProjectsShowcase";
import { projects } from "./components/ProjectsShowcase/projects";

export default function App() {
  return (
    <>
      <Preloader />
      <ProjectsShowcase projects={projects} heading="Selected work" />
    </>
  );
}
