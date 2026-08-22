import { createFileRoute, Link } from "@tanstack/react-router";
import { site, generalWhatsapp } from "@/config/site";
import { categories, featuredPrograms, programs } from "@/data/programs";
import {
  audiences,
  whyLearnWithUs,
  howLearningWorks,
  practicalProjectExamples,
  testimonials,
} from "@/data/content";
import { blogPosts } from "@/data/blog/posts";
import { Reveal } from "@/components/Reveal";
import { pageMeta, jsonLd } from "@/lib/seo";
import hero from "../assets/hero-techhub.jpg";

export const Route = createFileRoute("/")({
  head: () => {
    const { meta, links } = pageMeta({
      title: "SickDevs NG Tech Hub — Practical Technology & AI Training",
      description:
        "Learn practical technology skills at SickDevs NG Tech Hub: AI, software development, data analytics, design, digital marketing, cybersecurity and cloud. Learn skills, build solutions, create opportunities.",
      path: "/",
      keywords: [
        "technology training Nigeria",
        "AI training",
        "tech hub",
        "data analytics course",
        "software development training",
        "digital skills Nigeria",
      ],
    });
    return { meta, links, scripts: [] };
  },
  component: Home,
});

function Home() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="hero-glow grid-backdrop relative overflow-hidden">
        <div className="container-page relative grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <p className="eyebrow">
                {site.parentBrand} · Technology Education
              </p>
              <h1 className="mt-5 font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Learn Skills.{" "}
                <span className="text-gradient-brand">Build Solutions.</span>{" "}
                Create Opportunities.
              </h1>
              <p className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
                {site.name} is the technology education and skills-development
                arm of {site.parentBrand} — practical training designed to help
                students, professionals, entrepreneurs and aspiring digital
                professionals build skills they can actually use.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/programs" className="btn-base btn-primary">
                  Explore programmes
                </Link>
                <Link to="/enrol" className="btn-base btn-outline">
                  Enrol now
                </Link>
                <a
                  href={generalWhatsapp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base btn-accent"
                >
                  Chat on WhatsApp
                </a>
              </div>
              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-7">
                <div>
                  <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                    Programmes
                  </dt>
                  <dd className="font-display text-2xl font-bold">
                    {programs.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                    Skill areas
                  </dt>
                  <dd className="font-display text-2xl font-bold">
                    {categories.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                    Learning
                  </dt>
                  <dd className="font-display text-2xl font-bold">Hands-on</dd>
                </div>
              </dl>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="panel overflow-hidden p-0">
              <img
                src={hero}
                alt="Learners working through a practical technology session at the Tech Hub"
                width={1280}
                height={960}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Categories */}
      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">Skill areas</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
              Eight areas. Twenty programmes.
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Every programme is built around practical work, real projects and
              modern tooling.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={i * 60}>
                <Link
                  to="/programs"
                  search={{ category: c.name }}
                  className="panel panel-hover block h-full p-6"
                >
                  <h3 className="font-display text-lg font-semibold">
                    {c.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground">
                    {c.description}
                  </p>
                  <p className="mt-4 text-xs font-medium tracking-wide text-primary uppercase">
                    {programs.filter((p) => p.category === c.name).length}{" "}
                    programmes
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured programmes */}
      <section className="section-y bg-surface/30">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">Featured</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
              Popular programmes
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredPrograms.slice(0, 6).map((p, i) => (
              <Reveal key={p.slug} delay={i * 60}>
                <Link
                  to="/programs/$slug"
                  params={{ slug: p.slug }}
                  className="panel panel-hover flex h-full flex-col p-6"
                >
                  <span className="chip-primary self-start text-xs">
                    {p.category}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold">
                    {p.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm text-muted-foreground">
                    {p.summary}
                  </p>
                  <p className="mt-5 text-xs text-muted-foreground">
                    {p.level}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-10">
              <Link to="/programs" className="btn-base btn-outline">
                View all {programs.length} programmes
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why learn with us */}
      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">Why learn with us</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
              Training built around doing the work
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyLearnWithUs.map((item, i) => (
              <Reveal key={item.title} delay={i * 50}>
                <div className="panel h-full p-6">
                  <h3 className="font-display text-base font-semibold text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How learning works */}
      <section className="section-y bg-surface/30">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">How learning works</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
              Learn, practise, build, apply
            </h2>
          </Reveal>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howLearningWorks.map((step, i) => (
              <Reveal as="li" key={step.step} delay={i * 70}>
                <div className="panel h-full p-6">
                  <span className="font-display text-3xl font-bold text-primary/40">
                    {step.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Who it's for */}
      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="eyebrow">Who it's for</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
              Built for anyone ready to build
            </h2>
            <p className="mt-4 text-muted-foreground">
              Programmes are designed for a wide range of learners — from
              complete beginners to professionals adding modern technology
              skills to existing work.
            </p>
            <Link to="/enrol" className="btn-base btn-primary mt-7">
              Start enrolling
            </Link>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={i * 40}>
                <div className="panel h-full p-5">
                  <h3 className="font-display text-sm font-semibold">
                    {a.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {a.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section-y bg-surface/30">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">Practical projects</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
              You finish with work you built
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {practicalProjectExamples.map((p, i) => (
              <Reveal key={p.title} delay={i * 45}>
                <div className="panel h-full p-5">
                  <p className="text-xs tracking-wide text-primary uppercase">
                    {p.area}
                  </p>
                  <h3 className="mt-2 font-display text-base font-semibold">
                    {p.title}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (clearly placeholder) */}
      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">Learner feedback</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
              Feedback coming soon
            </h2>
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
              We publish learner feedback only once it has been collected and
              verified. The cards below are placeholders.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 60}>
                <figure className="panel h-full p-6">
                  <blockquote className="text-sm text-muted-foreground">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-semibold">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">
                      {t.role}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Blog teaser */}
      <section className="section-y bg-surface/30">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">From the blog</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
              Learn something today
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {latestPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 60}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="panel panel-hover flex h-full flex-col p-6"
                >
                  <span className="chip self-start text-xs">
                    {post.category}
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm text-muted-foreground">
                    {post.description}
                  </p>
                  <p className="mt-5 text-xs text-muted-foreground">
                    {post.readingTime} min read
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-10">
              <Link to="/blog" className="btn-base btn-outline">
                Read the blog
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <div className="panel hero-glow p-10 text-center md:p-16">
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                Ready to build a real skill?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Choose a programme and message us on WhatsApp. We'll confirm the
                schedule, format and next steps with you.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/programs" className="btn-base btn-primary">
                  Explore programmes
                </Link>
                <Link to="/contact" className="btn-base btn-outline">
                  Contact the Tech Hub
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
