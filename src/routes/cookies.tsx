import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/cookies")({
  head: () => {
    const { meta, links } = pageMeta({
      title: "Cookie Policy — SickDevs NG Tech Hub",
      description:
        "How cookies and similar technologies are used on the SickDevs NG Tech Hub website, and how to control them.",
      path: "/cookies",
    });
    return { meta, links };
  },
  component: Cookies,
});

function Cookies() {
  return (
    <LegalPage eyebrow="Legal" title="Cookie Policy">
      <Reveal>
        <h2>What cookies are</h2>
        <p>
          Cookies are small files a website can store in your browser. They are
          commonly used to keep a site working correctly and to understand how
          visitors use it.
        </p>
        <h2>How we use them</h2>
        <ul>
          <li>
            Essential storage that keeps the site functioning as you move
            between pages.
          </li>
          <li>
            Aggregated analytics that tell us which programmes and articles
            people read most.
          </li>
        </ul>
        <p>
          We do not use cookies to build advertising profiles, and we do not
          sell any data collected through this website.
        </p>
        <h2>Embedded content</h2>
        <p>
          Some pages include content from other services — for example the
          Google Maps location on our contact page. Those services may set their
          own cookies, governed by their own policies.
        </p>
        <h2>Controlling cookies</h2>
        <p>
          Every major browser lets you block or delete cookies in its settings.
          Blocking them may affect how parts of this site behave.
        </p>
        <h2>Questions</h2>
        <p>
          Email <a href={`mailto:${site.email}`}>{site.email}</a> if you would
          like more detail.
        </p>
      </Reveal>
    </LegalPage>
  );
}
