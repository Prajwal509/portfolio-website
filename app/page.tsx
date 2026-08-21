"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  FileText,
  ArrowUpRight,
  Terminal,
  Cpu,
  Cloud,
  Code2,
  Boxes,
  Activity,
  Trophy,
  BadgeCheck,
  Menu,
  X,
  Sparkles,
  Plus,
  MapPin,
  ExternalLink,
  GraduationCap,
} from "lucide-react";

/* ============================================================================
   DATA LAYER
   Everything editable lives here. Add / remove / reorder items freely;
   the UI below maps over these structures and needs no changes.
   ========================================================================== */

const PROFILE = {
  name: "Prajwal Patil",
  role: "Software & AI Engineer",
  tagline: "Building production-grade backends and agentic AI systems.",
  positioning:
    "I design and ship systems that hold up under real traffic: high-throughput APIs, LLM-powered extraction pipelines, and container platforms wired end to end with observability.",
  location: "India · Open to remote",
  email: "prajwalpatil509@gmail.com",
  availability: "Open to Software / AI Engineering roles",
  links: {
    github: "https://github.com/Prajwal509",
    linkedin: "https://www.linkedin.com/in/prajwalpatil509/",
    resume: "/resume.pdf" /* Served from /public/resume.pdf */,
  },
};

/* Rendered in the hero, directly under the name. Add more entries (e.g. an
   M.Tech) and they stack automatically. */
const EDUCATION = [
  {
    degree: "B.Tech",
    field: undefined /* PLACEHOLDER: e.g. "Computer Science & Engineering" */,
    institute: "Indian Institute of Technology (IIT) Bombay",
    short: "IIT Bombay",
    cgpa: "8.25/10",
    period: "2019 - 2023",
  },
];

const ABOUT = [
  "Software engineer with three years of production ownership at Coupa Software, where I build and operate backend services that thousands of enterprise customers depend on daily.",
  "I work at the intersection of conventional software engineering and applied AI: typed LLM pipelines with structured outputs, agent evaluation harnesses, and RL alignment task design for frontier-model training.",
  "I can own a feature from API contract to Kubernetes rollout and the dashboards that prove it works, and I care about the correctness and latency budgets in between.",
];

type Project = {
  title: string;
  blurb: string;
  highlights: string[];
  stack: string[];
  accent: "sky" | "emerald" | "indigo";
  icon: React.ElementType;
  links: { repo?: string; demo?: string; writeup?: string };
  status?: string;
};

const PROJECTS: Project[] = [
  {
    title: "Log & Config Extraction API",
    blurb:
      "A FastAPI service that turns unstructured logs and config dumps into validated, queryable JSON using LLM structured outputs.",
    highlights: [
      "Pydantic schemas act as the single source of truth: the model is constrained to the contract, so downstream consumers never parse free text.",
      "Async request handling with batching and retry/backoff around provider calls; deterministic fallbacks when extraction confidence is low.",
      "Dockerized with pinned dependencies and a lean multi-stage build for reproducible deploys.",
    ],
    stack: ["FastAPI", "LLM Structured Outputs", "Pydantic", "Python", "Docker"],
    accent: "sky",
    icon: Terminal,
    links: {
      repo: "https://github.com/Prajwal509/log-config-extraction" /* PLACEHOLDER: confirm exact repo name */,
      demo: undefined /* PLACEHOLDER: Add Live Demo Link */,
      writeup: undefined /* PLACEHOLDER: Add blog / writeup link */,
    },
  },
  {
    title: "Kubernetes Microservices Platform",
    blurb:
      "A multi-service deployment on k3d with full metrics coverage, provisioned entirely as code, with no manual cluster steps.",
    highlights: [
      "Service-to-service communication, health probes, resource limits, and rolling updates across independently deployable services.",
      "Prometheus scraping with custom application metrics; Grafana dashboards for latency, error rate, and saturation.",
      "Infrastructure as code from cluster creation to manifests, so the whole environment rebuilds from a clean machine.",
    ],
    stack: ["Kubernetes", "k3d", "Prometheus", "Grafana", "IaC", "Helm"],
    accent: "emerald",
    icon: Boxes,
    links: {
      repo: "https://github.com/Prajwal509/API_Service_Containerization" /* PLACEHOLDER: confirm exact repo name */,
      demo: undefined /* PLACEHOLDER: Add Live Demo Link */,
    },
  },
  /* ------------------------------------------------------------------------
     TEMPLATE CARD: duplicate this object to add a new project.
     Set `status` to undefined once it's real; that flips it out of the
     dashed "upcoming" treatment automatically.
     ---------------------------------------------------------------------- */
  /*
  {
    title: "Upcoming Project",
    blurb:
      "Currently in progress: an agentic evaluation harness with tool-use tracing and automated regression scoring.",
    highlights: [
      "PLACEHOLDER: What problem does it solve?",
      "PLACEHOLDER: What was technically hard about it?",
      "PLACEHOLDER: What measurable outcome did it produce?",
    ],
    stack: ["TypeScript", "Anthropic API", "Postgres"],
    accent: "indigo",
    icon: Sparkles,
    status: "In progress",
    links: {},
  },
  */
];

