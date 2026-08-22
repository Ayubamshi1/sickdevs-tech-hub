import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import {
  categories,
  programs,
  allLevels,
  learningFormats,
  certificationNote,
} from "@/data/programs";
import { Reveal } from "@/components/Reveal";
import { pageMeta, jsonLd, breadcrumbSchema } from "@/lib/seo";

type Search = {
  category?: string | undefined;
  level?: string | undefined;
  q?: string | undefined;
};

export const Route = createFileRoute("/programs/")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    category:
      typeof search["category"] === "string" ? search["category"] : undefined,
    level: typeof search["level"] === "string" ? search["level"] : undefined,
    q: typeof search["q"] === "string" ? search["q"] : undefined,
  }),
  head: () => {
    const { meta, links } = pageMeta({
      title: "Programmes — SickDevs NG Tech Hub",
      description:
        "Browse all 20 practical training programmes across AI & automation, software development, data & business intelligence, digital marketing, design, cybersecurity, cloud & DevOps and business & career.",
      path: "/programs",
      keywords: [
        "tech programmes Nigeria",
        "AI course",
        "data analytics training",
        "web development course",
      ],
    });
    return {
      meta,
      links,
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Programmes", path: "/programs" },
          ]),
        ),
        jsonLd({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "SickDevs NG Tech Hub Programmes",
          itemListElement: programs.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.name,
            url: `/programs/${p.slug}`,
          })),
        }),
      ],
    };
  },
  component: ProgramsIndex,
});

function ProgramsIndex() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const filtered = useMemo(() => {
    const q = search.q?.trim().toLowerCase();
    return programs.filter((p) => {
      if (search.category && p.category !== search.category) return false;
      if (
        search.level &&
        !p.level.toLowerCase().includes(search.level.toLowerCase())
      )
        return false;
      if (q) {
        const haystack = [
          p.name,
          p.summary,
          p.category,
          ...p.keySkills,
          ...p.tools,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [search.category, search.level, search.q]);

  const setSearch = (next: Search) =>
    navigate({ search: (prev) => ({ ...prev, ...next }), replace: true });

  return (
    <>
      <section className="hero-glow border-b border-border">
        <div className="container-page py-16 md:py-20">
          <Reveal>
            <p className="eyebrow">Programmes</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">
              {programs.length} practical programmes
            </h1>
            <p className="mt-5 max-w-2xl text-muted-foreground">
              Every programme is hands-on, project-based and built around modern
              tools. Filter by skill area, level or keyword to find the right
              fit.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          {/* Filters */}
          <div className="panel p-6">
            <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr_auto]">
              <div>
                <label
                  htmlFor="q"
                  className="text-xs font-medium tracking-wide uppercase"
                >
                  Search
                </label>
                <input
                  id="q"
                  type="search"
                  value={search.q ?? ""}
                  onChange={(e) =>
                    setSearch({ q: e.target.value || undefined })
                  }
                  placeholder="Search programmes, skills or tools"
                  className="field mt-2"
                />
              </div>
              <div>
                <label
                  htmlFor="level"
                  className="text-xs font-medium tracking-wide uppercase"
                >
                  Level
                </label>
                <select
                  id="level"
                  value={search.level ?? ""}
                  onChange={(e) =>
                    setSearch({ level: e.target.value || undefined })
                  }
                  className="field mt-2"
                >
                  <option value="">All levels</option>
                  {allLevels.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => navigate({ search: {}, replace: true })}
                  className="btn-base btn-outline w-full lg:w-auto"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSearch({ category: undefined })}
                className={search.category ? "chip" : "chip-primary"}
              >
                All areas
              </button>
              {categories.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setSearch({ category: c.name })}
                  className={
                    search.category === c.name ? "chip-primary" : "chip"
                  }
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-sm text-muted-foreground" role="status">
            Showing {filtered.length} of {programs.length} programmes
          </p>

          {filtered.length === 0 ? (
            <div className="panel mt-6 p-10 text-center">
              <p className="font-display text-lg font-semibold">
                No programmes match those filters
              </p>
              <button
                type="button"
                onClick={() => navigate({ search: {}, replace: true })}
                className="btn-base btn-primary mt-5"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p, i) => (
                <Reveal key={p.slug} delay={Math.min(i, 8) * 45}>
                  <Link
                    to="/programs/$slug"
                    params={{ slug: p.slug }}
                    className="panel panel-hover flex h-full flex-col p-6"
                  >
                    <span className="chip-primary self-start text-xs">
                      {p.category}
                    </span>
                    <h2 className="mt-4 font-display text-lg font-semibold">
                      {p.name}
                    </h2>
                    <p className="mt-2.5 flex-1 text-sm text-muted-foreground">
                      {p.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {p.keySkills.slice(0, 3).map((s) => (
                        <span key={s} className="chip text-[0.7rem]">
                          {s}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 text-xs text-muted-foreground">
                      {p.level}
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-y bg-surface/30">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              Learning formats
            </h2>
            <ul className="mt-6 grid gap-4">
              {learningFormats.map((f) => (
                <li key={f.title} className="panel p-5">
                  <h3 className="font-display text-base font-semibold text-primary">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {f.description}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              Certification
            </h2>
            <div className="panel mt-6 p-6">
              <p className="text-sm text-muted-foreground">
                {certificationNote}
              </p>
              <Link to="/enrol" className="btn-base btn-primary mt-6">
                Enrol now
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
