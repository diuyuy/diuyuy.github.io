import { useCallback, useState } from "react";

export type TocItem = {
  id: string;
  text: string;
};

/**
 * 반환된 ref를 단 요소 안의 h2로 목차를 만들고, 현재 보고 있는 heading id를 추적
 *
 * ref를 단 요소는 MDX 본문과 같은 Suspense 경계 안에서 렌더링되어야
 * 마운트 시점에 heading이 모두 존재함
 */
export function useTableOfContents() {
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>();

  const ref = useCallback((root: HTMLElement | null) => {
    if (!root) return;

    const headings = Array.from(
      root.querySelectorAll<HTMLHeadingElement>("h2[id]"),
    );

    setItems(
      headings.map((heading) => ({
        id: heading.id,
        // textContent에는 hover용 "#" 앵커가 포함되므로 MdxHeading이 넣어둔 순수 텍스트 사용
        text: heading.dataset.tocText ?? heading.textContent ?? "",
      })),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      // 화면 상단 영역에 들어온 heading을 활성화
      { rootMargin: "-64px 0px -70% 0px" },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, []);

  return { ref, items, activeId };
}