type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  current: boolean;
  points: string[];
  tags: string[];
};

const EXPERIENCE: Experience[] = [
  {
    company: "Outlier / OpenClaw Atlas",
    role: "LLM Evaluation & RL Alignment Task Design",
    period: "Jun 2026 - Present",
    location: "Remote · Freelance",
    current: true,
    points: [
      "Design adversarial and multi-step agentic tasks used to evaluate frontier model reasoning, tool use, and instruction following.",
      "Author rubric-driven evaluations and preference comparisons that feed reinforcement learning alignment pipelines.",
      "Diagnose failure modes in long-horizon agent trajectories and translate them into reproducible test cases.",
    ],
    tags: ["LLM Evaluation", "RLHF", "Agentic Tasks", "Rubric Design"],
  },
  {
    company: "Coupa Software",
    role: "Software Engineer",
    period: "Jul 2023 - Present",
    location: "Pune, India",
    current: true,
    points: [
      "Own backend services in a large enterprise spend-management platform, from API design through production rollout.",
      "Ship features across the stack with an eye on latency and correctness, profiling hot paths and tightening data access patterns.",
      "Automate release and diagnostic workflows, cutting manual toil out of recurring engineering processes.",
      "Partner with platform teams on containerized deployments, metrics, and alerting for services I own." /* PLACEHOLDER: swap in a quantified metric (e.g. "reduced p95 by 40%") */,
    ],
    tags: ["Backend", "APIs", "Automation", "Production Ownership"],
  },
  {
    company: "Coupa Software",
    role: "Software Development Engineer, Intern",
    period: "May 2022 - Jul 2022",
    location: "Pune, India",
    current: false,
    points: [
      "Built internal tooling that streamlined a repetitive engineering workflow for the team.",
      "Converted the internship into a full-time engineering offer on the strength of shipped work.",
    ],
    tags: ["Internal Tooling", "Python"],
  },
];

const SKILLS = [
  {
    label: "AI / Agentic Systems",
    icon: Cpu,
    accent: "sky",
    items: [
      "LLM Structured Outputs",
      "Anthropic API",
      "Agentic Workflows",
      "Prompt Engineering",
      "RAG",
      "Pydantic Schemas",
      "LLM Evaluation",
      "RL Alignment Tasks",
    ],
  },
  {
    label: "Core Software Engineering",
    icon: Code2,
    accent: "emerald",
    items: [
      "Python",
      "Java",
      "TypeScript",
      "FastAPI",
      "REST API Design",
      "SQL / Postgres",
      "Data Structures & Algorithms",
      "System Design",
      "Git",
      "Testing",
    ],
  },
  {
    label: "Cloud & Distributed Systems",
    icon: Cloud,
    accent: "indigo",
    items: [
      "AWS",
      "GCP",
      "Docker",
      "Kubernetes",
      "Prometheus",
      "Grafana",
      "CI/CD",
      "Infrastructure as Code",
      "Linux",
    ],
  },
] as const;

const RATINGS = [
  {
    platform: "LeetCode",
    rating: "2220",
    note: "Guardian",
    href: "https://leetcode.com/u/Prajwalpatil509/",
  },
  {
    platform: "CodeChef",
    rating: "1979",
    note: "4 star",
    href: undefined /* PLACEHOLDER: Add CodeChef profile URL */,
  },
  {
    platform: "Codeforces",
    rating: "1457",
    note: "Specialist",
    href: "https://codeforces.com/profile/Prajwalpatil509",
  },
];

