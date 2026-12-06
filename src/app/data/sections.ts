export const SECTIONS = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

/**
 * HashRouter를 사용하므로 `href="#id"` 대신 스크롤 함수로 섹션 이동
 */
export function scrollToSection(
  id: SectionId,
  behavior: ScrollBehavior = "smooth",
) {
  document.getElementById(id)?.scrollIntoView({ behavior });
}
