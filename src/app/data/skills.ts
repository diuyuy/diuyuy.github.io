export type SkillGroup = {
  category: string;
  skills: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    skills: ["React", "TypeScript", "TailwindCSS", "Zustand", "Next.js", "Vue"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "NestJS", "Spring Boot", "Express", "Python"],
  },
  {
    category: "Database",
    skills: ["PostgreSQL", "MySQL", "Redis", "MongoDB"],
  },
  {
    category: "DevOps",
    skills: ["Docker", "GitHub Actions", "AWS", "Nginx"],
  },
];
