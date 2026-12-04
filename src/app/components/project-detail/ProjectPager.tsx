import { Link } from "react-router";
import { PROJECTS, type Project } from "../../data/projects";

type ProjectPagerProps = {
  slug: string;
};

export default function ProjectPager({ slug }: ProjectPagerProps) {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  const prev = PROJECTS[index - 1];
  const next = PROJECTS[index + 1];

  return (
    <nav
      aria-label="다른 프로젝트"
      className="grid gap-4 border-t border-border pt-10 sm:grid-cols-2"
    >
      {prev ? <PagerLink project={prev} direction="prev" /> : <span />}
      {next && <PagerLink project={next} direction="next" />}
    </nav>
  );
}

type PagerLinkProps = {
  project: Project;
  direction: "prev" | "next";
};

function PagerLink({ project, direction }: PagerLinkProps) {
  const isNext = direction === "next";

  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`group rounded-xl border border-border px-5 py-4 transition-colors hover:border-border-strong hover:bg-surface ${
        isNext ? "sm:col-start-2 sm:text-right" : ""
      }`}
    >
      <p className="font-mono text-xs text-fg-subtle">
        {isNext ? "Next →" : "← Previous"}
      </p>
      <p className="mt-1 font-semibold transition-colors group-hover:text-accent">
        {project.title}
      </p>
    </Link>
  );
}
