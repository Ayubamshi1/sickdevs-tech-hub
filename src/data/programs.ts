/**
 * Programme portfolio for SickDevs NG Tech Hub.
 * Source of truth: the official SickDevs NG Tech Hub Programme Portfolio document.
 * Programme names, categories, curricula, tools and projects are taken from that
 * document. Fields the document does not specify are left configurable.
 */

export type Audience =
  | "Students"
  | "Graduates"
  | "NYSC members"
  | "SIWES/IT students"
  | "Professionals"
  | "Entrepreneurs"
  | "Business owners"
  | "Freelancers"
  | "Career changers"
  | "Beginners";

export type Module = { title: string; topics: string[] };

export type Requirements = {
  knowledge: string;
  level: string;
  laptop: string;
  internet: string;
  software: string;
  beginners: string;
};

export type Faq = { q: string; a: string };

export type Program = {
  slug: string;
  name: string;
  category: string;
  secondaryCategory?: string;
  level: string;
  summary: string;
  overview: string[];
  why: string;
  audience: Audience[];
  modules: Module[];
  tools: string[];
  projectsIntro: string;
  projects: string[];
  capstone?: string;
  outcomes: string[];
  careers: string[];
  keySkills: string[];
  skillAreas: string[];
  requirements: Requirements;
  faqs: Faq[];
  featured?: boolean;
};

export const PLACEHOLDER_TEXT = "Information coming soon";

const baseRequirements: Requirements = {
  knowledge:
    "No prior professional experience required — the programme starts from fundamentals.",
  level: "Suitable for beginners upwards; pace is adjusted to the learner.",
  laptop: "A personal laptop is recommended for practical sessions.",
  internet:
    "A reliable internet connection is recommended for research and online tools.",
  software: "All required software is introduced during training.",
  beginners: "Beginners are welcome.",
};

const req = (over: Partial<Requirements> = {}): Requirements => ({
  ...baseRequirements,
  ...over,
});

export const categories = [
  {
    name: "AI & Automation",
    slug: "ai-automation",
    description:
      "Practical artificial intelligence: using AI tools well, engineering prompts, building agents and applying AI inside real businesses.",
  },
  {
    name: "Software Development",
    slug: "software-development",
    description:
      "Build and deploy real software — from full-stack web applications and mobile apps to fast no-code and low-code products.",
  },
  {
    name: "Data & Business Intelligence",
    slug: "data-business-intelligence",
    description:
      "Turn raw data into decisions with analytics, business intelligence and professional dashboards.",
  },
  {
    name: "Digital Marketing",
    slug: "digital-marketing",
    description:
      "Attract, engage, convert and retain customers across digital channels, including e-commerce.",
  },
  {
    name: "Design & Creative",
    slug: "design-creative",
    description:
      "Design products, brands and content people actually want to use — with modern and AI-assisted creative workflows.",
  },
  {
    name: "Cybersecurity & IT",
    slug: "cybersecurity-it",
    description:
      "Understand threats, defend systems and practise security responsibly in controlled environments.",
  },
  {
    name: "Cloud & DevOps",
    slug: "cloud-devops",
    description:
      "Run modern applications and infrastructure in the cloud, and ship them reliably with DevOps practice.",
  },
  {
    name: "Business & Career",
    slug: "business-career",
    description:
      "Turn digital skills into digital businesses, freelance services and professional opportunities.",
  },
] as const;

