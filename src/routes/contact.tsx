import { createFileRoute, Link } from "@tanstack/react-router";
import { site, generalWhatsapp } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => {
    const { meta, links } = pageMeta({
      title: "Contact — SickDevs NG Tech Hub",
      description:
        "Contact SickDevs NG Tech Hub on WhatsApp or by email for programme schedules, fees, group training and enrolment.",
      path: "/contact",
    });
    return { meta, links };
  },
  component: Contact,
});

function Contact() {
  return (
    <>
      <section className="hero-glow border-b border-border">
        <div className="container-page py-16 md:py-20">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">
              Talk to the Tech Hub
            </h1>
            <p className="mt-5 max-w-2xl text-muted-foreground">
              WhatsApp is the fastest way to reach us. Tell us which programme
              you're interested in and we'll confirm the schedule, format and
              fees.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="panel h-full p-8">
              <h2 className="font-display text-xl font-bold">Reach us</h2>
              <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
                <li>
                  <span className="block text-xs tracking-wide text-primary uppercase">
                    Email
                  </span>
                  <a
                    href={`mailto:${site.email}`}
                    className="hover:text-primary"
                  >
                    {site.email}
                  </a>
                  <br />
                  <a
                    href={`mailto:${site.emailAlt}`}
                    className="hover:text-primary"
                  >
                    {site.emailAlt}
                  </a>
                </li>
                <li>
                  <span className="block text-xs tracking-wide text-primary uppercase">
                    Phone / WhatsApp
                  </span>
                  <a href={site.phoneHref} className="hover:text-primary">
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <span className="block text-xs tracking-wide text-primary uppercase">
                    Location
                  </span>
                  {site.location}
                </li>
              </ul>
              <a
                href={generalWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-primary mt-7"
              >
                Chat on WhatsApp
              </a>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="panel h-full p-8">
              <h2 className="font-display text-xl font-bold">Opening hours</h2>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {site.businessHours.map((h) => (
                  <li
                    key={h.days}
                    className="flex justify-between gap-4 border-b border-border pb-2"
                  >
                    <span className="text-foreground">{h.days}</span>
                    <span>{h.hours}</span>
                  </li>
                ))}
              </ul>
              <h3 className="mt-7 font-display text-base font-semibold">
                Follow us
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {site.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chip text-xs"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
              <Link to="/enrol" className="btn-base btn-outline mt-7">
                Enrol in a programme
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {site.mapsEmbedUrl && (
        <section className="pb-20">
          <div className="container-page">
            <Reveal>
              <h2 className="font-display text-xl font-bold">Find us</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {site.location}
              </p>
              <div className="panel mt-5 overflow-hidden p-0">
                <iframe
                  src={site.mapsEmbedUrl}
                  title="Map showing SickDevs Tech Hub location"
                  className="block h-[420px] w-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
