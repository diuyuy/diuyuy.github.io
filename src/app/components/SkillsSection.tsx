import { SKILL_GROUPS } from "../data/skills";
import Section from "./Section";
import Tag from "../../components/Tag";

export default function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <div className="mb-8 flex gap-4 font-mono text-xs text-fg-subtle">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-accent" />
          주로 사용
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-fg-subtle" />
          사용 경험 있음
        </span>
      </div>

      <dl className="divide-y divide-border">
        {SKILL_GROUPS.map(({ category, primary, familiar }) => (
          <div
            key={category}
            className="grid gap-3 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6"
          >
            <dt className="font-mono text-sm text-fg-muted">{category}</dt>
            <dd className="flex flex-wrap gap-2">
              {primary.map((skill) => (
                <Tag key={skill} label={skill} variant="accent" />
              ))}
              {familiar.map((skill) => (
                <Tag key={skill} label={skill} />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
