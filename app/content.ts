/* Everything editable on the site lives in this file. */

export const PROFILE = {
  name: "Prajwal Patil",
  role: "Software & AI Engineer",
  tagline: "I build reliable backends, cloud platforms, and LLM-powered tools.",
  positioning:
    "At Coupa, my LLM-powered incident service cut time to root cause by 75%, and I led the move of 200+ CI/CD pipelines to Kubernetes. Outside work, I build Python services and help evaluate AI models.",
  availability: "Open to Software / AI Engineering roles",
  email: "prajwalpatil509@gmail.com",
  github: "https://github.com/Prajwal509",
  linkedin: "https://www.linkedin.com/in/prajwalpatil509/",
  resume: "/resume.pdf" /* Served from /public/resume.pdf */,
  resumeFilename: "Prajwal_Patil_Resume.pdf",
};

export const NAV = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#credentials", label: "Credentials" },
];

/* The career chart in the header. Months are "YYYY-MM"; leave `end` out for
   anything ongoing. `label` says where the text sits relative to the bar. */
export type CareerRow = {
  title: string;
  dates: string;
  href: string;
  label: "inside" | "before" | "after";
  spans: { start: string; end?: string }[];
  points?: boolean /* Draw each span's start as a dot instead of a bar */;
};

export const CAREER_START = 2022;

export const CAREER: CareerRow[] = [
  {
    title: "B.Tech, IIT Bombay",
    dates: "2019 to 2023",
    href: "#about",
    label: "after",
    spans: [{ start: "2019-07", end: "2023-06" }],
  },
  {
    title: "Intern, Coupa",
    dates: "May to Jul 2022",
    href: "#experience",
    label: "after",
    spans: [{ start: "2022-05", end: "2022-07" }],
  },
  {
    title: "Software Engineer, Coupa",
    dates: "Jul 2023 to now",
    href: "#experience",
    label: "inside",
    spans: [{ start: "2023-07" }],
  },
  {
    title: "LLM evaluation, Outlier",
    dates: "Jun 2026 to now",
    href: "#experience",
    label: "before",
    spans: [{ start: "2026-06" }],
  },
  {
    title: "AI model training, Mercor",
    dates: "Oct 2026 to now",
    href: "#experience",
    label: "before",
    spans: [{ start: "2026-10" }],
  },
  {
    title: "My projects",
    dates: "Dec 2025 to Dec 2026",
    href: "#projects",
    label: "before",
    points: true,
    spans: [
      { start: "2025-12" },
      { start: "2026-08" },
      { start: "2026-11" },
      { start: "2026-12" },
    ],
  },
];

export const ABOUT = [
  "I'm a software engineer with 3.5+ years at Coupa Software, working across backend services, automation, and cloud infrastructure. Much of my work makes other engineers faster: quicker incident diagnosis, cheaper CI, and environments that take under a day to set up instead of two weeks.",
  "I also work hands-on with AI. I build services that use LLMs to turn messy input into typed, validated data, and I design the evaluation tasks and scoring rubrics used to align AI models.",
  "My own projects focus on what goes wrong in production. CallPulse keeps its numbers correct when events arrive twice or out of order, and GPU Job Broker shares limited compute fairly between teams.",
];

export const FACTS = [
  { label: "Experience", value: "3.5+ years in production" },
  {
    label: "Education",
    value: "B.Tech, Indian Institute of Technology (IIT) Bombay",
    detail: "CGPA 8.25/10, 2019 to 2023",
  },
  { label: "Location", value: "India, open to remote" },
];

export const COUPA = {
  company: "Coupa Software",
  role: "Software Engineer",
  period: "Jul 2023 to now",
  location: "Pune, India",
  results: [
    {
      figure: "75% faster",
      what: "Time to root cause",
      how: "Built an event-driven, LLM-powered root cause analysis service that handles ~50 incidents a day.",
    },
    {
      figure: "40% shorter",
      what: "CI queue time, with CI cost down 25%",
      how: "Led the migration of 200+ Jenkins CI/CD pipelines to EKS.",
    },
    {
      figure: "Under 1 day",
      what: "Environment setup, down from 2 weeks",
      how: "Built multi-region AWS infrastructure with Terraform.",
    },
    {
      figure: "95%+ success",
      what: "Patching across 100+ servers",
      how: "Led Python/PowerShell development of the patching framework.",
    },
    {
      figure: "5 engineers",
      what: "Mentored through onboarding",
      how: "40 hours of onboarding on infrastructure, codebase, and code review.",
    },
  ],
};

export const OTHER_ROLES = [
  {
    company: "Mercor",
    role: "AI Model Trainer, Software Engineering",
    period: "Oct 2026 to now",
    location: "Remote, freelance",
    points: [
      "Solve complex, end-to-end software engineering tasks to produce high-quality training data for AI models.",
      "Author reference solutions covering problem decomposition, implementation decisions, and verification.",
    ],
  },
  {
    company: "Outlier / OpenClaw Atlas",
    role: "LLM Evaluation & RL Alignment Task Design",
    period: "Jun 2026 to now",
    location: "Remote, freelance",
    points: [
      "Design adversarial and multi-step agentic tasks used to evaluate frontier model reasoning, tool use, and instruction following.",
      "Author rubric-driven evaluations and preference comparisons that feed reinforcement learning alignment pipelines.",
      "Diagnose failure modes in long-horizon agent trajectories and translate them into reproducible test cases.",
    ],
  },
  {
    company: "Coupa Software",
    role: "Software Development Engineer, Intern",
    period: "May to Jul 2022",
    location: "Pune, India",
    points: [
      "Built internal tooling that streamlined a repetitive engineering workflow for the team.",
      "Converted the internship into a full-time engineering offer on the strength of shipped work.",
    ],
  },
];

