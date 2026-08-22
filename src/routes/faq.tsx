import { createFileRoute, Link } from "@tanstack/react-router";
import { generalFaqs } from "@/data/content";
import { Reveal } from "@/components/Reveal";
import { pageMeta, jsonLd, faqSchema } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () => {
    const { meta, links } = pageMeta({
      title: "FAQ — SickDevs NG Tech Hub",
      description:
        "Answers about programmes, requirements, schedules, fees, certificates, group training and enrolment at SickDevs NG Tech Hub.",
      path: "/faq",
    });
    return { meta, links, scripts: [jsonLd(faqSchema(generalFaqs))] };
  },
  component: Faq,
});

function Faq() {
  return (
    <>
      <section className="hero-glow border-b border-border">
        <div className="container-page py-16 md:py-20">
          <Reveal>
            <p className="eyebrow">FAQ</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">
              Frequently asked questions
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid max-w-3xl gap-3">
          {generalFaqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i, 8) * 40}>
              <details className="panel p-6">
                <summary className="cursor-pointer font-display text-base font-semibold">
                  {f.q}
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              </details>
            </Reveal>
          ))}
          <Reveal>
            <div className="mt-8 flex flex-wrap gap-3">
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
