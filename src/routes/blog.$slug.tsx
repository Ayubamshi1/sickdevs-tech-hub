import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getPostMeta, relatedPosts } from "@/data/blog/posts";
import { blogBodies } from "@/data/blog/bodies";
import { Reveal } from "@/components/Reveal";
import { pageMeta, jsonLd, articleSchema, breadcrumbSchema } from "@/lib/seo";
import blogHero from "@/assets/blog-hero.jpg";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPostMeta(params.slug);
    if (!post) throw notFound();
    return {
      post,
      body: blogBodies[params.slug] ?? [],
      related: relatedPosts(params.slug),
    };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Article unavailable" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const p = loaderData.post;
    const path = `/blog/${params.slug}`;
    const { meta, links } = pageMeta({
      title: p.seoTitle,
      description: p.description,
      path,
      type: "article",
      keywords: p.keywords,
    });
    return {
      meta,
      links,
      scripts: [
        jsonLd(
          articleSchema({
            headline: p.title,
            description: p.description,
            path,
            datePublished: p.date,
            author: p.author,
          }),
        ),
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: p.title, path },
          ]),
        ),
      ],
    };
  },
  component: BlogPost,
});

function BlogPost() {
  const { post, body, related } = Route.useLoaderData();

  return (
    <>
      <section className="hero-glow border-b border-border">
        <div className="container-page py-14 md:py-18">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-muted-foreground"
          >
            <Link to="/" className="hover:text-primary">
              Home
            </Link>{" "}
            /{" "}
            <Link to="/blog" className="hover:text-primary">
              Blog
            </Link>
          </nav>
          <Reveal>
            <span className="chip-primary mt-6 inline-block text-xs">
              {post.category}
            </span>
            <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight md:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-xs text-muted-foreground">
              {post.author} · {post.readingTime} min read
            </p>
            <img
              src={blogHero}
              alt=""
              width={1600}
              height={640}
              className="mt-8 h-40 w-full rounded-xl border border-border object-cover md:h-56"
            />
          </Reveal>
        </div>
      </section>

      <article className="container-page prose-article py-14">
        <p className="lead">{post.description}</p>
        {body.map((block, i) =>
          block.t === "h2" ? (
            <h2 key={i}>{block.x}</h2>
          ) : block.t === "p" ? (
            <p key={i}>{block.x}</p>
          ) : block.t === "ul" ? (
            <ul key={i}>
              {block.x.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <ol key={i}>
              {block.x.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          ),
        )}
      </article>

      <section className="container-page pb-20">
        <div className="panel hero-glow p-8 text-center md:p-12">
          <h2 className="font-display text-2xl font-bold">
            Want to learn this properly?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
            Our programmes turn topics like this into practical, hands-on
            skills.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/programs" className="btn-base btn-primary">
              Explore programmes
            </Link>
            <Link to="/enrol" className="btn-base btn-outline">
              Enrol now
            </Link>
          </div>
        </div>

        {related.length > 0 && (
          <>
            <h2 className="mt-16 font-display text-2xl font-bold tracking-tight">
              Related articles
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to="/blog/$slug"
                  params={{ slug: r.slug }}
                  className="panel panel-hover flex h-full flex-col p-6"
                >
                  <h3 className="font-display text-base font-semibold">
                    {r.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    {r.description}
                  </p>
                </Link>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
