import { PROJECTS } from "../data/projects";
import ProjectCard from "./ProjectCard";
import Section from "./Section";

export default function ProjectsSection() {
  return (
    <Section
      id="projects"
      title="Projects"
      description="직접 설계하고 개발한 대표 프로젝트입니다."
    >
      <ul className="grid gap-6 sm:grid-cols-2">
        {PROJECTS.map((project) => (
          <li key={project.slug} className="flex">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
