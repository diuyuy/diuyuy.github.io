export type TimelineEntry = {
  period: string;
  title: string;
  organization: string;
  description?: string;
};

export const EXPERIENCE: TimelineEntry[] = [
  {
    period: "2025.01 – 현재",
    title: "Full-Stack Developer",
    organization: "회사 이름",
    description: "담당 업무와 주요 성과를 간단히 적어주세요.",
  },
  {
    period: "2024.03 – 2024.12",
    title: "부트캠프 / 교육 과정",
    organization: "기관 이름",
    description: "수료한 과정과 배운 내용을 간단히 적어주세요.",
  },
  {
    period: "2019.03 – 2025.02",
    title: "컴퓨터공학 학사",
    organization: "대학교 이름",
  },
];
