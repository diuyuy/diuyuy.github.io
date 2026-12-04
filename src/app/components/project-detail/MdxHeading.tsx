import type { ComponentPropsWithoutRef } from "react";
import { getNodeText, slugify } from "../../utils/slugify";

type HeadingProps = ComponentPropsWithoutRef<"h2"> & {
  as: "h2" | "h3";
};

/**
 * MDX의 ## / ### 에 id를 부여해 목차와 연결되도록 하는 heading
 */
export default function MdxHeading({
  as: Tag,
  id,
  children,
  className = "",
  ...props
}: HeadingProps) {
  const text = getNodeText(children);
  const headingId = id ?? slugify(text);

  return (
    <Tag
      id={headingId}
      data-toc-text={text}
      className={`group scroll-mt-[calc(var(--header-height)+1.5rem)] ${className}`}
      {...props}
    >
      {children}
      <span
        aria-hidden
        className="ml-2 font-mono text-accent opacity-0 transition-opacity group-hover:opacity-100"
      >
        #
      </span>
    </Tag>
  );
}
