import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => {
    const { meta, links } = pageMeta({
      title: "Terms of Service — SickDevs NG Tech Hub",
      description:
        "The terms that apply to enrolling in SickDevs NG Tech Hub programmes and using this website.",
      path: "/terms",
    });
    return { meta, links };
  },
  component: Terms,
});

function Terms() {
  return (
    <LegalPage eyebrow="Legal" title="Terms of Service">
      <Reveal>
        <h2>About these terms</h2>
        <p>
          These terms apply to your use of this website and to training
          delivered by {site.name}, the technology education arm of{" "}
          {site.parentBrand}.
        </p>
        <h2>Enrolment</h2>
        <p>
          Enrolment is confirmed once we have agreed your programme, schedule
          and fee over WhatsApp, phone or email. A place is held for you only
          after confirmation from our team.
        </p>
        <h2>Fees and payment</h2>
        <p>
          Fees are quoted per programme and confirmed before training begins.
          Unless stated otherwise, fees cover tuition and course materials only.
        </p>
        <h2>Attendance and conduct</h2>
        <p>
          Learners are expected to attend sessions punctually, complete project
          work, and treat instructors and fellow learners with respect. We may
          remove a learner from a programme for behaviour that disrupts the
          learning of others.
        </p>
        <h2>Schedule changes</h2>
        <p>
          We may adjust cohort dates, session times or delivery format where
          necessary. Affected learners are notified as early as possible and
          offered an alternative session.
        </p>
        <h2>Course content and materials</h2>
        <p>
          Curriculum, slides, project briefs and other materials remain the
          property of {site.parentBrand} and are provided for your personal
          learning. Please do not resell or redistribute them.
        </p>
        <h2>Outcomes</h2>
        <p>
          Our programmes are built to give you practical, job-relevant skills.
          We do not guarantee employment, contracts or any specific income
          outcome.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about these terms? Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> or message us on
          WhatsApp at {site.phoneDisplay}.
        </p>
      </Reveal>
    </LegalPage>
  );
}
