/**
 * Events: workshops, bootcamps, seminars, tech talks, practical sessions,
 * special training and career sessions.
 *
 * Dates, times, venues and speakers have not been supplied yet, so the entries
 * below are clearly marked as scheduling placeholders. Set `date`, `time`,
 * `location` and `speaker` when the details are confirmed.
 */

export type EventType =
  | "Workshop"
  | "Bootcamp"
  | "Seminar"
  | "Tech Talk"
  | "Practical Session"
  | "Special Training"
  | "Career Session";

export type TechEvent = {
  slug: string;
  title: string;
  type: EventType;
  /** ISO date, or null when the date is still to be announced. */
  date: string | null;
  time: string | null;
  location: string | null;
  summary: string;
  description: string[];
  agenda: string[];
  speaker: string | null;
  audience: string[];
  relatedProgramme?: string;
};

export const events: TechEvent[] = [
  {
    slug: "practical-ai-productivity-workshop",
    title: "Practical AI Productivity Workshop",
    type: "Workshop",
    date: null,
    time: null,
    location: null,
    summary:
      "A hands-on session on using generative AI for research, writing, analysis and everyday productivity.",
    description: [
      "A practical workshop for anyone who has used AI tools casually and wants to work with them deliberately.",
      "Participants work through real tasks — research, writing, summarising and analysis — and leave with prompts and a workflow they can reuse.",
    ],
    agenda: [
      "How generative AI actually works",
      "Prompting that produces consistent results",
      "AI-assisted research and writing",
      "Building a personal AI workflow",
    ],
    speaker: null,
    audience: ["Students", "Professionals", "Entrepreneurs", "Beginners"],
    relatedProgramme: "generative-ai-ai-productivity",
  },
  {
    slug: "data-analytics-bootcamp",
    title: "Data Analytics Bootcamp",
    type: "Bootcamp",
    date: null,
    time: null,
    location: null,
    summary:
      "An intensive practical bootcamp covering data cleaning, analysis and dashboard building.",
    description: [
      "A condensed, project-driven introduction to working with data: cleaning a messy dataset, analysing it and presenting the findings.",
      "Participants build a small dashboard and a short analytical report during the session.",
    ],
    agenda: [
      "Cleaning and preparing a real dataset",
      "Analysis in Excel and SQL",
      "Visualising findings",
      "Presenting insight to decision-makers",
    ],
    speaker: null,
    audience: ["Students", "Graduates", "Professionals", "Business owners"],
    relatedProgramme: "data-analytics",
  },
  {
    slug: "tech-career-clinic",
    title: "Tech Career Clinic",
    type: "Career Session",
    date: null,
    time: null,
    location: null,
    summary:
      "A career session on choosing a technology path, building a portfolio and presenting your work.",
    description: [
      "A guided session for students, graduates, NYSC members and career changers who are unsure where to start in technology.",
      "The session covers choosing a direction based on your interests, building evidence of skill and presenting yourself professionally.",
    ],
    agenda: [
      "Choosing a realistic technology path",
      "What a strong portfolio contains",
      "Professional profiles and positioning",
      "Practical next steps",
    ],
    speaker: null,
    audience: ["Students", "Graduates", "NYSC members", "Career changers"],
    relatedProgramme: "freelancing-remote-work",
  },
  {
    slug: "cybersecurity-awareness-seminar",
    title: "Cybersecurity Awareness Seminar",
    type: "Seminar",
    date: null,
    time: null,
    location: null,
    summary:
      "A seminar on everyday digital security for individuals, students and small businesses.",
    description: [
      "Practical digital safety without the jargon: how common attacks work, what actually protects you and what to do after an incident.",
      "Suitable for organisations that want to raise security awareness across a team.",
    ],
    agenda: [
      "How common attacks really work",
      "Passwords, authentication and device safety",
      "Recognising phishing and social engineering",
      "What to do when something goes wrong",
    ],
    speaker: null,
    audience: ["Students", "Professionals", "Business owners", "Beginners"],
    relatedProgramme: "cybersecurity",
  },
];

export function getEvent(slug: string): TechEvent | undefined {
  return events.find((e) => e.slug === slug);
}

export const eventDateLabel = (event: TechEvent): string =>
  event.date
    ? new Date(event.date).toLocaleDateString("en-NG", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date to be announced";
