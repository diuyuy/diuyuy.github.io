import { SKILL_GROUPS } from "../data/skills";
import Section from "./Section";
import Tag from "../../components/Tag";

export default function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="divide-y divide-border">
        {SKILL_GROUPS.map(({ category, skills }) => (
          <div
            key={category}
            className="grid gap-3 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6"
          >
            <dt className="font-mono text-sm text-fg-muted">{category}</dt>
            <dd className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Tag key={skill} label={skill} variant="accent" />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
