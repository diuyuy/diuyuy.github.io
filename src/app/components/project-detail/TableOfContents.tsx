import type { TocItem } from "../../hooks/useTableOfContents";

type TableOfContentsProps = {
  items: TocItem[];
  activeId?: string;
};

export default function TableOfContents({
  items,
  activeId,
}: TableOfContentsProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="목차">
      <p className="font-mono text-xs text-fg-subtle">On this page</p>
      <ul className="mt-4 space-y-1 border-l border-border">
        {items.map(({ id, text, level }) => {
          const isActive = id === activeId;
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById(id)
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className={`-ml-px block border-l py-1 text-left text-sm transition-colors ${
                  level === 3 ? "pl-7" : "pl-4"
                } ${
                  isActive
                    ? "border-accent text-accent"
                    : "border-transparent text-fg-muted hover:text-fg"
                }`}
              >
                {text}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
