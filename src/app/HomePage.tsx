import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import ContactSection from "./components/ContactSection";
import ExperienceSection from "./components/ExperienceSection";
import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import { scrollToSection, type SectionId } from "./data/sections";

type HomeLocationState = { scrollTo?: SectionId } | null;

export default function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const scrollTo = (location.state as HomeLocationState)?.scrollTo;

  // 다른 페이지에서 특정 섹션으로 이동 요청이 온 경우
  useEffect(() => {
    if (!scrollTo) return;
    // 페이지 전환 직후에는 스크롤 애니메이션 없이 바로 이동
    scrollToSection(scrollTo, "instant");
    // 뒤로가기 등으로 다시 진입했을 때 반복 스크롤되지 않도록 state 제거
    // ScrollRestoration이 새 location으로 보고 맨 위로 되돌리지 않도록 preventScrollReset 지정
    navigate(".", { replace: true, state: null, preventScrollReset: true });
  }, [scrollTo, navigate]);

  return (
    <main>
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
