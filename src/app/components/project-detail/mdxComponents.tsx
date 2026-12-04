import type { MDXComponents } from "mdx/types";
import MdxHeading from "./MdxHeading";

/** 프로젝트 상세 MDX에 주입할 커스텀 컴포넌트 */
export const mdxComponents: MDXComponents = {
  h2: (props) => <MdxHeading as="h2" {...props} />,
  h3: (props) => <MdxHeading as="h3" {...props} />,
  img: (props) => <img {...props} />,
};
