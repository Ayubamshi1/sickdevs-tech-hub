import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/disclaimer")({
  head: () => {
    const { meta, links } = pageMeta({
      title: "Disclaimer — SickDevs NG Tech Hub",
      description:
        "Important notes about the training, blog content and outcomes described on the SickDevs NG Tech Hub website.",
      path: "/disclaimer",
    });
    return { meta, links };
  },
  component: Disclaimer,
});

function Disclaimer() {
  return (
    <LegalPage eyebrow="Legal" title="Disclaimer">
      <Reveal>
        <h2>Educational purpose</h2>
        <p>
          All programmes, articles and resources published by {site.name} are
          provided for education and general information. They are not
          professional, legal, financial or security advice for your specific
          situation.
        </p>
        <h2>No guaranteed outcomes</h2>
        <p>
          Our training is designed around practical, job-relevant skills, but
          results depend on your effort, practice and market conditions. We do
          not guarantee employment, clients, certification results or any level
          of income.
        </p>
        <h2>Third-party tools and links</h2>
        <p>
          We reference third-party tools, platforms and websites in our
          curriculum and blog. We do not control them and are not responsible
          for their content, pricing, availability or terms.
        </p>
        <h2>Accuracy of content</h2>
        <p>
          Technology changes quickly. We work to keep programme details and
          articles current, but some information may become outdated. Confirm
          programme schedules and fees with us directly before enrolling.
        </p>
        <h2>Contact</h2>
        <p>
          For clarification, email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </Reveal>
    </LegalPage>
  );
}
