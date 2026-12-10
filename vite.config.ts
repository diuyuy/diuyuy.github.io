import mdx from "@mdx-js/rollup";
import rehypeShiki from "@shikijs/rehype";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import type { ShikiTransformer } from "shiki";
import { defineConfig } from "vite";
import remarkGfm from "remark-gfm";

/** Shiki가 <pre>에 넣는 테마 배경색을 제거해 bg-surface가 적용되도록 함 */
const removePreBackground: ShikiTransformer = {
  name: "remove-pre-background",
  pre(node) {
    const style = node.properties.style;
    if (typeof style === "string") {
      node.properties.style = style
        .split(";")
        .filter((decl) => decl.trim() && !decl.trim().startsWith("background-color"))
        .join(";");
    }
  },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // MDX는 react 플러그인보다 먼저 .mdx 파일을 JS로 변환해야 하므로 "pre"로 지정
    {
      enforce: "pre",
      ...mdx({
        // 표, 취소선, 체크리스트 등 GFM 문법 지원
        remarkPlugins: [remarkGfm],
        rehypePlugins: [[rehypeShiki, { theme: "github-dark", transformers: [removePreBackground] }]],
      }),
    },
    // .mdx 파일에도 Fast Refresh(HMR)가 적용되도록 include에 추가
    react({ include: /\.(jsx|js|mdx|md|tsx|ts)$/ }),
    tailwindcss(),
  ],
});
