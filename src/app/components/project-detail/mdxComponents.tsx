import type { MDXComponents } from "mdx/types";
import MdxHeading from "./MdxHeading";
import ZoomableImage from "../../../components/ZoomableImage";

/** 프로젝트 상세 MDX에 주입할 커스텀 컴포넌트 */
export const mdxComponents: MDXComponents = {
  h2: (props) => <MdxHeading as="h2" {...props} />,
  h3: (props) => <MdxHeading as="h3" {...props} />,
  // 마크다운 ![alt](src) 문법용
  img: (props) => <ZoomableImage {...props} />,
  // MDX에서 JSX로 직접 쓰는 이미지용: <Image src={...} alt="..." />
  // (JSX 소문자 <img>는 components 매핑으로 치환되지 않음)
  Image: ZoomableImage,
  // 열이 많은 표가 좁은 화면에서 본문 밖으로 넘치지 않도록 가로 스크롤 래퍼로 감쌈
  table: (props) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
};
