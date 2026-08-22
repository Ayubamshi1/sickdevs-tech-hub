import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { programs } from "@/data/programs";
import { whatsappLink, enrolMessage, instructorMessage } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import {
  pageMeta,
  jsonLd,
  courseSchema,
  faqSchema,
  breadcrumbSchema,
} from "@/lib/seo";

export const Route = createFileRoute("/programs/$slug")({
  loader: ({ params }) => {
    const program = programs.find((p) => p.slug === params.slug);
    if (!program) throw notFound();
    return { program };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Programme unavailable" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const p = loaderData.program;
    const path = `/programs/${params.slug}`;
    const { meta, links } = pageMeta({
      title: `${p.name} — SickDevs NG Tech Hub`,
      description: p.summary,
      path,
      keywords: [p.name, p.category, ...p.keySkills],
    });
    return {
      meta,
      links,
      scripts: [
        jsonLd(
          courseSchema({
            name: p.name,
            description: p.summary,
            path,
            level: p.level,
          }),
        ),
        jsonLd(faqSchema(p.faqs)),
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Programmes", path: "/programs" },
            { name: p.name, path },
          ]),
        ),
      ],
    };
  },
  component: ProgramDetail,
});

function Section({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="section" className="border-t border-border py-12">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </Reveal>
  );
}

function ProgramDetail() {
  const { program: p } = Route.useLoaderData();
  const related = programs
    .filter((x) => x.category === p.category && x.slug !== p.slug)
    .slice(0, 3);

  return (
    <>
      <section className="hero-glow border-b border-border">
        <div className="container-page py-14 md:py-20">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-muted-foreground"
          >
            <Link to="/" className="hover:text-primary">
              Home
            </Link>{" "}
            /{" "}
            <Link to="/programs" className="hover:text-primary">
              Programmes
            </Link>{" "}
            / <span className="text-foreground">{p.name}</span>
          </nav>
          <Reveal>
            <span className="chip-primary mt-6 inline-block text-xs">
              {p.category}
            </span>
            <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight md:text-5xl">
              {p.name}
            </h1>
            <p className="mt-5 max-w-2xl text-muted-foreground md:text-lg">
              {p.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="chip text-xs">{p.level}</span>
              <span className="chip text-xs">
                Physical &amp; virtual training
              </span>
              <span className="chip text-xs">Certificate of completion</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink(enrolMessage(p.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-primary"
              >
                Enrol Now
              </a>
              <a
                href={whatsappLink(instructorMessage(p.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-outline"
              >
                Speak to an instructor
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container-page">
        <Section title="Programme overview" eyebrow="01">
          <div className="grid gap-4">
            {p.overview.map((t) => (
              <p key={t} className="max-w-3xl text-muted-foreground">
                {t}
              </p>
            ))}
          </div>
        </Section>

        <Section title="Why this programme matters" eyebrow="02">
          <p className="max-w-3xl text-muted-foreground">{p.why}</p>
        </Section>

        <Section title="Who this programme is for" eyebrow="03">
          <ul className="flex flex-wrap gap-2">
            {p.audience.map((a) => (
              <li key={a} className="chip text-xs">
                {a}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="What you will learn" eyebrow="04">
          <div className="grid gap-4 md:grid-cols-2">
            {p.modules.map((m, i) => (
              <div key={m.title} className="panel p-6">
                <p className="text-xs text-primary">
                  Module {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-base font-semibold">
                  {m.title}
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {m.topics.map((t) => (
                    <li key={t}>· {t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Tools and technologies" eyebrow="05">
          <ul className="flex flex-wrap gap-2">
            {p.tools.map((t) => (
              <li key={t} className="chip text-xs">
                {t}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Practical projects" eyebrow="06">
          <p className="max-w-3xl text-muted-foreground">{p.projectsIntro}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {p.projects.map((proj) => (
              <li key={proj} className="panel p-4 text-sm">
                {proj}
              </li>
            ))}
          </ul>
          {p.capstone && (
            <div className="panel mt-5 p-6">
              <h3 className="font-display text-base font-semibold text-primary">
                Capstone project
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.capstone}</p>
            </div>
          )}
        </Section>

        <Section title="Learning outcomes" eyebrow="07">
          <ul className="grid max-w-3xl gap-3">
            {p.outcomes.map((o) => (
              <li key={o} className="flex gap-3 text-muted-foreground">
                <span aria-hidden className="text-primary">
                  &#10003;
                </span>
                {o}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Career opportunities" eyebrow="08">
          <ul className="grid gap-3 md:grid-cols-2">
            {p.careers.map((c) => (
              <li key={c} className="panel p-5 text-sm text-muted-foreground">
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-3xl text-xs text-muted-foreground">
            The Tech Hub builds practical, demonstrable skills. We do not
            guarantee employment, income or clients.
          </p>
        </Section>

        <Section title="Skills you will gain" eyebrow="09">
          <ul className="flex flex-wrap gap-2">
            {p.keySkills.map((s) => (
              <li key={s} className="chip-primary text-xs">
                {s}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Requirements" eyebrow="10">
          <dl className="grid gap-4 md:grid-cols-2">
            {[
              ["Prior knowledge", p.requirements.knowledge],
              ["Level", p.requirements.level],
              ["Laptop", p.requirements.laptop],
              ["Internet", p.requirements.internet],
              ["Software", p.requirements.software],
              ["Beginners", p.requirements.beginners],
            ].map(([label, value]) => (
              <div key={label} className="panel p-5">
                <dt className="text-xs tracking-wide text-primary uppercase">
                  {label}
                </dt>
                <dd className="mt-2 text-sm text-muted-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Frequently asked questions" eyebrow="11">
          <div className="grid max-w-3xl gap-3">
            {p.faqs.map((f) => (
              <details key={f.q} className="panel p-5">
                <summary className="cursor-pointer font-display text-sm font-semibold">
                  {f.q}
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
          <Link to="/faq" className="btn-base btn-outline mt-6">
            More questions
          </Link>
        </Section>

        <Section title="Related programmes" eyebrow="12">
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to="/programs/$slug"
                params={{ slug: r.slug }}
                className="panel panel-hover flex h-full flex-col p-6"
              >
                <h3 className="font-display text-base font-semibold">
                  {r.name}
                </h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">
                  {r.summary}
                </p>
              </Link>
            ))}
          </div>
          <div className="panel hero-glow mt-10 p-8 text-center md:p-12">
            <h3 className="font-display text-2xl font-bold">
              Ready to start {p.name}?
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
              Send us a message and we'll confirm the schedule, format and fees.
            </p>
            <a
              href={whatsappLink(enrolMessage(p.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-primary mt-6"
            >
              Enrol Now
            </a>
          </div>
        </Section>
      </div>
    </>
  );
}
