import learningMateScreenshot from "../../assets/images/learningmate-screenshot.png";
import studyDeskScreenshot from "../../assets/images/study-desk-screenshot.png";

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
    thumbnail: studyDeskScreenshot,
    period: "2025.03 – 2025.06",
    role: "풀스택 (기여도 70%)",
    links: {
      github: "https://github.com/",
      demo: "https://example.com/",
    },
  },
  {
    slug: "project-two",
    title: "Project Two",
    summary:
      "프로젝트를 한두 줄로 간단하게 소개하는 문장입니다. 핵심 기능과 성과를 적어주세요.",
    stack: ["Next.js", "NestJS", "Redis"],
    thumbnail: learningMateScreenshot,
    period: "2024.09 – 2024.12",
    role: "프론트엔드 및 백엔드 개발",
  },
  {
    slug: "project-three",
    title: "Project Three",
    summary:
      "프로젝트를 한두 줄로 간단하게 소개하는 문장입니다. 맡은 역할을 적어주세요.",
    stack: ["React", "Zustand", "Node.js", "AWS"],
    thumbnail: learningMateScreenshot,
    period: "2024.03 – 2024.06",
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
