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
      className={`prose prose-neutral prose-invert max-w-none prose-p:text-lg prose-li:text-lg prose-blockquote:text-lg text-left prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-code:before:content-none prose-code:after:content-none prose-code:font-normal [&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-surface [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 prose-pre:border prose-pre:border-border prose-pre:bg-surface prose-table:border-collapse prose-table:text-lg prose-table:border prose-table:border-border [&_th]:border [&_th]:border-border [&_th]:bg-surface [&_th]:px-4 [&_th]:py-2 [&_td]:border [&_td]:border-border [&_td]:px-4 [&_td]:py-2 ${className}`}
    >
      {children}
    </article>
  );
}
