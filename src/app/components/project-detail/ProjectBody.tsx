import type { LazyExoticComponent, ComponentType } from "react";
import type { MDXProps } from "mdx/types";
import MdxArticle from "../../../components/MdxArticle";
import { useTableOfContents } from "../../hooks/useTableOfContents";
import { mdxComponents } from "./mdxComponents";
import TableOfContents from "./TableOfContents";

type ProjectBodyProps = {
  Content: LazyExoticComponent<ComponentType<MDXProps>>;
};

/**
 * MDX 본문 + 우측 목차
 * Suspense 경계 안에서 렌더링되어야 함 (useTableOfContents 참고)
 */
export default function ProjectBody({ Content }: ProjectBodyProps) {
  const { ref, items, activeId } = useTableOfContents();

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_13rem]">
      <div ref={ref} className="min-w-0">
        <MdxArticle>
          <Content components={mdxComponents} />
        </MdxArticle>
      </div>
      <aside className="hidden lg:block">
        <div className="sticky top-[calc(var(--header-height)+2rem)]">
          <TableOfContents items={items} activeId={activeId} />
        </div>
      </aside>
    </div>
  );
}
