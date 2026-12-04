import { Link } from "react-router";
import type { Project } from "../../data/projects";

type ProjectHeaderProps = {
  project: Project;
};

export default function ProjectHeader({ project }: ProjectHeaderProps) {
  return (
    <header>
      <Link
        to="/"
        state={{ scrollTo: "projects" }}
        className="inline-flex items-center gap-2 font-mono text-sm text-fg-muted transition-colors hover:text-accent"
      >
        <span aria-hidden>←</span>
        프로젝트 목록
      </Link>

      <p className="mt-10 font-mono text-sm text-accent">{project.period}</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        {project.title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted">
        {project.summary}
      </p>
    </header>
  );
}
