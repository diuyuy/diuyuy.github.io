import { PROFILE } from "../data/profile";
import { scrollToSection } from "../data/sections";
import Container from "../../components/Container";
import HeroCodeCard from "./HeroCodeCard";

export default function HeroSection() {
  return (
    <section className="flex min-h-svh items-center pt-header">
      <Container className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
        <div>
          <p className="font-mono text-sm text-accent">
            {"// "}
            {PROFILE.role}
          </p>
          <h1 className="mt-4 text-4xl leading-tight font-bold tracking-tight sm:text-6xl">
            안녕하세요,
            <br />
            {PROFILE.name}입니다.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
            {PROFILE.intro}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
            >
              Contact
              <span aria-hidden>→</span>
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-surface"
            >
              GitHub
              <span aria-hidden>↗</span>
            </a>
          </div>
        </div>

        <div className="hidden lg:block">
          <HeroCodeCard />
        </div>
      </Container>
    </section>
  );
}
