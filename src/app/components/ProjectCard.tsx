import { Link } from "react-router";
import type { Project } from "../data/projects";
import Tag from "../../components/Tag";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const { slug, title, summary, stack, period, thumbnail } = project;

  return (
    <Link
      to={`/projects/${slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-border-strong hover:bg-surface-hover"
    >
      <div className="aspect-video overflow-hidden border-b border-border">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-linear-to-br from-accent-soft to-transparent font-mono text-4xl font-bold text-fg-subtle transition-transform duration-500 group-hover:scale-105">
            {title.charAt(0)}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs text-fg-subtle">{period}</p>
        <h3 className="mt-2 flex items-center gap-2 text-xl font-semibold">
          {title}
          <span
            aria-hidden
            className="text-accent opacity-0 transition-opacity group-hover:opacity-100"
          >
            →
          </span>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-fg-muted">
          {summary}
        </p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {stack.map((tech) => (
            <li key={tech}>
              <Tag label={tech} />
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