export const programs: Program[] = [
  {
    slug: "generative-ai-ai-productivity",
    name: "Generative AI & AI Productivity",
    category: "AI & Automation",
    level: "Beginner → Intermediate",
    featured: true,
    summary:
      "Use generative AI to research, write, analyse, create and automate everyday academic, professional and business work.",
    overview: [
      "A practical programme designed to teach learners how to use Generative AI to research, write, analyze information, create content, automate repetitive tasks and improve everyday productivity.",
      "The focus is not simply on learning how to \u201cuse AI\u201d, but on understanding how to integrate AI into real academic, professional, business and creative workflows.",
    ],
    why: "Most people have tried an AI tool. Far fewer have built a repeatable way of working with AI. This programme closes that gap by turning scattered AI experiments into dependable workflows you use every day.",
    audience: [
      "Students",
      "Graduates",
      "NYSC members",
      "SIWES/IT students",
      "Professionals",
      "Entrepreneurs",
      "Business owners",
      "Career changers",
      "Beginners",
    ],
    modules: [
      {
        title: "AI Foundations",
        topics: [
          "Generative AI fundamentals",
          "AI tools and models",
          "Effective AI interaction",
          "Prompting fundamentals",
        ],
      },
      {
        title: "AI for Knowledge Work",
        topics: [
          "AI-assisted research",
          "AI writing and editing",
          "AI for presentations",
        ],
      },
      {
        title: "AI for Creative & Analytical Work",
        topics: ["AI for images and creative work", "AI for data and analysis"],
      },
      {
        title: "AI at Work",
        topics: [
          "AI for business",
          "AI-assisted productivity",
          "Building personal AI workflows",
        ],
      },
      { title: "Responsible AI", topics: ["AI ethics and responsible use"] },
    ],
    tools: [
      "AI chat assistants",
      "AI research tools",
      "AI writing tools",
      "AI presentation tools",
      "AI image tools",
      "AI data tools",
    ],
    projectsIntro: "Students will create practical AI-powered workflows for:",
    projects: [
      "Research",
      "Content creation",
      "Business operations",
      "Marketing",
      "Education",
      "Productivity",
    ],
    outcomes: [
      "Apply generative AI tools to research, writing and analysis tasks",
      "Design prompts that produce consistent, usable results",
      "Create AI-assisted content, presentations and visuals",
      "Build a personal AI workflow for recurring work",
      "Evaluate AI output critically and apply AI responsibly",
    ],
    careers: [
      "Graduates can apply AI skills in virtually any digital profession",
      "Provide AI productivity and implementation services to individuals and businesses",
    ],
    keySkills: [
      "Generative AI",
      "Prompting",
      "AI research",
      "AI writing",
      "AI productivity",
      "AI ethics",
    ],
    skillAreas: ["Artificial Intelligence", "Productivity", "Content"],
    requirements: req({
      knowledge: "Basic computer and internet use. No AI experience required.",
      software:
        "Free and freemium AI tools are used throughout; paid tools are optional.",
    }),
    faqs: [
      {
        q: "Do I need a technical background to take this programme?",
        a: "No. The programme is built around everyday academic, professional and business tasks rather than programming.",
      },
      {
        q: "Which AI tools will I use?",
        a: "You will work with mainstream AI chat, research, writing, presentation, image and data tools. Tool selection is kept current as the technology changes.",
      },
      {
        q: "Will this teach me to build AI models?",
        a: "No. This programme is about applying generative AI effectively. Building agents and automation is covered in AI Agents & Automation.",
      },
    ],
  },
  {
    slug: "prompt-engineering",
    name: "Prompt Engineering",
    category: "AI & Automation",
    level: "Beginner → Advanced",
    featured: true,
    summary:
      "Communicate reliably with AI systems and design prompts that hold up under real professional use.",
    overview: [
      "A practical programme focused on teaching learners how to communicate effectively with AI systems and design reliable prompts for professional tasks.",
    ],
    why: "AI output quality is largely an input problem. Prompt engineering makes results repeatable instead of lucky — which is what professional and business use requires.",
    audience: [
      "Students",
      "Graduates",
      "Professionals",
      "Entrepreneurs",
      "Freelancers",
      "Career changers",
      "Beginners",
    ],
    modules: [
      {
        title: "Prompt Foundations",
        topics: [
          "Prompt engineering fundamentals",
          "Prompt structure",
          "Context engineering",
        ],
      },
      {
        title: "Prompt Techniques",
        topics: [
          "Role prompting",
          "Instruction design",
          "Few-shot prompting",
          "Chain-of-thought concepts",
          "Structured outputs",
        ],
      },
      {
        title: "Reliability & Optimisation",
        topics: ["Prompt testing", "Prompt optimization"],
      },
      {
        title: "Applied Prompting",
        topics: [
          "AI workflow design",
          "Prompt libraries",
          "AI-assisted research",
        ],
      },
    ],
    tools: [
      "AI chat assistants",
      "AI research tools",
      "Structured output formats",
      "Prompt libraries",
    ],
    projectsIntro: "Students develop prompts for:",
    projects: [
      "Marketing",
      "Research",
      "Programming",
      "Business analysis",
      "Content creation",
      "Customer service",
      "Education",
      "Data analysis",
    ],
    capstone:
      "Students finish with a reusable personal Prompt Library and practical AI workflows.",
    outcomes: [
      "Design structured prompts for defined professional tasks",
      "Apply role, few-shot and instruction-based prompting techniques",
      "Produce structured, machine-usable AI outputs",
      "Test and optimise prompts for consistency",
      "Build and maintain a reusable prompt library",
    ],
    careers: [
      "Prompt design work across marketing, research, support and operations",
      "AI workflow support for teams and small businesses",
      "Freelance AI assistance services",
    ],
    keySkills: [
      "Prompt design",
      "Context engineering",
      "Structured outputs",
      "Prompt testing",
      "AI workflows",
    ],
    skillAreas: ["Artificial Intelligence", "Productivity"],
    requirements: req({
      knowledge: "Comfort using a computer and typing. No coding required.",
    }),
    faqs: [
      {
        q: "Is prompt engineering still relevant as AI models improve?",
        a: "The techniques shift, but the underlying skill — describing intent, context and constraints precisely — remains central to getting reliable results.",
      },
      {
        q: "Do I need to know how to code?",
        a: "No. Programming prompts are covered as one applied area, but coding is not a requirement.",
      },
      {
        q: "What do I leave with?",
        a: "A personal prompt library and working AI workflows you can reuse in your own work.",
      },
    ],
  },
  {
    slug: "ai-agents-automation",
    name: "AI Agents & Automation",
    category: "AI & Automation",
    level: "Intermediate → Advanced",
    featured: true,
    summary:
      "Build AI systems that perform multi-step tasks, call tools and automate real business workflows.",
    overview: [
      "This programme introduces learners to the next stage of AI: systems that can perform multi-step tasks, interact with tools and automate workflows.",
    ],
    why: "Single AI answers help individuals. Agents and automation help organisations — by removing repetitive multi-step work from people entirely.",
    audience: [
      "Graduates",
      "Professionals",
      "Entrepreneurs",
      "Business owners",
      "Freelancers",
      "Career changers",
    ],
    modules: [
      {
        title: "Agent Foundations",
        topics: ["AI agents", "Agent architecture", "LLM workflows"],
      },
      {
        title: "Tools & Integration",
        topics: ["Tool calling", "APIs", "No-code AI automation"],
      },
      {
        title: "Automation Design",
        topics: [
          "Automation logic",
          "Workflow design",
          "Agent memory concepts",
          "Multi-step automation",
        ],
      },
      {
        title: "Operating Agents",
        topics: [
          "AI-powered business processes",
          "Agent testing and monitoring",
        ],
      },
    ],
    tools: [
      "Automation platforms",
      "APIs",
      "LLM tooling",
      "No-code automation tools",
    ],
    projectsIntro: "Students build automation workflows such as:",
    projects: [
      "Customer enquiry → AI processing → information extraction → response generation → notification",
    ],
    outcomes: [
      "Design agent architectures for multi-step tasks",
      "Integrate tools and APIs into AI workflows",
      "Develop automations that replace repetitive manual processes",
      "Test and monitor agent behaviour",
      "Apply automation to real business processes",
    ],
    careers: [
      "AI Automation Specialist",
      "AI Workflow Designer",
      "AI Implementation Consultant",
      "Automation Developer",
    ],
    keySkills: [
      "AI agents",
      "Tool calling",
      "APIs",
      "Workflow automation",
      "Monitoring",
    ],
    skillAreas: ["Artificial Intelligence", "Automation", "Software"],
    requirements: req({
      knowledge:
        "Comfort with AI tools and general digital workflows is helpful. Prior automation experience is not required.",
      level:
        "Intermediate to advanced — best taken after Generative AI or Prompt Engineering.",
    }),
    faqs: [
      {
        q: "Do I need programming experience?",
        a: "Programming is not mandatory. Both no-code automation platforms and API-based approaches are covered.",
      },
      {
        q: "Should I take another AI programme first?",
        a: "It helps. Generative AI & AI Productivity or Prompt Engineering gives you a strong foundation before agents.",
      },
      {
        q: "What kind of automation will I build?",
        a: "Multi-step business workflows — for example receiving an enquiry, processing it with AI, extracting information and triggering a response.",
      },
    ],
  },
  {
    slug: "ai-powered-business",
    name: "AI-Powered Business",
    category: "AI & Automation",
    level: "Beginner → Advanced",
    featured: true,
    summary:
      "Apply AI to operations, marketing, customer service, research and decision-making inside a real business.",
    overview: [
      "A business-focused AI programme showing entrepreneurs and professionals how AI can improve operations, marketing, customer service, research and decision-making.",
    ],
    why: "Businesses do not need AI for its own sake. They need lower costs, faster response times and better decisions. This programme connects AI capability to those outcomes.",
    audience: [
      "Professionals",
      "Entrepreneurs",
      "Business owners",
      "Career changers",
      "Graduates",
    ],
    modules: [
      {
        title: "AI & Strategy",
        topics: [
          "AI for business strategy",
          "AI market research",
          "AI-assisted decision making",
        ],
      },
      {
        title: "AI in Customer-Facing Work",
        topics: ["AI customer service", "AI marketing", "AI content systems"],
      },
      {
        title: "AI in Operations",
        topics: [
          "AI business analysis",
          "Business process automation",
          "AI productivity systems",
        ],
      },
      { title: "Implementation", topics: ["AI implementation planning"] },
    ],
    tools: [
      "AI chat assistants",
      "AI research tools",
      "AI content tools",
      "Automation platforms",
    ],
    projectsIntro: "Practical project:",
    projects: [
      "Design an AI Business Transformation Plan for a real or hypothetical business",
    ],
    capstone:
      "Students design an AI Business Transformation Plan for a real or hypothetical business.",
    outcomes: [
      "Analyse where AI can realistically improve a business",
      "Apply AI to marketing, service and research tasks",
      "Develop AI-supported business processes",
      "Create an AI implementation plan with clear priorities",
    ],
    careers: [
      "AI implementation and advisory work for small and medium businesses",
      "Business roles that apply AI to marketing, operations and analysis",
      "Founders applying AI inside their own ventures",
    ],
    keySkills: [
      "AI strategy",
      "Market research",
      "Process automation",
      "Implementation planning",
    ],
    skillAreas: ["Artificial Intelligence", "Business"],
    requirements: req({
      knowledge: "Business or work experience is useful but not required.",
    }),
    faqs: [
      {
        q: "Is this a technical programme?",
        a: "No. It is business-focused. The emphasis is on decisions, processes and implementation rather than engineering.",
      },
      {
        q: "Can I use my own business as the case study?",
        a: "Yes. The transformation plan can be built around a real business or a hypothetical one.",
      },
      {
        q: "Does this overlap with AI Agents & Automation?",
        a: "They complement each other. This programme decides what to automate; AI Agents & Automation builds it.",
      },
    ],
  },
  {
    slug: "data-analytics",
    name: "Data Analytics",
    category: "Data & Business Intelligence",
    level: "Beginner → Intermediate",
    featured: true,
    summary:
      "Transform raw data into insight with Excel, SQL, visualisation and an introduction to Python.",
    overview: [
      "A practical data analytics programme that teaches learners how to transform raw data into meaningful insights for decision-making.",
    ],
    why: "Organisations collect far more data than they use. Analysts are the people who turn that record-keeping into decisions.",
    audience: [
      "Students",
      "Graduates",
      "NYSC members",
      "SIWES/IT students",
      "Professionals",
      "Business owners",
      "Career changers",
      "Beginners",
    ],
    modules: [
      {
        title: "Analytics Foundations",
        topics: [
          "Data analytics fundamentals",
          "Data collection",
          "Statistics fundamentals",
        ],
      },
      {
        title: "Working With Data",
        topics: ["Data cleaning", "Data preparation", "Excel", "SQL"],
      },
      {
        title: "Communicating Data",
        topics: [
          "Data visualization",
          "Dashboard development",
          "Business reporting",
          "Data storytelling",
        ],
      },
      {
        title: "Programming for Analytics",
        topics: ["Introduction to Python for analytics"],
      },
    ],
    tools: ["Microsoft Excel", "SQL", "Power BI", "Tableau", "Python"],
    projectsIntro: "Practical work:",
    projects: [
      "Analyse a real-world dataset",
      "Produce a complete analytical report",
      "Build a supporting dashboard",
    ],
    capstone:
      "Students analyze a real-world dataset and produce a complete analytical report and dashboard.",
    outcomes: [
      "Collect, clean and prepare datasets for analysis",
      "Analyse data using Excel and SQL",
      "Create visualisations and dashboards that communicate findings",
      "Develop written analytical reports for decision-makers",
      "Apply basic Python to analytics tasks",
    ],
    careers: [
      "Data Analyst",
      "Reporting Analyst",
      "Business Intelligence support roles",
      "Analytics work inside operations, sales and finance teams",
    ],
    keySkills: [
      "Excel",
      "SQL",
      "Data cleaning",
      "Data visualisation",
      "Dashboards",
      "Reporting",
    ],
    skillAreas: ["Data", "Business"],
    requirements: req({
      knowledge:
        "Basic computer skills and comfort with numbers. No programming required to start.",
      software:
        "Microsoft Excel, Power BI Desktop and a SQL environment are used; free versions are introduced in class.",
    }),
    faqs: [
      {
        q: "Do I need mathematics or statistics beforehand?",
        a: "No. Statistics fundamentals are taught within the programme at a practical level.",
      },
      {
        q: "Is Python required?",
        a: "Python is introduced for analytics, but Excel and SQL carry most of the practical work.",
      },
      {
        q: "How is this different from Business Analytics?",
        a: "Data Analytics focuses on working with the data itself. Business Analytics focuses on using data to answer business questions.",
      },
    ],
  },
  {
    slug: "business-analytics",
    name: "Business Analytics",
    category: "Data & Business Intelligence",
    level: "Intermediate",
    summary:
      "Use data to answer business questions and support strategic decisions across sales, marketing, customers and finance.",
    overview: [
      "Business Analytics goes beyond analyzing data. Students learn how to use data to answer business questions and support strategic decisions.",
    ],
    why: "A chart is not an answer. Business analytics connects the numbers to the decision a manager actually has to make.",
    audience: [
      "Graduates",
      "Professionals",
      "Entrepreneurs",
      "Business owners",
      "Career changers",
    ],
    modules: [
      {
        title: "Framing the Problem",
        topics: ["Business problems and data", "Business KPIs"],
      },
      {
        title: "Analytics Types",
        topics: [
          "Descriptive analytics",
          "Diagnostic analytics",
          "Predictive analytics",
        ],
      },
      {
        title: "Functional Analytics",
        topics: [
          "Customer analytics",
          "Sales analytics",
          "Marketing analytics",
          "Financial analytics",
        ],
      },
      {
        title: "Decisions & Communication",
        topics: ["Data-driven decision making", "Business reporting"],
      },
    ],
    tools: ["Microsoft Excel", "Power BI", "SQL"],
    projectsIntro: "Practical work:",
    projects: [
      "A complete Business Intelligence case study based on a real business scenario",
    ],
    capstone:
      "A complete Business Intelligence Case Study based on a real business scenario.",
    outcomes: [
      "Translate business questions into analytical problems",
      "Apply descriptive, diagnostic and predictive analysis",
      "Define and track meaningful business KPIs",
      "Analyse customer, sales, marketing and financial performance",
      "Communicate findings as decisions, not just charts",
    ],
    careers: [
      "Business Analyst",
      "Insights and reporting roles",
      "Commercial and operations analysis",
      "Founders making data-led decisions",
    ],
    keySkills: [
      "KPIs",
      "Customer analytics",
      "Sales analytics",
      "Predictive analysis",
      "Business reporting",
    ],
    skillAreas: ["Data", "Business"],
    requirements: req({
      knowledge:
        "Comfort with spreadsheets and basic data concepts. Data Analytics is a helpful foundation.",
      level: "Intermediate.",
    }),
    faqs: [
      {
        q: "Should I take Data Analytics first?",
        a: "It is not mandatory, but the two work well in sequence if you are new to working with data.",
      },
      {
        q: "Is this programme technical?",
        a: "It is analytical rather than engineering-heavy. The focus is on business reasoning supported by data tools.",
      },
      {
        q: "What does the case study involve?",
        a: "A complete business intelligence case study built on a realistic business scenario, from question to recommendation.",
      },
    ],
  },
  {
    slug: "power-bi-business-intelligence",
    name: "Power BI & Business Intelligence",
    category: "Data & Business Intelligence",
    level: "Beginner → Advanced",
    featured: true,
    summary:
      "Turn business data into interactive dashboards and decision-support systems with Power BI and DAX.",
    overview: [
      "A practical Power BI programme focused on transforming business data into interactive dashboards and decision-support systems.",
    ],
    why: "Reports that nobody opens change nothing. Well-built dashboards put the right numbers in front of the right people, continuously.",
    audience: [
      "Students",
      "Graduates",
      "Professionals",
      "Entrepreneurs",
      "Business owners",
      "Career changers",
      "Beginners",
    ],
    modules: [
      {
        title: "Getting Into Power BI",
        topics: [
          "Power BI interface",
          "Data importing",
          "Data cleaning",
          "Power Query",
        ],
      },
      {
        title: "Modelling",
        topics: [
          "Data modelling",
          "Relationships",
          "DAX",
          "Calculated columns",
          "Measures",
        ],
      },
      {
        title: "Building Dashboards",
        topics: ["KPIs", "Interactive dashboards", "Reports"],
      },
      { title: "Delivery", topics: ["Publishing", "Business storytelling"] },
    ],
    tools: ["Power BI", "Power Query", "DAX", "Microsoft Excel"],
    projectsIntro: "Students build dashboards for:",
    projects: ["Sales", "Finance", "Marketing", "Inventory", "Human resources"],
    outcomes: [
      "Import, clean and shape data using Power Query",
      "Build data models and relationships",
      "Create measures and calculated columns with DAX",
      "Design interactive dashboards and reports",
      "Publish and present business intelligence work",
    ],
    careers: [
      "Power BI Developer",
      "Business Intelligence Analyst",
      "Reporting Analyst",
      "Freelance dashboard development",
    ],
    keySkills: [
      "Power BI",
      "Power Query",
      "DAX",
      "Data modelling",
      "Dashboards",
    ],
    skillAreas: ["Data", "Business"],
    requirements: req({
      knowledge: "Basic Excel familiarity is helpful.",
      software: "Power BI Desktop (free) is used throughout.",
      laptop: "A Windows laptop is recommended for Power BI Desktop.",
    }),
    faqs: [
      {
        q: "Do I need Power BI Pro?",
        a: "Power BI Desktop is free and is used for the practical work. Licensing for organisational publishing is discussed in class.",
      },
      {
        q: "Do I need to know DAX already?",
        a: "No. DAX is taught from the beginning, starting with calculated columns and measures.",
      },
      {
        q: "Will I build real dashboards?",
        a: "Yes — sales, finance, marketing, inventory and HR dashboards are part of the practical work.",
      },
    ],
  },
  {
    slug: "full-stack-web-development",
    name: "Full-Stack Web Development",
    category: "Software Development",
    level: "Beginner → Advanced",
    featured: true,
    summary:
      "Go from HTML fundamentals to deploying a complete full-stack application with React, Laravel and MySQL.",
    overview: [
      "A comprehensive software development programme taking learners from the fundamentals of web development through frontend, backend, databases, APIs and deployment.",
    ],
    why: "Being able to build and ship a working application end to end is still the clearest way to prove technical capability.",
    audience: [
      "Students",
      "Graduates",
      "NYSC members",
      "SIWES/IT students",
      "Career changers",
      "Freelancers",
      "Beginners",
    ],
    modules: [
      {
        title: "Frontend",
        topics: ["HTML", "CSS", "JavaScript", "Responsive design", "React"],
      },
      {
        title: "Backend",
        topics: [
          "PHP",
          "Laravel",
          "APIs",
          "Authentication",
          "Server-side development",
        ],
      },
      { title: "Database", topics: ["SQL", "MySQL", "Database design"] },
      {
        title: "Deployment",
        topics: ["Git", "GitHub", "Hosting", "Cloud platforms"],
      },
    ],
    tools: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "PHP",
      "Laravel",
      "MySQL",
      "Git",
      "GitHub",
    ],
    projectsIntro: "Practical work:",
    projects: [
      "Responsive interfaces",
      "REST APIs with authentication",
      "Relational database design",
      "A deployed full-stack application",
    ],
    capstone: "Students build and deploy a complete full-stack application.",
    outcomes: [
      "Build responsive interfaces with HTML, CSS and JavaScript",
      "Develop component-based frontends with React",
      "Create backend services and APIs with PHP and Laravel",
      "Design and query relational databases",
      "Deploy a complete application using Git and hosting platforms",
    ],
    careers: [
      "Frontend Developer",
      "Backend Developer",
      "Full-Stack Developer",
      "Freelance web development",
      "Building your own digital products",
    ],
    keySkills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Laravel",
      "MySQL",
      "APIs",
      "Git",
    ],
    skillAreas: ["Software", "Web"],
    requirements: req({
      knowledge:
        "No programming experience required, but consistent practice time is essential.",
      laptop: "A personal laptop is required for this programme.",
      software:
        "Free tooling: a code editor, browser, PHP environment and Git.",
    }),
    faqs: [
      {
        q: "How much practice does this programme need?",
        a: "Development rewards regular, hands-on practice between sessions. Plan for consistent project time.",
      },
      {
        q: "Why PHP and Laravel for the backend?",
        a: "Laravel is widely used in professional and freelance work and pairs well with the MySQL and React stack taught here.",
      },
      {
        q: "Will my project be deployed?",
        a: "Yes. Deployment with Git, hosting and cloud platforms is part of the programme.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    category: "Software Development",
    level: "Beginner → Advanced",
    summary:
      "Design, develop, test and deploy mobile applications — from concept to a deployable product.",
    overview: [
      "Students learn how to design, develop, test and deploy mobile applications.",
    ],
    why: "Most people in Nigeria meet the internet on a phone first. Building for mobile is building for how people actually live.",
    audience: [
      "Students",
      "Graduates",
      "SIWES/IT students",
      "Career changers",
      "Freelancers",
      "Entrepreneurs",
      "Beginners",
    ],
    modules: [
      {
        title: "Foundations",
        topics: [
          "Mobile development fundamentals",
          "UI design",
          "Application architecture",
        ],
      },
      {
        title: "Data & Services",
        topics: [
          "APIs",
          "Databases",
          "Authentication",
          "Local storage",
          "Notifications",
        ],
      },
      {
        title: "Ship It",
        topics: [
          "Testing",
          "App deployment",
          "Google Play publishing fundamentals",
        ],
      },
    ],
    tools: [
      "Mobile development frameworks",
      "APIs",
      "Databases",
      "Version control",
    ],
    projectsIntro: "Practical work:",
    projects: [
      "Build a complete mobile application from concept to deployable product",
    ],
    capstone:
      "Students build a complete mobile application from concept to deployable product.",
    outcomes: [
      "Design mobile interfaces suited to small screens",
      "Develop applications with a clear architecture",
      "Integrate APIs, databases and authentication",
      "Implement local storage and notifications",
      "Test and prepare an application for publishing",
    ],
    careers: [
      "Mobile App Developer",
      "Freelance app development",
      "Product development roles",
      "Building your own mobile product",
    ],
    keySkills: [
      "Mobile UI",
      "App architecture",
      "APIs",
      "Authentication",
      "Testing",
      "Publishing",
    ],
    skillAreas: ["Software", "Mobile"],
    requirements: req({
      knowledge:
        "Some programming familiarity is helpful but the programme starts with fundamentals.",
      laptop:
        "A personal laptop is required. An Android device is useful for testing.",
    }),
    faqs: [
      {
        q: "Do I need a smartphone for testing?",
        a: "An Android device is useful, though emulators are also used during training.",
      },
      {
        q: "Will I publish my app?",
        a: "Google Play publishing fundamentals are covered so your app is prepared to a deployable standard.",
      },
      {
        q: "Is prior coding required?",
        a: "Not required. Programming fundamentals are introduced as part of the training.",
      },
    ],
  },
  {
    slug: "ui-ux-product-design",
    name: "UI/UX Product Design",
    category: "Design & Creative",
    level: "Beginner → Advanced",
    featured: true,
    summary:
      "Research users, structure experiences, design interfaces and build professional prototypes in Figma.",
    overview: [
      "A practical product-design programme teaching learners how to research users, structure experiences, design interfaces and create professional prototypes.",
    ],
    why: "Good design is not decoration. It is the difference between a product people abandon and one they can actually use.",
    audience: [
      "Students",
      "Graduates",
      "NYSC members",
      "Professionals",
      "Career changers",
      "Freelancers",
      "Beginners",
    ],
    modules: [
      {
        title: "UX Research",
        topics: [
          "UX fundamentals",
          "User research",
          "Personas",
          "User journeys",
        ],
      },
      {
        title: "Structure",
        topics: ["Information architecture", "Wireframing"],
      },
      {
        title: "Interface Design",
        topics: [
          "UI design",
          "Design systems",
          "Typography",
          "Colour",
          "Responsive design",
        ],
      },
      {
        title: "Validate & Hand Off",
        topics: ["Prototyping", "Usability testing", "Developer handoff"],
      },
    ],
    tools: ["Figma"],
    projectsIntro: "Practical work:",
    projects: [
      "User research and personas",
      "Wireframes and information architecture",
      "A complete interface design system",
      "An interactive prototype",
    ],
    capstone:
      "Students design a complete digital product from research to interactive prototype.",
    outcomes: [
      "Conduct user research and build personas",
      "Structure information architecture and user journeys",
      "Design interfaces using a consistent design system",
      "Create interactive prototypes in Figma",
      "Run usability tests and prepare developer handoff",
    ],
    careers: [
      "UI Designer",
      "UX Designer",
      "Product Designer",
      "Freelance product design",
      "Design roles in startups and agencies",
    ],
    keySkills: [
      "User research",
      "Wireframing",
      "UI design",
      "Design systems",
      "Prototyping",
      "Figma",
    ],
    skillAreas: ["Design", "Product"],
    requirements: req({
      knowledge: "No design background required.",
      software: "Figma (free plan is sufficient).",
    }),
    faqs: [
      {
        q: "Do I need to draw well?",
        a: "No. Product design is about research, structure and clarity far more than illustration.",
      },
      {
        q: "Which tool will I learn?",
        a: "Figma is the main tool used throughout the programme.",
      },
      {
        q: "Will I finish with a portfolio piece?",
        a: "Yes. The capstone is a complete product designed from research to interactive prototype.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    category: "Digital Marketing",
    level: "Beginner → Advanced",
    featured: true,
    summary:
      "Attract, engage, convert and retain customers across SEO, social, ads, email and analytics.",
    overview: [
      "A complete practical digital marketing programme covering how businesses attract, engage, convert and retain customers through digital channels.",
    ],
    why: "Attention is the scarcest resource online. Digital marketing is the discipline of earning it — and then converting it.",
    audience: [
      "Students",
      "Graduates",
      "NYSC members",
      "Professionals",
      "Entrepreneurs",
      "Business owners",
      "Freelancers",
      "Career changers",
      "Beginners",
    ],
    modules: [
      {
        title: "Strategy & Brand",
        topics: [
          "Digital marketing fundamentals",
          "Marketing strategy",
          "Branding",
          "Consumer psychology",
        ],
      },
      {
        title: "Channels",
        topics: [
          "Content marketing",
          "Social media marketing",
          "SEO",
          "Google Ads",
          "Meta Ads",
          "Email marketing",
        ],
      },
      {
        title: "Convert & Measure",
        topics: [
          "Analytics",
          "Conversion optimization",
          "Marketing funnels",
          "Customer journey",
        ],
      },
    ],
    tools: [
      "Google Ads",
      "Meta Ads",
      "SEO tools",
      "Email marketing platforms",
      "Analytics platforms",
    ],
    projectsIntro: "Practical work:",
    projects: ["A complete digital marketing strategy for a real business"],
    capstone:
      "Students create a complete digital marketing strategy for a real business.",
    outcomes: [
      "Develop a digital marketing strategy tied to business goals",
      "Create content and campaigns for social and search channels",
      "Apply SEO fundamentals to improve visibility",
      "Manage paid campaigns on Google and Meta",
      "Analyse performance and optimise for conversion",
    ],
    careers: [
      "Digital Marketer",
      "Social Media Manager",
      "SEO Specialist",
      "Paid Ads Specialist",
      "Freelance marketing services",
      "Marketing your own business",
    ],
    keySkills: [
      "SEO",
      "Social media",
      "Google Ads",
      "Meta Ads",
      "Email marketing",
      "Analytics",
      "Funnels",
    ],
    skillAreas: ["Marketing", "Business"],
    requirements: req({ knowledge: "No marketing background required." }),
    faqs: [
      {
        q: "Will I run real campaigns?",
        a: "Campaign structure and management are taught practically. Advertising spend, where used, is arranged separately.",
      },
      {
        q: "Can I use my own business for the project?",
        a: "Yes. The strategy project works best when built for a real business.",
      },
      {
        q: "Is SEO included?",
        a: "Yes, alongside content, social, paid advertising, email and analytics.",
      },
    ],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    category: "Cybersecurity & IT",
    level: "Beginner → Advanced",
    featured: true,
    summary:
      "Learn security principles, threats, defensive practice, networking and ethical security testing.",
    overview: [
      "An introductory-to-advanced cybersecurity programme covering security principles, threats, defensive practices, networking and ethical security testing.",
    ],
    why: "Every organisation that goes digital inherits digital risk. Security is how that risk is understood and reduced.",
    audience: [
      "Students",
      "Graduates",
      "SIWES/IT students",
      "Professionals",
      "Business owners",
      "Career changers",
      "Beginners",
    ],
    modules: [
      {
        title: "Security Foundations",
        topics: [
          "Cybersecurity fundamentals",
          "Security threats",
          "Malware concepts",
        ],
      },
      {
        title: "Defensive Practice",
        topics: [
          "Network security",
          "Authentication",
          "Access control",
          "Security monitoring",
        ],
      },
      {
        title: "Testing & Response",
        topics: [
          "Vulnerability assessment",
          "Ethical hacking fundamentals",
          "Incident response",
        ],
      },
      {
        title: "Culture",
        topics: ["Security awareness", "Cybersecurity best practices"],
      },
    ],
    tools: [
      "Security laboratory environments",
      "Network tools",
      "Vulnerability assessment tools",
    ],
    projectsIntro: "Practical work:",
    projects: [
      "Controlled laboratory exercises used to help learners understand security concepts safely and ethically",
    ],
    outcomes: [
      "Identify common threats and attack techniques",
      "Apply authentication and access-control principles",
      "Assess systems for vulnerabilities in a controlled environment",
      "Monitor for and respond to security incidents",
      "Apply cybersecurity best practice in organisations",
    ],
    careers: [
      "Security Analyst roles",
      "IT support with security responsibility",
      "Security awareness and advisory work",
      "Foundation for further security specialisation",
    ],
    keySkills: [
      "Network security",
      "Threat analysis",
      "Vulnerability assessment",
      "Incident response",
      "Access control",
    ],
    skillAreas: ["Security", "IT"],
    requirements: req({
      knowledge: "General computer and networking familiarity is helpful.",
      laptop: "A personal laptop is required for laboratory exercises.",
      software:
        "Laboratory tooling is provided and used only in controlled, ethical exercises.",
    }),
    faqs: [
      {
        q: "Is ethical hacking taught?",
        a: "Ethical hacking fundamentals are covered strictly through controlled laboratory exercises and responsible practice.",
      },
      {
        q: "Do I need an IT background?",
        a: "It helps, but the programme begins with cybersecurity fundamentals.",
      },
      {
        q: "Does this prepare me for a security certification?",
        a: "The programme builds practical foundations. Specific certification claims are not made — details are shared on request.",
      },
    ],
  },
  {
    slug: "cloud-computing",
    name: "Cloud Computing",
    category: "Cloud & DevOps",
    level: "Beginner → Advanced",
    summary:
      "Understand how modern applications and infrastructure run in the cloud — and deploy to it.",
    overview: [
      "Students learn how modern applications and infrastructure operate in cloud environments.",
    ],
    why: "Almost everything you use online runs on someone else's infrastructure. Understanding the cloud is now baseline technical literacy.",
    audience: [
      "Students",
      "Graduates",
      "SIWES/IT students",
      "Professionals",
      "Career changers",
      "Beginners",
    ],
    modules: [
      {
        title: "Cloud Foundations",
        topics: ["Cloud computing concepts", "IaaS", "PaaS", "SaaS"],
      },
      {
        title: "Cloud Services",
        topics: [
          "Virtual machines",
          "Storage",
          "Databases",
          "Networking",
          "Security",
        ],
      },
      {
        title: "Modern Cloud",
        topics: [
          "Serverless computing",
          "Cloud deployment",
          "Cloud architecture",
        ],
      },
    ],
    tools: ["AWS", "Microsoft Azure", "Cloudflare"],
    projectsIntro: "Practical work:",
    projects: ["Deploy a complete web application to a cloud environment"],
    capstone: "Deploy a complete web application to a cloud environment.",
    outcomes: [
      "Explain cloud service models and when each applies",
      "Configure virtual machines, storage and networking",
      "Apply cloud security fundamentals",
      "Deploy an application to a cloud environment",
      "Describe serverless and modern cloud architecture",
    ],
    careers: [
      "Cloud support roles",
      "Cloud Engineer pathways",
      "IT infrastructure roles",
      "Foundation for DevOps",
    ],
    keySkills: [
      "AWS",
      "Azure",
      "Cloudflare",
      "Virtual machines",
      "Serverless",
      "Cloud deployment",
    ],
    skillAreas: ["Cloud", "IT"],
    requirements: req({
      knowledge: "Basic computer and networking familiarity is helpful.",
      software: "Free-tier cloud accounts are used where available.",
    }),
    faqs: [
      {
        q: "Which cloud platform will I learn?",
        a: "AWS, Microsoft Azure and Cloudflare are covered so you understand the concepts across providers.",
      },
      {
        q: "Will there be cloud costs?",
        a: "Free tiers are used where available. Any account requirements are explained before practical sessions.",
      },
      {
        q: "Should I learn cloud before DevOps?",
        a: "Yes, it is a strong foundation, though DevOps also revisits cloud environments.",
      },
    ],
  },
  {
    slug: "devops",
    name: "DevOps",
    category: "Cloud & DevOps",
    level: "Intermediate → Advanced",
    summary:
      "Build, test, deploy and maintain modern software with Linux, Git, CI/CD, Docker and monitoring.",
    overview: [
      "A practical programme teaching learners how development and operations work together to build, test, deploy and maintain modern software.",
    ],
    why: "Writing code is only half the job. DevOps is how software reaches users reliably and keeps running.",
    audience: ["Graduates", "Professionals", "Career changers", "Freelancers"],
    modules: [
      {
        title: "Foundations",
        topics: ["DevOps principles", "Linux", "Git", "GitHub"],
      },
      {
        title: "Pipelines & Containers",
        topics: ["CI/CD", "Docker", "Containers", "Deployment"],
      },
      {
        title: "Operate",
        topics: [
          "Infrastructure concepts",
          "Monitoring",
          "Cloud environments",
          "Automation",
        ],
      },
    ],
    tools: [
      "Linux",
      "Git",
      "GitHub",
      "Docker",
      "CI/CD tooling",
      "Cloud platforms",
    ],
    projectsIntro: "Practical work:",
    projects: [
      "Create a development-to-deployment pipeline for a real application",
    ],
    capstone:
      "Students create a development-to-deployment pipeline for a real application.",
    outcomes: [
      "Work confidently on the Linux command line",
      "Manage code and collaboration with Git and GitHub",
      "Build CI/CD pipelines",
      "Containerise applications with Docker",
      "Deploy and monitor applications in cloud environments",
    ],
    careers: [
      "DevOps Engineer pathways",
      "Platform and infrastructure roles",
      "Release and deployment responsibility in development teams",
    ],
    keySkills: ["Linux", "Git", "CI/CD", "Docker", "Monitoring", "Automation"],
    skillAreas: ["Cloud", "Software", "Operations"],
    requirements: req({
      knowledge: "Some development or IT experience is recommended.",
      level: "Intermediate to advanced.",
      laptop: "A personal laptop is required.",
    }),
    faqs: [
      {
        q: "Do I need to be a developer first?",
        a: "Some development or IT background is recommended, since DevOps builds on the software delivery process.",
      },
      {
        q: "Is Linux covered?",
        a: "Yes, Linux is part of the foundations alongside Git and GitHub.",
      },
      {
        q: "What is the final project?",
        a: "A complete development-to-deployment pipeline for a real application.",
      },
    ],
  },
  {
    slug: "no-code-low-code-development",
    name: "No-Code / Low-Code Development",
    category: "Software Development",
    level: "Beginner → Intermediate",
    summary:
      "Build websites, business tools, dashboards and automated workflows without writing large amounts of code.",
    overview: [
      "Students learn how to build useful digital products and automate business processes without necessarily writing large amounts of traditional code.",
    ],
    why: "Many business problems do not need custom engineering — they need something working this month. No-code closes that distance.",
    audience: [
      "Students",
      "Graduates",
      "Professionals",
      "Entrepreneurs",
      "Business owners",
      "Freelancers",
      "Beginners",
    ],
    modules: [
      {
        title: "Principles",
        topics: ["No-code principles", "Low-code principles"],
      },
      {
        title: "Building Blocks",
        topics: ["Website builders", "App builders", "Database tools"],
      },
      {
        title: "Connect & Automate",
        topics: [
          "Automation platforms",
          "AI-assisted development",
          "API integrations",
          "Workflow automation",
          "Prototyping",
        ],
      },
    ],
    tools: [
      "Website builders",
      "App builders",
      "Database tools",
      "Automation platforms",
      "AI development tools",
    ],
    projectsIntro: "Students build:",
    projects: [
      "Websites",
      "Business tools",
      "Forms",
      "Dashboards",
      "Simple applications",
      "Automated workflows",
    ],
    outcomes: [
      "Build functional websites and simple applications without heavy coding",
      "Create business tools, forms and dashboards",
      "Connect services using APIs and automation platforms",
      "Prototype product ideas quickly",
      "Apply AI-assisted development responsibly",
    ],
    careers: [
      "No-code Developer",
      "Automation and operations roles",
      "Freelance product building",
      "Founders building their own tools",
    ],
    keySkills: [
      "No-code tools",
      "Automation",
      "API integration",
      "Prototyping",
      "Dashboards",
    ],
    skillAreas: ["Software", "Automation", "Business"],
    requirements: req({ knowledge: "No coding experience required." }),
    faqs: [
      {
        q: "Is no-code a real professional skill?",
        a: "Yes. Businesses use no-code and low-code tools for internal tools, websites and automation every day.",
      },
      {
        q: "Will I learn any code?",
        a: "Low-code work touches light logic and API concepts, but heavy programming is not required.",
      },
      {
        q: "Can I move to full development later?",
        a: "Yes. Many learners continue into Full-Stack Web Development afterwards.",
      },
    ],
  },
  {
    slug: "digital-entrepreneurship",
    name: "Digital Entrepreneurship",
    category: "Business & Career",
    level: "Beginner → Advanced",
    summary:
      "Find opportunities, validate ideas and build, launch and grow a digital business.",
    overview: [
      "A practical programme for people who want to build, launch and grow digital businesses.",
    ],
    why: "Most digital business failures are not technical. They come from building something nobody asked for. This programme starts with the customer.",
    audience: [
      "Students",
      "Graduates",
      "NYSC members",
      "Professionals",
      "Entrepreneurs",
      "Business owners",
      "Career changers",
      "Freelancers",
    ],
    modules: [
      {
        title: "Opportunity",
        topics: [
          "Finding business opportunities",
          "Problem identification",
          "Idea validation",
          "Customer research",
        ],
      },
      {
        title: "Model & Brand",
        topics: ["Business models", "Value propositions", "Branding"],
      },
      {
        title: "Build & Sell",
        topics: [
          "Digital marketing",
          "Product development",
          "Pricing",
          "Sales",
          "Customer acquisition",
        ],
      },
      {
        title: "Run & Grow",
        topics: ["Business operations", "Growth strategy"],
      },
    ],
    tools: [
      "Business model tools",
      "Customer research methods",
      "Digital marketing tools",
    ],
    projectsIntro: "Practical work:",
    projects: ["Develop a complete Digital Business Plan"],
    capstone: "Students develop a complete Digital Business Plan.",
    outcomes: [
      "Identify and validate a digital business opportunity",
      "Develop a business model and value proposition",
      "Create a pricing and customer acquisition approach",
      "Apply digital marketing to reach customers",
      "Produce a complete digital business plan",
    ],
    careers: [
      "Founding and running a digital business",
      "Product and growth roles",
      "Consulting and advisory work",
      "Freelance business support",
    ],
    keySkills: [
      "Idea validation",
      "Business models",
      "Pricing",
      "Customer acquisition",
      "Growth",
    ],
    skillAreas: ["Business", "Marketing"],
    requirements: req({
      knowledge:
        "No business background required. A business idea is useful but not necessary.",
    }),
    faqs: [
      {
        q: "Do I need an idea before starting?",
        a: "No. Finding and validating opportunities is part of the programme.",
      },
      {
        q: "Will funding or investment be discussed?",
        a: "The focus is on building and growing a workable business. Specific funding guidance is not promised.",
      },
      {
        q: "What is the final output?",
        a: "A complete digital business plan you can act on.",
      },
    ],
  },
  {
    slug: "ecommerce-development-marketing",
    name: "E-commerce Development & Marketing",
    category: "Digital Marketing",
    secondaryCategory: "Software Development",
    level: "Beginner → Advanced",
    summary:
      "Combine e-commerce technology with digital marketing to plan, launch and grow an online store.",
    overview: [
      "A multidisciplinary programme combining e-commerce technology with digital marketing.",
    ],
    why: "An online store is a technology product and a marketing engine at the same time. Treating them separately is why many stores never sell.",
    audience: [
      "Graduates",
      "Professionals",
      "Entrepreneurs",
      "Business owners",
      "Freelancers",
      "Career changers",
    ],
    modules: [
      {
        title: "Store Foundations",
        topics: [
          "E-commerce fundamentals",
          "Online store planning",
          "Product catalogues",
          "Product pages",
        ],
      },
      {
        title: "Transactions",
        topics: [
          "Shopping carts",
          "Payments",
          "Order management",
          "Customer experience",
        ],
      },
      {
        title: "Growth",
        topics: [
          "E-commerce SEO",
          "Social commerce",
          "Paid advertising",
          "Conversion optimization",
          "Analytics",
        ],
      },
    ],
    tools: [
      "E-commerce platforms",
      "Payment tools",
      "SEO tools",
      "Advertising platforms",
      "Analytics platforms",
    ],
    projectsIntro: "Practical work:",
    projects: ["Design and launch a complete e-commerce business concept"],
    capstone:
      "Students design and launch a complete e-commerce business concept.",
    outcomes: [
      "Plan an online store and product catalogue",
      "Set up carts, payments and order management",
      "Apply e-commerce SEO and social commerce",
      "Run paid advertising for products",
      "Analyse and optimise conversion",
    ],
    careers: [
      "E-commerce Manager",
      "E-commerce Marketer",
      "Freelance store development",
      "Running your own online store",
    ],
    keySkills: [
      "E-commerce",
      "Payments",
      "SEO",
      "Paid ads",
      "Conversion optimisation",
      "Analytics",
    ],
    skillAreas: ["Marketing", "Business", "Software"],
    requirements: req({ knowledge: "No technical background required." }),
    faqs: [
      {
        q: "Do I need products to sell already?",
        a: "No. You can build the project around a real or planned product line.",
      },
      {
        q: "Is this technical or marketing focused?",
        a: "Both. The programme deliberately combines store technology with the marketing needed to sell.",
      },
      {
        q: "Which platform is used?",
        a: "Platform selection is discussed as part of store planning and matched to the project.",
      },
    ],
  },
  {
    slug: "content-creation-ai-media",
    name: "Content Creation & AI Media",
    category: "Design & Creative",
    secondaryCategory: "AI & Automation",
    level: "Beginner → Advanced",
    featured: true,
    summary:
      "Produce professional digital content using creative fundamentals and AI-powered media tools.",
    overview: [
      "A modern content creation programme teaching learners how to produce professional digital content using traditional creative skills and AI-powered tools.",
    ],
    why: "AI has raised the volume of content everywhere. Craft — story, clarity and consistency — is what still makes content worth watching.",
    audience: [
      "Students",
      "Graduates",
      "Professionals",
      "Entrepreneurs",
      "Business owners",
      "Freelancers",
      "Beginners",
    ],
    modules: [
      {
        title: "Story & Words",
        topics: ["Content strategy", "Storytelling", "Copywriting"],
      },
      {
        title: "Visual Production",
        topics: [
          "Photography fundamentals",
          "Video production",
          "Short-form video",
          "Social media content",
        ],
      },
      {
        title: "AI Media",
        topics: [
          "AI-assisted content",
          "AI image generation",
          "AI video tools",
          "Content editing",
        ],
      },
      {
        title: "Consistency",
        topics: ["Content calendars", "Personal branding"],
      },
    ],
    tools: [
      "AI image tools",
      "AI video tools",
      "Editing tools",
      "Social platforms",
    ],
    projectsIntro: "Practical work:",
    projects: ["Create a complete 30-day content campaign for a brand"],
    capstone: "Students create a complete 30-day content campaign for a brand.",
    outcomes: [
      "Develop a content strategy for a brand",
      "Write copy that holds attention",
      "Produce photography and short-form video",
      "Create AI-assisted images and video",
      "Plan and deliver a 30-day content calendar",
    ],
    careers: [
      "Content Creator",
      "Social Media Content Manager",
      "Freelance content production",
      "In-house brand content roles",
    ],
    keySkills: [
      "Content strategy",
      "Copywriting",
      "Short-form video",
      "AI media",
      "Content calendars",
    ],
    skillAreas: ["Content", "Design", "Artificial Intelligence", "Marketing"],
    requirements: req({
      knowledge: "No creative background required.",
      software: "A smartphone camera is sufficient for most production work.",
    }),
    faqs: [
      {
        q: "Do I need professional camera equipment?",
        a: "No. A modern smartphone is sufficient for the practical work.",
      },
      {
        q: "How much of this is AI?",
        a: "AI tools are integrated throughout, but creative fundamentals — story, copy, composition — remain central.",
      },
      {
        q: "What is the campaign project?",
        a: "A complete 30-day content campaign for a brand, planned and produced end to end.",
      },
    ],
  },
  {
    slug: "graphic-design-ai-design",
    name: "Graphic Design & AI Design",
    category: "Design & Creative",
    level: "Beginner → Advanced",
    summary:
      "Combine design fundamentals with AI-assisted workflows to produce brands, campaigns and marketing materials.",
    overview: [
      "A practical graphic design programme combining fundamental design principles with modern AI-assisted creative workflows.",
    ],
    why: "Tools change constantly; principles do not. This programme teaches the fundamentals first, then speeds them up with AI.",
    audience: [
      "Students",
      "Graduates",
      "NYSC members",
      "Entrepreneurs",
      "Business owners",
      "Freelancers",
      "Career changers",
      "Beginners",
    ],
    modules: [
      {
        title: "Design Fundamentals",
        topics: [
          "Design principles",
          "Composition",
          "Typography",
          "Colour theory",
        ],
      },
      { title: "Brand & Identity", topics: ["Branding", "Logo design"] },
      {
        title: "Applied Design",
        topics: [
          "Social media graphics",
          "Marketing materials",
          "Presentation design",
        ],
      },
      {
        title: "Modern Workflow",
        topics: [
          "Canva",
          "Professional design workflows",
          "AI-assisted design",
        ],
      },
    ],
    tools: ["Canva", "AI design tools", "Design workflow tools"],
    projectsIntro: "Students create:",
    projects: [
      "Logo",
      "Brand identity",
      "Flyer",
      "Social media campaign",
      "Business card",
      "Presentation",
      "Marketing materials",
    ],
    outcomes: [
      "Apply design principles, typography and colour deliberately",
      "Design logos and a coherent brand identity",
      "Create marketing and social media graphics",
      "Design professional presentations",
      "Use AI-assisted workflows to work faster",
    ],
    careers: [
      "Graphic Designer",
      "Brand Designer",
      "Freelance design services",
      "In-house marketing design",
    ],
    keySkills: [
      "Typography",
      "Colour theory",
      "Branding",
      "Logo design",
      "Canva",
      "AI design",
    ],
    skillAreas: ["Design", "Artificial Intelligence", "Marketing"],
    requirements: req({
      knowledge: "No design background required.",
      software:
        "Canva and AI design tools; free plans are sufficient to start.",
    }),
    faqs: [
      {
        q: "Do I need Adobe software?",
        a: "No. Canva and AI-assisted workflows are used, and professional workflow practice is covered.",
      },
      {
        q: "Will I build a portfolio?",
        a: "Yes — logo, brand identity, flyer, campaign, business card, presentation and marketing materials.",
      },
      {
        q: "Is AI replacing designers?",
        a: "AI accelerates production. Judgement about composition, typography and brand is still the designer's work.",
      },
    ],
  },
  {
    slug: "freelancing-remote-work",
    name: "Freelancing & Remote Work",
    category: "Business & Career",
    level: "Beginner → Advanced",
    summary:
      "Turn digital skills into freelance and remote work — portfolio, positioning, proposals, pricing and client relationships.",
    overview: [
      "A practical career programme teaching learners how to turn digital skills into freelance and remote-work opportunities.",
    ],
    why: "Skill alone does not produce clients. Positioning, proposals, pricing and communication are the missing half of freelance work.",
    audience: [
      "Students",
      "Graduates",
      "NYSC members",
      "Professionals",
      "Freelancers",
      "Career changers",
      "Beginners",
    ],
    modules: [
      {
        title: "Positioning",
        topics: [
          "Freelancing fundamentals",
          "Choosing a skill",
          "Building a portfolio",
          "Personal branding",
        ],
      },
      {
        title: "Winning Work",
        topics: [
          "Finding clients",
          "Proposal writing",
          "Pricing",
          "Negotiation",
          "Contracts",
        ],
      },
      {
        title: "Delivering Work",
        topics: [
          "Client communication",
          "Project management",
          "Remote collaboration",
          "Professional communication",
          "Client retention",
        ],
      },
    ],
    tools: [
      "Portfolio platforms",
      "Freelance marketplaces",
      "Proposal and contract templates",
      "Remote collaboration tools",
    ],
    projectsIntro: "Students build:",
    projects: [
      "Professional profile",
      "Portfolio",
      "Service packages",
      "Proposal templates",
      "Client acquisition strategy",
    ],
    outcomes: [
      "Choose and position a marketable service",
      "Build a professional portfolio and profile",
      "Write proposals and price work deliberately",
      "Manage clients and projects professionally",
      "Apply a structured client acquisition strategy",
    ],
    careers: [
      "Freelance service delivery",
      "Remote work roles",
      "Independent consulting",
      "Supplementing a full-time career",
    ],
    keySkills: [
      "Portfolio building",
      "Proposals",
      "Pricing",
      "Negotiation",
      "Client management",
      "Remote collaboration",
    ],
    skillAreas: ["Career", "Business"],
    requirements: req({
      knowledge:
        "A digital skill you can offer is useful — or take this alongside a technical programme.",
    }),
    faqs: [
      {
        q: "Do I need a skill before joining?",
        a: "It helps. Many learners take this alongside or after a technical programme so they have a service to offer.",
      },
      {
        q: "Will the Tech Hub find clients for me?",
        a: "No. The programme teaches you a client acquisition strategy and how to apply it; outcomes depend on your own work.",
      },
      {
        q: "What will I have at the end?",
        a: "A professional profile, portfolio, service packages, proposal templates and an acquisition strategy.",
      },
    ],
  },
];

export const learningFormats = [
  {
    title: "Physical Training",
    description: "Face-to-face practical instruction at the Tech Hub.",
  },
  {
    title: "Virtual Training",
    description: "Online sessions where applicable.",
  },
  {
    title: "Flexible Scheduling",
    description:
      "Sessions can be arranged based on the programme and learner's schedule.",
  },
] as const;

export const certificationNote =
  "Learners who successfully complete the required programme and practical work may receive a SickDevs NG Tech Hub Certificate of Completion.";

export const allLevels = ["Beginner", "Intermediate", "Advanced"];

export function levelMatches(program: Program, level: string): boolean {
  return program.level.toLowerCase().includes(level.toLowerCase());
}

export const allSkillAreas = Array.from(
  new Set(programs.flatMap((p) => p.skillAreas)),
).sort();

export function getProgram(slug: string): Program | undefined {
  return programs.find((p) => p.slug === slug);
}

export function programsByCategory(category: string): Program[] {
  return programs.filter(
    (p) => p.category === category || p.secondaryCategory === category,
  );
}

export function relatedPrograms(slug: string, limit = 4): Program[] {
  const program = getProgram(slug);
  if (!program) return programs.slice(0, limit);
  const same = programs.filter(
    (p) => p.slug !== slug && p.category === program.category,
  );
  const rest = programs.filter(
    (p) => p.slug !== slug && p.category !== program.category,
  );
  return [...same, ...rest].slice(0, limit);
}

export const featuredPrograms = programs.filter((p) => p.featured);
