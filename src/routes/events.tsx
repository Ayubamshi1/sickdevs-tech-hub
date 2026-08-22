import { createFileRoute, Link } from "@tanstack/react-router";
import { events, eventDateLabel } from "@/data/events";
import { whatsappLink, eventMessage } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/events")({
  head: () => {
    const { meta, links } = pageMeta({
      title:
        "Events — Workshops, Bootcamps & Tech Talks | SickDevs NG Tech Hub",
      description:
        "Workshops, bootcamps, seminars, tech talks and practical sessions at SickDevs NG Tech Hub. Register your interest and we'll share dates as they are confirmed.",
      path: "/events",
    });
    return { meta, links };
  },
  component: Events,
});

function Events() {
  return (
    <>
      <section className="hero-glow border-b border-border">
        <div className="container-page py-16 md:py-20">
          <Reveal>
            <p className="eyebrow">Events</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">
              Workshops, bootcamps &amp; tech talks
            </h1>
            <p className="mt-5 max-w-2xl text-muted-foreground">
              Short, focused sessions alongside our full programmes. Dates are
              announced as they are confirmed — register your interest and we'll
              notify you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-5 md:grid-cols-2">
          {events.map((e, i) => (
            <Reveal key={e.slug} delay={i * 60}>
              <article className="panel flex h-full flex-col p-6">
                <div className="flex flex-wrap gap-2">
                  <span className="chip-primary text-xs">{e.type}</span>
                  <span className="chip text-xs">{eventDateLabel(e)}</span>
                </div>
                <h2 className="mt-4 font-display text-lg font-semibold">
                  {e.title}
                </h2>
                <p className="mt-2.5 text-sm text-muted-foreground">
                  {e.summary}
                </p>
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {e.description.map((d) => (
                    <p key={d}>{d}</p>
                  ))}
                </div>
                <h3 className="mt-5 text-xs font-semibold tracking-wide text-primary uppercase">
                  Agenda
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                  {e.agenda.map((a) => (
                    <li key={a}>· {a}</li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-muted-foreground">
                  Venue: {e.location ?? "To be announced"} · Speaker:{" "}
                  {e.speaker ?? "To be announced"}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={whatsappLink(eventMessage(e.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-base btn-primary text-sm"
                  >
                    Register interest
                  </a>
                  {e.relatedProgramme && (
                    <Link
                      to="/programs/$slug"
                      params={{ slug: e.relatedProgramme }}
                      className="btn-base btn-outline text-sm"
                    >
                      Related programme
                    </Link>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
