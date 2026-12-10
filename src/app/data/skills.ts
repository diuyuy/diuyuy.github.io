export type SkillGroup = {
  category: string;
  skills: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "TailwindCSS",
      "Shadcn/ui",
      "Tanstack Query",
      "Zustand",
    ],
  },
  {
    category: "Backend",
    skills: [
      "Node.js",
      "Hono",
      "NestJS",
      "Drizzle ORM",
      "Zod",
      "Socket.io",
      "Better Auth",
    ],
  },
  {
    category: "Database",
    skills: ["PostgreSQL", "Redis"],
  },
  {
    category: "DevOps",
    skills: ["Docker"],
  },
];
