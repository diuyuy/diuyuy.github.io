import learningmateThumbnail from "../../assets/images/learningmate/thumbnail.png";
import studyDeskThumbnail from "../../assets/images/study-desk/thumbnail.png";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  period: string;
  role?: string;
  thumbnail?: string;
  links?: {
    github?: string;
    demo?: string;
  };
};

export const PROJECTS: Project[] = [
  {
    slug: "project-one",
    title: "Project One",
    summary:
      "프로젝트를 한두 줄로 간단하게 소개하는 문장입니다. 어떤 문제를 해결했는지 적어주세요.",
    stack: ["React", "TypeScript", "Spring Boot", "PostgreSQL"],
    thumbnail: studyDeskThumbnail,
    period: "2025.03 – 2025.06",
    role: "풀스택 (기여도 70%)",
    links: {
      github: "https://github.com/",
      demo: "https://example.com/",
    },
  },
  {
    slug: "learningmate",
    title: "Learningmate",
    summary:
      "경제 용어 학습을 돕는 AI 기반 학습 플랫폼입니다. 매일 새로운 경제 용어와 관련 학습 콘텐츠(동영상, AI 생성 아티클, 퀴즈)를 제공하여 경제 지식을 체계적으로 쌓을 수 있도록 돕습니다.",
    stack: ["TypeScript", "React", "NestJS", "MySQL", "Redis", ""],
    thumbnail: learningmateThumbnail,
    period: "2025.08 – 2025.11",
    role: "프론트엔드 및 백엔드 개발",
  },
  {
    slug: "project-three",
    title: "Project Three",
    summary:
      "프로젝트를 한두 줄로 간단하게 소개하는 문장입니다. 맡은 역할을 적어주세요.",
    stack: ["React", "Zustand", "Node.js", "AWS"],
    thumbnail: learningmateThumbnail,
    period: "2025.08 – 2025.11",
  },
  // {
  //   slug: "project-four",
  //   title: "Project Four",
  //   summary:
  //     "프로젝트를 한두 줄로 간단하게 소개하는 문장입니다. 사용한 기술의 선택 이유를 적어주세요.",
  //   stack: ["Vue", "Express", "MySQL", "Docker"],
  //   thumbnail: learningMateScreenshot,
  //   period: "2023.09 – 2023.12",
  // },
];

export function getProjectBySlug(slug: string | undefined) {
  return PROJECTS.find((project) => project.slug === slug);
}
