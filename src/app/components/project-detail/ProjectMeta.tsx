import type { ReactNode } from "react";
import type { Project } from "../../data/projects";
import Tag from "../../../components/Tag";

type ProjectMetaProps = {
  project: Project;
};

const LINK_LABELS = {
  github: "GitHub",
  demo: "Demo",
} as const;

export default function ProjectMeta({ project }: ProjectMetaProps) {
  const { period, role, stack, stackGroups, links = {} } = project;
  const linkEntries = Object.entries(links).filter(
    (entry): entry is [keyof typeof LINK_LABELS, string] => Boolean(entry[1]),
  );

  return (
    <dl className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
      <MetaItem label="Period">
        <span className="font-mono">{period}</span>
      </MetaItem>
      <MetaItem label="Role">{role ?? "—"}</MetaItem>
      <MetaItem label="Stack" wide>
        <ul className="list-disc space-y-2 pl-5 marker:text-accent">
          {stackGroups
            ? stackGroups.map(({ category, items }) => (
                <li key={category}>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 font-semibold">{category}:</span>
                    <ul className="contents">
                      {items.map((tech) => (
                        <li key={tech}>
                          <Tag label={tech} variant="accent" />
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))
            : stack.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
      </MetaItem>
      {linkEntries.length > 0 && (
        <MetaItem label="Links" wide>
          <ul className="flex flex-wrap gap-4">
            {linkEntries.map(([key, href]) => (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-fg transition-colors hover:text-accent"
                >
                  {LINK_LABELS[key]}
                  <span aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </MetaItem>
      )}
    </dl>
  );
}

type MetaItemProps = {
  label: string;
  wide?: boolean;
  children: ReactNode;
};

function MetaItem({ label, wide = false, children }: MetaItemProps) {
  return (
    <div className={`bg-surface px-5 py-4 ${wide ? "sm:col-span-2" : ""}`}>
      <dt className="font-mono text-xs text-fg-subtle">{label}</dt>
      <dd className="mt-1.5 text-sm text-fg">{children}</dd>
    </div>
  );
}
