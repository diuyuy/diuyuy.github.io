import learningmateThumbnail from "../../assets/images/learningmate/thumbnail.webp";
import studyDeskThumbnail from "../../assets/images/study-desk/thumbnail.webp";
import werewolvesThumbnail from "../../assets/images/werewolves-game/thumbnail.png";

export type StackGroup = {
  category: string;
  items: string[];
};

export type GithubLinks =
  | string
  | {
      frontend?: string;
      backend?: string;
    };

export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  stackGroups?: StackGroup[];
  period: string;
  role?: string;
  thumbnail?: string;
  links?: {
    /** 단일 저장소면 문자열, frontend/backend 저장소가 분리되어 있으면 객체로 지정 */
    github?: GithubLinks;
    demo?: string;
  };
};

export const PROJECTS: Project[] = [
  {
    slug: "study-desk",
    title: "Study Desk",
    summary:
      "Study Desk는 학습에 필요한 세 가지 도구(단어장, 노트, 칸반 보드)와 복습 기능을 하나로 합친 개인용 학습 앱입니다.",
    stack: ["Next.js", "TailwinsCSS", "dnd-kit", "Hono", "PostgreSQL"],
    stackGroups: [
      {
        category: "Frontend",
        items: [
          "Next.js",
          "TailwinsCSS",
          "Tanstack Query",
          "Zustand",
          "Tiptap",
          "dnd-kit",
        ],
      },
      {
        category: "Backend",
        items: ["Hono", "Drizzle ORM", "Better Auth", "Zod", "Vitest"],
      },
      {
        category: "Database",
        items: ["PostgreSQL"],
      },
    ],
    thumbnail: studyDeskThumbnail,
    period: "2026.11.26 – 2026.12",
    role: "1인 개발",
    links: {
      github: "https://github.com/",
    },
  },
  {
    slug: "learningmate",
    title: "Learningmate",
    summary:
      "경제 용어 학습을 돕는 AI 기반 학습 플랫폼입니다. 매일 새로운 경제 용어와 관련 학습 콘텐츠(동영상, AI 생성 아티클, 퀴즈)를 제공하여 경제 지식을 체계적으로 쌓을 수 있도록 돕습니다.",
    stack: ["React", "NestJS", "MySQL", "Redis", "AWS"],
    stackGroups: [
      {
        category: "Frontend",
        items: [
          "React",
          "Tailwindcss",
          "shadcn/ui",
          "Tanstack Query",
          "React Router",
          "Zod",
        ],
      },
      {
        category: "Backend",
        items: [
          "NestJS",
          "TypeScript",
          "Prisma",
          "Passport.js",
          "Zod",
          "Swagger",
          "BullMQ",
        ],
      },
      { category: "Database", items: ["MySQL", "Redis"] },
      { category: "External APIs", items: ["Brave Search API", "LLM API"] },
      {
        category: "Infrastructure",
        items: ["Nginx", "Docker", "AWS EC2", "AWS ECR", "AWS S3"],
      },
    ],
    thumbnail: learningmateThumbnail,
    period: "2025.08 – 2025.11",
    role: "백엔드 전체 개발 및 프론트엔드 인증 기능 구현",
    links: {
      github: {
        frontend: "https://github.com/diuyuy/learningmate_fe",
        backend: "https://github.com/diuyuy/learningmate_be_nest",
      },
    },
  },
  {
    slug: "wereworlves-game",
    title: "Werewolves Game",
    summary: "여러 사람이 모여 플레이하는 실시간 멀티플레이 마피아 게임입니다.",
    stack: ["Node.js", "React", "Hono", "Socket.io", "Phaser"],
    stackGroups: [
      {
        category: "Frontend",
        items: [
          "React",
          "TailwindCSS",
          "Socket.io-client",
          "Phaser 4",
          "Tanstack Query",
          "React Router",
          "Zustand",
          "Zod",
        ],
      },
      {
        category: "Backend",
        items: ["Node.js", "Hono", "Socket.io", "Zod", "Vitest"],
      },
    ],
    thumbnail: werewolvesThumbnail,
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