export const CALLPULSE = {
  title: "CallPulse",
  blurb:
    "A real-time call-center dashboard fed by signed webhooks that can arrive twice, late, or out of order.",
  highlights: [
    "Verifies HMAC signatures and stores events idempotently in Postgres, so redelivered events never change the stats.",
    "Order-independent state updates: all 24 arrival orders of a call's events produce the same result, verified by tests.",
    "Streams live updates over SSE and reloads the full state on reconnect. CI runs the tests and a webhook simulator on every push to main.",
  ],
  stack: ["FastAPI", "PostgreSQL", "SSE", "Docker", "GitHub Actions", "Render"],
  links: [
    {
      label: "Watch the demo video",
      href: "https://drive.google.com/file/d/1iC7pDhDNqlw6sfcosnUgPG3EIFsa4Bt1/view",
    },
    { label: "Source on GitHub", href: "https://github.com/Prajwal509/callpulse" },
  ],
};

export const JOB_BROKER = {
  title: "GPU Job Broker",
  blurb:
    "A multi-tenant GPU job scheduler with fair queuing and per-team cost reporting, tested by replaying a 478-job trace against a simulated cloud.",
  highlights: [
    "Cut a light-load team's p90 queue wait from 47 to 21 min vs. FIFO at similar cost, averaged over 20 simulated runs.",
    "Restart-safe: jobs, nodes, the cost ledger, and the simulated clock persist in SQLite, so a restart continues where it left off.",
    "Idempotent REST APIs, automatic retries with backoff, idle-node cleanup, and Prometheus metrics.",
  ],
  stack: ["Python", "FastAPI", "SQLite", "Prometheus", "Docker", "GitHub Actions"],
  links: [
    { label: "Source on GitHub", href: "https://github.com/Prajwal509/job-broker" },
  ],
};

/* p90 queue wait in minutes, mean of 20 seeds. Source: job-broker,
   out/compare-20-seeds.json. */
export const WAITS = [
  { team: "platform", fifo: 47.37, fair: 20.61 },
  { team: "forecast", fifo: 8.47, fair: 8.39 },
  { team: "nlp", fifo: 12.21, fair: 12.5 },
  { team: "speech", fifo: 21.18, fair: 23.06 },
  { team: "vision", fifo: 94.92, fair: 103.97 },
];

export const MORE_PROJECTS: {
  title: string;
  blurb: string;
  detail: string;
  stack: string[];
  link?: { label: string; href: string };
}[] = [
  {
    title: "Log & Config Extraction API",
    blurb:
      "A containerized API that turns unstructured logs and config files into structured JSON using Claude.",
    detail:
      "Function calling, JSON Schema, and Pydantic validation keep the LLM's output typed and predictable.",
    stack: ["Python", "FastAPI", "Pydantic", "LLM Structured Outputs", "Docker"],
    link: undefined /* Add { label, href } once the repo is public */,
  },
  {
    title: "Kubernetes Microservices Platform",
    blurb:
      "A FastAPI service, PostgreSQL, Prometheus, and Grafana, packaged as one Helm chart and deployed on k3d.",
    detail:
      "Includes health probes, resource limits, custom application metrics, and a pre-provisioned Grafana dashboard. The whole cluster can also run inside a single Docker container.",
    stack: ["Kubernetes", "k3d", "Helm", "Prometheus", "Grafana"],
    link: {
      label: "Source on GitHub",
      href: "https://github.com/Prajwal509/API_Service_Containerization",
    },
  },
];

export const SKILLS = [
  {
    label: "Software engineering",
    items: [
      "Python", "Java", "TypeScript", "Go", "C++", "Bash", "PowerShell", "FastAPI",
      "REST API Design", "SQL / Postgres", "Data Structures & Algorithms",
      "System Design", "Git", "Testing",
    ],
  },
  {
    label: "Cloud and distributed systems",
    items: [
      "AWS", "GCP", "Docker", "Kubernetes", "Terraform", "Jenkins", "GitHub Actions",
      "CI/CD", "Infrastructure as Code", "Prometheus", "Grafana", "Linux",
    ],
  },
  {
    label: "AI and agentic systems",
    items: [
      "LLM Structured Outputs", "Anthropic API", "Agentic Workflows",
      "Prompt Engineering", "RAG", "LangChain", "n8n", "Pydantic Schemas",
      "LLM Evaluation", "RL Alignment Tasks",
    ],
  },
];

export const RATINGS: {
  platform: string;
  rating: string;
  note: string;
  href?: string;
}[] = [
  { platform: "LeetCode", rating: "2220", note: "Guardian", href: "https://leetcode.com/u/Prajwalpatil509/" },
  { platform: "CodeChef", rating: "1979", note: "4 star", href: undefined /* Add CodeChef profile URL */ },
  { platform: "Codeforces", rating: "1531", note: "Specialist", href: "https://codeforces.com/profile/Prajwalpatil509" },
];

export const CERTIFICATIONS = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    issued: "Feb 2026",
    href: "https://www.credly.com/badges/1e313f70-4637-4c59-8b47-357e083d0c4b",
  },
  {
    name: "Google Cloud Associate Cloud Engineer",
    issued: "Jan 2026",
    href: "https://www.credly.com/badges/6ac8fb8f-576d-4034-8cee-1e4d4303d54f",
  },
];
