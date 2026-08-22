import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => {
    const { meta, links } = pageMeta({
      title: "Privacy Policy — SickDevs NG Tech Hub",
      description:
        "How SickDevs NG Tech Hub collects, uses and protects the personal information of learners and website visitors.",
      path: "/privacy",
    });
    return { meta, links };
  },
  component: Privacy,
});

function Privacy() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy">
      <Reveal>
        <h2>Information we collect</h2>
        <p>
          When you contact SickDevs NG Tech Hub by WhatsApp, phone or email, we
          receive the details you choose to share — typically your name, phone
          number, email address and the programme you are interested in. We do
          not run enrolment forms that store data on this website.
        </p>
        <h2>How we use your information</h2>
        <ul>
          <li>
            To respond to your enquiry and confirm programme schedules, formats
            and fees.
          </li>
          <li>
            To register you for a programme, workshop or event you asked to
            join.
          </li>
          <li>
            To send you updates about programmes you have expressed interest in.
          </li>
        </ul>
        <h2>Sharing</h2>
        <p>
          We do not sell your personal information. Details are shared only with
          instructors and staff who need them to deliver the training you signed
          up for, or where we are required to by law.
        </p>
        <h2>Messaging platforms</h2>
        <p>
          Conversations you start with us on WhatsApp are also subject to
          WhatsApp's own privacy terms. Only share information you are
          comfortable sending over that platform.
        </p>
        <h2>Your choices</h2>
        <p>
          You can ask us at any time to see, correct or delete the information
          we hold about you, or to stop sending you programme updates. Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <h2>Changes</h2>
        <p>
          We may update this policy as the Tech Hub grows. The current version
          always appears on this page.
        </p>
      </Reveal>
    </LegalPage>
  );
}
