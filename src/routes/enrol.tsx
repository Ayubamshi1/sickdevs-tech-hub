import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { programs, certificationNote, learningFormats } from "@/data/programs";
import { whatsappLink, enrolMessage, generalWhatsapp } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/enrol")({
  head: () => {
    const { meta, links } = pageMeta({
      title: "Enrol — SickDevs NG Tech Hub",
      description:
        "Enrol in a SickDevs NG Tech Hub programme. Pick a programme, send us a WhatsApp message and we'll confirm the schedule, format and fees.",
      path: "/enrol",
    });
    return { meta, links };
  },
  component: Enrol,
});

function Enrol() {
  const [slug, setSlug] = useState(programs[0]?.slug ?? "");
  const selected = programs.find((p) => p.slug === slug);

  return (
    <>
      <section className="hero-glow border-b border-border">
        <div className="container-page py-16 md:py-20">
          <Reveal>
            <p className="eyebrow">Enrol</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">
              Start your programme
            </h1>
            <p className="mt-5 max-w-2xl text-muted-foreground">
              Choose a programme below and send the pre-filled WhatsApp message.
              We'll confirm the schedule, format, fees and next steps with you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="panel p-8">
              <label
                htmlFor="programme"
                className="text-xs font-medium tracking-wide uppercase"
              >
                Choose a programme
              </label>
              <select
                id="programme"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="field mt-2"
              >
                {programs.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </select>

              {selected && (
                <div className="mt-6">
                  <p className="text-sm text-muted-foreground">
                    {selected.summary}
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {selected.category} · {selected.level}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={whatsappLink(enrolMessage(selected.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-base btn-primary"
                    >
                      Enrol on WhatsApp
                    </a>
                    <Link
                      to="/programs/$slug"
                      params={{ slug: selected.slug }}
                      className="btn-base btn-outline"
                    >
                      View programme
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="panel h-full p-8">
              <h2 className="font-display text-xl font-bold">
                How enrolment works
              </h2>
              <ol className="mt-5 space-y-4 text-sm text-muted-foreground">
                <li>
                  <span className="text-primary">01.</span> Choose the programme
                  you want.
                </li>
                <li>
                  <span className="text-primary">02.</span> Send the pre-filled
                  WhatsApp message.
                </li>
                <li>
                  <span className="text-primary">03.</span> We confirm schedule,
                  format and fees.
                </li>
                <li>
                  <span className="text-primary">04.</span> You complete
                  enrolment and start training.
                </li>
              </ol>
              <h3 className="mt-7 font-display text-base font-semibold">
                Learning formats
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {learningFormats.map((f) => (
                  <li key={f.title}>· {f.title}</li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-muted-foreground">
                {certificationNote}
              </p>
              <a
                href={generalWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-accent mt-6 w-full"
              >
                Ask a question first
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