const CERTIFICATIONS = [
  {
    name: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    href: "https://www.credly.com/badges/1e313f70-4637-4c59-8b47-357e083d0c4b",
  },
  {
    name: "Associate Cloud Engineer",
    issuer: "Google Cloud",
    href: "https://www.credly.com/badges/6ac8fb8f-576d-4034-8cee-1e4d4303d54f",
  },
];

/* Optional headline stats: delete any entry you don't want to show. */
const STATS = [
  { value: "3+", label: "Years in production" },
  { value: "2220", label: "Peak LeetCode rating" },
  { value: "2", label: "Cloud certifications" },
];

const NAV = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#achievements", label: "Achievements" },
];

/* ============================================================================
   BRAND ICONS
   lucide-react deprecated its brand icons (see lucide-icons/lucide#670), so
   these are inlined to keep the file self-contained and dependency-stable.
   They accept the same className API as lucide icons.
   ========================================================================== */

function Github({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function Linkedin({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/* ============================================================================
   STYLE TOKENS
   ========================================================================== */

const ACCENT = {
  sky: {
    text: "text-sky-400",
    ring: "ring-sky-400/30",
    border: "border-sky-400/30",
    bg: "bg-sky-400/10",
    glow: "group-hover:shadow-sky-500/10",
    dot: "bg-sky-400",
    chip: "hover:border-sky-400/40 hover:text-sky-300",
  },
  emerald: {
    text: "text-emerald-400",
    ring: "ring-emerald-400/30",
    border: "border-emerald-400/30",
    bg: "bg-emerald-400/10",
    glow: "group-hover:shadow-emerald-500/10",
    dot: "bg-emerald-400",
    chip: "hover:border-emerald-400/40 hover:text-emerald-300",
  },
  indigo: {
    text: "text-indigo-400",
    ring: "ring-indigo-400/30",
    border: "border-indigo-400/30",
    bg: "bg-indigo-400/10",
    glow: "group-hover:shadow-indigo-500/10",
    dot: "bg-indigo-400",
    chip: "hover:border-indigo-400/40 hover:text-indigo-300",
  },
} as const;

const CARD =
  "rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-xl";

/* ============================================================================
   PRIMITIVES
   ========================================================================== */

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
        <span aria-hidden="true" className="h-px w-6 bg-sky-400/60" />
        {eyebrow}
      </p>
      <h2
        id={`${id}-heading`}
        className="text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function Tag({
  children,
  accent = "sky",
}: {
  children: React.ReactNode;
  accent?: keyof typeof ACCENT;
}) {
  const a = ACCENT[accent];
  return (
    <span
      className={`rounded-md border px-2 py-0.5 font-mono text-[11px] leading-5 ${a.border} ${a.bg} ${a.text}`}
    >
      {children}
    </span>
  );
}

function IconLink({
  href,
  label,
  icon: Icon,
  primary = false,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
  primary?: boolean;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
        primary
          ? "border-sky-400/40 bg-sky-400/10 text-sky-300 hover:bg-sky-400/20"
          : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700 hover:text-slate-100"
      }`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

/* ============================================================================
   SECTIONS
   ========================================================================== */

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled
          ? "border-slate-800 bg-slate-950/80 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8"
      >
        <a
          href="#top"
          className="group inline-flex items-center gap-2 rounded-md font-mono text-sm text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <Terminal
            className="h-4 w-4 text-sky-400 transition-transform group-hover:-translate-y-px"
            aria-hidden="true"
          />
          <span className="font-semibold">prajwal</span>
          <span className="text-sky-400">.dev</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-slate-400 transition-colors hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {item.label}
            </a>
          ))}
          <a
            href={`mailto:${PROFILE.email}`}
            className="ml-2 inline-flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-400/10 px-3 py-2 text-sm font-medium text-sky-300 transition-colors hover:bg-sky-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-lg border border-slate-800 p-2 text-slate-300 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-sm text-slate-300 hover:bg-slate-900 hover:text-slate-100"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-sky-400/40 bg-sky-400/10 px-3 py-2.5 text-sm font-medium text-sky-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Ambient accent glow: purely decorative */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-[-10rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[120px]" />
        <div className="absolute right-[-6rem] top-24 h-72 w-72 rounded-full bg-indigo-500/10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          {PROFILE.availability}
        </p>

        <h1 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-6xl">
          {PROFILE.name}
        </h1>

        <p className="mt-4 text-xl font-medium tracking-tight text-slate-300 sm:text-2xl">
          <span className="text-sky-400">{PROFILE.role}</span>
          <span className="text-slate-600"> / </span>
          <span>{PROFILE.tagline}</span>
        </p>

        {/* Education sits high on the page: it's a top signal for recruiters. */}
        {EDUCATION.map((e) => (
          <p
            key={e.institute}
            className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-400"
          >
            <GraduationCap
              className="h-4 w-4 shrink-0 text-emerald-400"
              aria-hidden="true"
            />
            <span className="font-medium text-slate-200">
              {e.degree}
              {e.field ? `, ${e.field}` : ""}
            </span>
            <span aria-hidden="true" className="text-slate-700">
              ·
            </span>
            <span className="text-slate-300">{e.institute}</span>
            {e.cgpa ? (
              <span className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                CGPA {e.cgpa}
              </span>
            ) : null}
            {e.period ? (
              <span className="font-mono text-xs text-slate-500">
                {e.period}
              </span>
            ) : null}
          </p>
        ))}

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400">
          {PROFILE.positioning}
        </p>

        <p className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {PROFILE.location}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <IconLink
            href={`mailto:${PROFILE.email}`}
            label="Email"
            icon={Mail}
            primary
          />
          <IconLink
            href={PROFILE.links.github}
            label="GitHub"
            icon={Github}
          />
          <IconLink
            href={PROFILE.links.linkedin}
            label="LinkedIn"
            icon={Linkedin}
          />
          <IconLink
            href={PROFILE.links.resume}
            label="Resume"
            icon={FileText}
          />
        </div>

        {/* Optional stat strip: delete the STATS array to remove entirely. */}
        {STATS.length > 0 ? (
          <dl className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {STATS.map((s) => (
              <div key={s.label} className={`${CARD} px-4 py-4`}>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  {s.label}
                </dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight text-slate-100">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20"
    >
      <SectionHeading id="about" eyebrow="About" title="What I do" />
      <div className={`${CARD} p-6 sm:p-8`}>
        <div className="space-y-4">
          {ABOUT.map((line, i) => (
            <p
              key={i}
              className="text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const a = ACCENT[project.accent];
  const Icon = project.icon;
  const upcoming = Boolean(project.status);

  return (
    <article
      className={`group flex flex-col rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${a.glow} ${
        upcoming
          ? "border border-dashed border-slate-700 bg-slate-900/20"
          : "border border-slate-800 bg-slate-900/40 hover:border-slate-700"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${a.bg} ${a.ring}`}
        >
          <Icon className={`h-5 w-5 ${a.text}`} aria-hidden="true" />
        </span>
        {project.status ? (
          <span className="rounded-full border border-slate-700 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
            {project.status}
          </span>
        ) : null}
      </div>

      <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-100">
        {project.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">
        {project.blurb}
      </p>

      <ul className="mt-5 space-y-2.5">
        {project.highlights.map((h, i) => (
          <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-slate-400">
            <span
              aria-hidden="true"
              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${a.dot}`}
            />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <Tag key={s} accent={project.accent}>
            {s}
          </Tag>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-800 pt-4">
        {project.links.repo ? (
          <a
            href={project.links.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            Source
          </a>
        ) : null}
        {project.links.demo ? (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Live demo
          </a>
        ) : null}
        {project.links.writeup ? (
          <a
            href={project.links.writeup}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Writeup
          </a>
        ) : null}
        {!project.links.repo && !project.links.demo && !project.links.writeup ? (
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {/* PLACEHOLDER: Add Repo / Live Demo Link */}
            Links coming soon
          </span>
        ) : null}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20"
    >
      <SectionHeading
        id="projects"
        eyebrow="Featured work"
        title="Projects"
        description="Systems I built end to end, from schema design to deployment and the dashboards that watch them."
      />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
}

function ExperienceTimeline() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20"
    >
      <SectionHeading id="experience" eyebrow="Career" title="Experience" />
      <ol className="relative space-y-6 border-l border-slate-800 pl-6 sm:pl-8">
        {EXPERIENCE.map((job) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[calc(1.5rem+4.5px)] top-6 h-2 w-2 rounded-full ring-4 ring-slate-950 sm:-left-[calc(2rem+4.5px)] ${
                job.current ? "bg-emerald-400" : "bg-slate-600"
              }`}
            />
            <div className={`${CARD} p-5 sm:p-6`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold tracking-tight text-slate-100 sm:text-lg">
                  {job.role}
                </h3>
                <p className="font-mono text-xs text-slate-500">{job.period}</p>
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm">
                <span className="font-medium text-sky-400">{job.company}</span>
                <span aria-hidden="true" className="text-slate-700">
                  ·
                </span>
                <span className="text-slate-500">{job.location}</span>
              </p>

              <ul className="mt-4 space-y-2">
                {job.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex gap-2.5 text-sm leading-relaxed text-slate-400"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-600"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-slate-800 bg-slate-950/60 px-2 py-0.5 font-mono text-[11px] text-slate-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20"
    >
      <SectionHeading id="skills" eyebrow="Toolkit" title="Technical skills" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {SKILLS.map((group) => {
          const a = ACCENT[group.accent];
          const Icon = group.icon;
          return (
            <div
              key={group.label}
              className={`group ${CARD} p-6 transition-colors hover:border-slate-700`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ring-1 ${a.bg} ${a.ring}`}
                >
                  <Icon className={`h-4 w-4 ${a.text}`} aria-hidden="true" />
                </span>
                <h3 className="text-sm font-semibold tracking-tight text-slate-100">
                  {group.label}
                </h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item}>
                    <span
                      className={`inline-block rounded-md border border-slate-800 bg-slate-950/60 px-2 py-1 font-mono text-[11px] text-slate-300 transition-colors ${a.chip}`}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20"
    >
      <SectionHeading
        id="achievements"
        eyebrow="Signal"
        title="Achievements & credentials"
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className={`${CARD} p-6`}>
          <h3 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-100">
            <Trophy className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            Competitive programming
          </h3>
          <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {RATINGS.map((r) => {
              const tile = (
                <>
                  <dt className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    {r.platform}
                    {r.href ? (
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-slate-600 transition-colors group-hover/tile:text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : null}
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight text-emerald-400">
                    {r.rating}
                  </dd>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                    {r.note}
                  </p>
                </>
              );

              // Linked platforms become anchors; the rest stay plain tiles.
              return r.href ? (
                <a
                  key={r.platform}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${r.platform} profile, rating ${r.rating}`}
                  className="group/tile block rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition-colors hover:border-emerald-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  {tile}
                </a>
              ) : (
                <div
                  key={r.platform}
                  className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"
                >
                  {tile}
                </div>
              );
            })}
          </dl>
          <p className="mt-4 flex items-center gap-2 font-mono text-[11px] text-slate-600">
            <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            Ratings reflect peak performance
          </p>
        </div>

        <div className={`${CARD} p-6`}>
          <h3 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-100">
            <BadgeCheck className="h-4 w-4 text-sky-400" aria-hidden="true" />
            Cloud certifications
          </h3>
          <ul className="mt-5 space-y-3">
            {CERTIFICATIONS.map((c) => (
              <li
                key={c.name}
                className="flex items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4"
              >
                <div>
                  <p className="text-sm font-medium text-slate-100">{c.name}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                    {c.issuer}
                  </p>
                </div>
                {c.href ? (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-xs text-sky-400 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    Verify
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="shrink-0 font-mono text-[11px] text-slate-600">
                    {/* Shown when a cert has no `href` yet. */}
                    No link
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [year, setYear] = useState<number | null>(null);
  // Set on the client to keep server and client markup identical.
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className={`${CARD} p-8 text-center sm:p-12`}>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">
            Let&apos;s build something durable.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Open to Software and AI Engineering roles. The fastest way to reach
            me is email, and I reply to everything.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {PROFILE.email}
            </a>
            <IconLink
              href={PROFILE.links.resume}
              label="Resume"
              icon={FileText}
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-mono text-xs text-slate-600">
            © {year ?? ""} {PROFILE.name}. Built with Next.js & Tailwind CSS.
          </p>
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-md p-2 text-slate-500 transition-colors hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-md p-2 text-slate-500 transition-colors hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="rounded-md p-2 text-slate-500 transition-colors hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================================
   PAGE
   ========================================================================== */

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 antialiased selection:bg-sky-400/20 selection:text-sky-100">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-sky-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to content
      </a>

      {/* Subtle terminal-inspired grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(to_right,rgba(30,41,59,0.4)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,41,59,0.4)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
      />

      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <ExperienceTimeline />
        <Skills />
        <Achievements />
      </main>
      <Footer />
    </div>
  );
}
