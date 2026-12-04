import mdx from "@mdx-js/rollup";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // MDX는 react 플러그인보다 먼저 .mdx 파일을 JS로 변환해야 하므로 "pre"로 지정
    { enforce: "pre", ...mdx() },
    // .mdx 파일에도 Fast Refresh(HMR)가 적용되도록 include에 추가
    react({ include: /\.(jsx|js|mdx|md|tsx|ts)$/ }),
    tailwindcss(),
  ],
});
