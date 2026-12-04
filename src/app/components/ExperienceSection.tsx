import { EXPERIENCE } from "../data/experience";
import Section from "./Section";
import TimelineItem from "./TimelineItem";

export default function ExperienceSection() {
  return (
    <Section id="experience" title="Education & Experience">
      <ol>
        {EXPERIENCE.map((entry) => (
          <TimelineItem key={`${entry.period}-${entry.title}`} {...entry} />
        ))}
      </ol>
    </Section>
  );
}
