import type { ReactNode } from "react";
import type { SectionId } from "../data/sections";
import Container from "../../components/Container";

type SectionProps = {
  id: SectionId;
  title: string;
  description?: string;
  children: ReactNode;
};

export default function Section({
  id,
  title,
  description,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className="scroll-mt-header border-t border-border py-24"
    >
      <Container>
        <header className="mb-12">
          <p className="font-mono text-sm text-accent">#{id}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">{title}</h2>
          {description && (
            <p className="mt-3 max-w-2xl text-fg-muted">{description}</p>
          )}
        </header>
        {children}
      </Container>
    </section>
  );
}
