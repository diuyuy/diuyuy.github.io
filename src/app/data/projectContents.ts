import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import type { MDXProps } from "mdx/types";

type MdxContent = ComponentType<MDXProps>;

const modules = import.meta.glob<{ default: MdxContent }>(
  "../projects/*.mdx",
);

const contents = new Map<string, LazyExoticComponent<MdxContent>>();

for (const [path, load] of Object.entries(modules)) {
  const slug = path.split("/").pop()!.replace(/\.mdx$/, "");
  contents.set(slug, lazy(load));
}

/**
 * `src/app/projects/<slug>.mdx` 파일을 지연 로딩하는 컴포넌트 반환
 */
export function getProjectContent(slug: string) {
  return contents.get(slug);
}
