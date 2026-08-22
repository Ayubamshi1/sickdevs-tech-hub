import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { blogPosts, blogCategories } from "@/data/blog/posts";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";

type Search = { category?: string | undefined; q?: string | undefined };

export const Route = createFileRoute("/blog/")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    category:
      typeof search["category"] === "string" ? search["category"] : undefined,
    q: typeof search["q"] === "string" ? search["q"] : undefined,
  }),
  head: () => {
    const { meta, links } = pageMeta({
      title: "Blog — Technology & Digital Skills | SickDevs NG Tech Hub",
      description:
        "Practical articles on AI, data analytics, software development, cybersecurity, digital marketing, design and tech careers from SickDevs NG Tech Hub.",
      path: "/blog",
    });
    return { meta, links };
  },
  component: BlogIndex,
});

function BlogIndex() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const posts = useMemo(() => {
    const q = search.q?.trim().toLowerCase();
    return blogPosts.filter((p) => {
      if (search.category && p.category !== search.category) return false;
      if (
        q &&
        !`${p.title} ${p.description} ${p.keywords.join(" ")}`
          .toLowerCase()
          .includes(q)
      )
        return false;
      return true;
    });
  }, [search.category, search.q]);

  return (
    <>
      <section className="hero-glow border-b border-border">
        <div className="container-page py-16 md:py-20">
          <Reveal>
            <p className="eyebrow">Blog</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">
              Learn something practical
            </h1>
            <p className="mt-5 max-w-2xl text-muted-foreground">
              {blogPosts.length} articles on AI, data, software, security,
              marketing, design and careers.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <div className="panel p-6">
            <label
              htmlFor="blog-q"
              className="text-xs font-medium tracking-wide uppercase"
            >
              Search articles
            </label>
            <input
              id="blog-q"
              type="search"
              value={search.q ?? ""}
              onChange={(e) =>
                navigate({
                  search: (prev) => ({
                    ...prev,
                    q: e.target.value || undefined,
                  }),
                  replace: true,
                })
              }
              placeholder="Search by topic or keyword"
              className="field mt-2"
            />
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  navigate({
                    search: (p) => ({ ...p, category: undefined }),
                    replace: true,
                  })
                }
                className={search.category ? "chip" : "chip-primary"}
              >
                All topics
              </button>
              {blogCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() =>
                    navigate({
                      search: (p) => ({ ...p, category: c }),
                      replace: true,
                    })
                  }
                  className={search.category === c ? "chip-primary" : "chip"}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-sm text-muted-foreground" role="status">
            {posts.length} articles
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={Math.min(i, 8) * 40}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="panel panel-hover flex h-full flex-col p-6"
                >
                  <span className="chip self-start text-xs">
                    {post.category}
                  </span>
                  <h2 className="mt-4 font-display text-base font-semibold">
                    {post.title}
                  </h2>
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
        </div>
      </section>
    </>
  );
}
