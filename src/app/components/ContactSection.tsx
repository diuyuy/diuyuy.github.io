import { PROFILE } from "../data/profile";
import Section from "./Section";

const CONTACTS = [
  { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: "GitHub", value: PROFILE.github, href: PROFILE.github },
];

export default function ContactSection() {
  return (
    <Section
      id="contact"
      title="Contact"
      description="함께 일하고 싶으시거나 궁금한 점이 있다면 편하게 연락주세요."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {CONTACTS.map(({ label, value, href }) => (
          <li key={label} className="flex">
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group flex w-full flex-col gap-3 rounded-xl border border-border bg-surface px-6 py-5 transition-colors hover:border-border-strong hover:bg-surface-hover"
            >
              <span className="flex items-center justify-between font-mono text-sm text-fg-subtle">
                {label}
                <span
                  aria-hidden
                  className="transition-colors group-hover:text-accent"
                >
                  ↗
                </span>
              </span>
              <span className="truncate text-fg transition-colors group-hover:text-accent">
                {value}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
