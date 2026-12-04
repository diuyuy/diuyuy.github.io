import type { ReactNode } from "react";

type MdxArticleProps = {
  children: ReactNode;
  className?: string;
};

/**
 * MDX 콘텐츠를 감싸 @tailwindcss/typography의 prose 스타일을 적용하는 래퍼
 *
 * @example
 * import Post from "../posts/hello.mdx";
 * <MdxArticle><Post /></MdxArticle>
 */
export default function MdxArticle({ children, className = "" }: MdxArticleProps) {
  return (
    <article
      className={`prose prose-neutral dark:prose-invert max-w-none text-left ${className}`}
    >
      {children}
    </article>
  );
}
