import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

export function LegalPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  const updated = "August 2026";

  return (
    <>
      <section className="hero-glow border-b border-border">
        <div className="container-page py-16 md:py-20">
          <Reveal>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">
              {title}
            </h1>
            <p className="mt-5 text-sm text-muted-foreground">
              Last updated: {updated}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <div className="panel max-w-3xl p-8 md:p-10">
            <div className="legal-prose space-y-5 text-sm leading-relaxed text-muted-foreground">
              {children}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
