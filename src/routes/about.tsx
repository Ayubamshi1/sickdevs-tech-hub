import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/config/site";
import { aboutSections, whyTechHub, whyLearnWithUs } from "@/data/content";
import { categories } from "@/data/programs";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => {
    const { meta, links } = pageMeta({
      title: "About — SickDevs NG Tech Hub",
      description:
        "SickDevs NG Tech Hub is the technology education and skills-development arm of SickDevs NG, delivering practical, project-based training across AI, software, data, design, marketing, security and cloud.",
      path: "/about",
    });
    return { meta, links };
  },
  component: About,
});

function About() {
  return (
    <>
      <section className="hero-glow border-b border-border">
        <div className="container-page py-16 md:py-20">
          <Reveal>
            <p className="eyebrow">About</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight md:text-5xl">
              The technology education arm of {site.parentBrand}
            </h1>
            <p className="mt-5 max-w-2xl text-muted-foreground md:text-lg">
              {site.description}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="panel h-full p-8">
              <h2 className="font-display text-xl font-bold text-primary">
                Our mission
              </h2>
              <p className="mt-3 text-muted-foreground">
                {aboutSections.mission}
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="panel h-full p-8">
              <h2 className="font-display text-xl font-bold text-primary">
                Our vision
              </h2>
              <p className="mt-3 text-muted-foreground">
                {aboutSections.vision}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-surface/30">
        <div className="container-page">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              How we teach
            </h2>
          </Reveal>
          <ul className="mt-8 grid gap-4">
            {aboutSections.philosophy.map((line, i) => (
              <Reveal as="li" key={line} delay={i * 60}>
                <p className="panel p-6 text-muted-foreground">{line}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Why the Tech Hub
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {whyTechHub.map((w, i) => (
              <Reveal key={w.title} delay={i * 70}>
                <div className="panel h-full p-6">
                  <h3 className="font-display text-base font-semibold text-primary">
                    {w.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground">
                    {w.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyLearnWithUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 40}>
                <div className="panel h-full p-5">
                  <h3 className="font-display text-sm font-semibold">
                    {w.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {w.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-surface/30">
        <div className="container-page">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              What we teach
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={i * 40}>
                <Link
                  to="/programs"
                  search={{ category: c.name }}
                  className="panel panel-hover block h-full p-5"
                >
                  <h3 className="font-display text-sm font-semibold">
                    {c.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {c.description}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/programs" className="btn-base btn-primary">
                Explore programmes
              </Link>
              <Link to="/contact" className="btn-base btn-outline">
                Contact us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
