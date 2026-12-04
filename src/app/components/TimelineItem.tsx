import type { TimelineEntry } from "../data/experience";

type TimelineItemProps = TimelineEntry;

export default function TimelineItem({
  period,
  title,
  organization,
  description,
}: TimelineItemProps) {
  return (
    <li className="relative grid gap-1 pb-10 pl-6 last:pb-0 sm:grid-cols-[10rem_1fr] sm:gap-6 sm:pl-0">
      {/* 모바일: 좌측 포인트 점 */}
      <span className="absolute top-2 left-0 size-2 rounded-full bg-accent sm:hidden" />

      <p className="font-mono text-sm text-fg-subtle sm:pt-0.5">{period}</p>
      <div className="sm:border-l sm:border-border sm:pl-6">
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-accent">{organization}</p>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-muted">
            {description}
          </p>
        )}
      </div>
    </li>
  );
}
