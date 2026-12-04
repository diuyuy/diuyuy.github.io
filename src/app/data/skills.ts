export type SkillGroup = {
  category: string;
  primary: string[];
  familiar: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    primary: ["React", "TypeScript", "TailwindCSS", "Zustand"],
    familiar: ["Next.js", "Vue"],
  },
  {
    category: "Backend",
    primary: ["Node.js", "NestJS", "Spring Boot"],
    familiar: ["Express", "Python"],
  },
  {
    category: "Database",
    primary: ["PostgreSQL", "MySQL"],
    familiar: ["Redis", "MongoDB"],
  },
  {
    category: "DevOps",
    primary: ["Docker", "GitHub Actions"],
    familiar: ["AWS", "Nginx"],
  },
];
