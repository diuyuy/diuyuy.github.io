import { PROJECTS } from "../data/projects";
import ProjectCard from "./ProjectCard";
import Section from "./Section";

export default function ProjectsSection() {
  return (
    <Section
      id="projects"
      title="Projects"
      description="개발에 참여한 팀 프로젝트 및 개인 프로젝트 목록입니다."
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
