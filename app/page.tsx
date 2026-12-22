import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { CareerChart } from "./components/career-chart";
import { Nav } from "./components/nav";
import { WaitChart } from "./components/wait-chart";
import callpulse from "./images/callpulse.png";
import {
  ABOUT, CALLPULSE, CERTIFICATIONS, COUPA, FACTS, JOB_BROKER, MORE_PROJECTS,
  OTHER_ROLES, PROFILE, RATINGS, SKILLS,
} from "./content";

const SHELL = "mx-auto max-w-7xl px-5 sm:px-8";
const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" };

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={`${id}-heading`} className="wide text-4xl leading-none sm:text-6xl">
      {children}
    </h2>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-field text-on-field">
      <div className={`${SHELL} pb-10 pt-10 sm:pb-14 sm:pt-16`}>
        <h1 className="wide -ml-[0.05em] text-[clamp(3.1rem,11.2vw,9.25rem)] leading-[1.02] sm:leading-[0.88]">{PROFILE.name}</h1>

        <div className="mt-8 grid gap-6 sm:mt-10 lg:grid-cols-2 lg:gap-16">
          <p className="max-w-xl text-2xl font-semibold leading-tight sm:text-3xl">
            {PROFILE.role}. {PROFILE.tagline}
          </p>
          <div>
            <p className="max-w-xl text-lg leading-relaxed">{PROFILE.positioning}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-4 text-lg sm:gap-x-6 font-semibold">
              {/* Opens in a new tab so the site stays open behind the PDF. */}
              <a href={PROFILE.resume} {...NEW_TAB} className="bg-on-field px-4 py-3 text-field hover:bg-bar hover:text-on-bar sm:px-5">
                Resume
              </a>
              <a href={`mailto:${PROFILE.email}`} className="link py-2">Email</a>
              <a href={PROFILE.github} {...NEW_TAB} className="link py-2">GitHub</a>
              <a href={PROFILE.linkedin} {...NEW_TAB} className="link py-2">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          <CareerChart />
        </div>
      </div>
    </section>
  );
}

function About() {
  const [lead, ...rest] = ABOUT;
  return (
    <section id="about" aria-labelledby="about-heading" className={`${SHELL} py-16 sm:py-24`}>
      <h2 id="about-heading" className="sr-only">About</h2>
      <div className="grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
        <div>
          <p className="text-xl font-medium leading-relaxed sm:text-2xl sm:leading-relaxed">{lead}</p>
          {rest.map((p) => (
            <p key={p} className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">{p}</p>
          ))}
        </div>
        <dl className="self-start border-t-2 border-ink">
          {FACTS.map((f) => (
            <div key={f.label} className="border-b border-rule py-4">
              <dt className="text-soft">{f.label}</dt>
              <dd className="mt-0.5 text-lg font-semibold leading-snug">{f.value}</dd>
              {f.detail ? <dd className="mt-0.5 text-soft">{f.detail}</dd> : null}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className={`${SHELL} pb-20 sm:pb-28`}>
      <Heading id="experience">Experience</Heading>

      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 sm:mt-14">
        <h3 className="text-2xl font-bold">{COUPA.role}, {COUPA.company}</h3>
        <p className="text-lg text-soft">{COUPA.period}. {COUPA.location}</p>
      </div>
      <ul className="mt-4 border-t-2 border-ink">
        {COUPA.results.map((r) => (
          <li
            key={r.figure}
            className="grid gap-x-10 gap-y-2 border-b border-rule py-5 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1.25fr)] md:items-baseline"
          >
            <p className="wide text-3xl leading-none sm:text-[2.6rem]">{r.figure}</p>
            <p className="text-lg font-semibold leading-snug">{r.what}</p>
            <p className="text-lg leading-snug text-soft">{r.how}</p>
          </li>
        ))}
      </ul>

      <div className="mt-16 grid gap-12 lg:grid-cols-3 lg:gap-10">
        {OTHER_ROLES.map((job) => (
          <article key={job.role} className="border-t-2 border-ink pt-4">
            <h3 className="text-xl font-bold leading-snug">{job.role}</h3>
            <p className="mt-1 font-semibold">{job.company}</p>
            <p className="text-soft">{job.period}. {job.location}</p>
            <ul className="mt-4 space-y-3 leading-relaxed text-soft">
              {job.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectText({ project }: { project: typeof CALLPULSE }) {
  return (
    <div>
      <h3 className="wide text-3xl leading-none sm:text-4xl">{project.title}</h3>
      <p className="mt-4 text-xl font-medium leading-snug">{project.blurb}</p>
      <ul className="mt-5 space-y-3 leading-relaxed text-soft">
        {project.highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>
      <p className="mt-5 font-medium">{project.stack.join(", ")}</p>
      <p className="mt-5 flex flex-wrap gap-x-7 gap-y-3 text-lg font-semibold text-track">
        {project.links.map((l) => (
          <a key={l.href} href={l.href} {...NEW_TAB} className="link inline-flex items-center gap-1 py-1">
            {l.label}
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </a>
        ))}
      </p>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-mist py-20 sm:py-28">
      <div className={SHELL}>
        <Heading id="projects">Projects</Heading>

        <article className="mt-10 grid items-center gap-10 sm:mt-14 lg:grid-cols-[1fr_1.45fr] lg:gap-14">
          <ProjectText project={CALLPULSE} />
          {/* On phones the screenshot is enlarged and cropped so it stays readable. */}
          <div className="overflow-hidden border-2 border-ink bg-white max-lg:order-first">
            <Image
              src={callpulse}
              alt="CallPulse dashboard showing call counts, average wait, service level, waiting callers, agent status, and recent calls"
              sizes="(min-width: 1024px) 720px, 200vw"
              className="w-[200%] max-w-none sm:w-full"
            />
          </div>
        </article>

        <article className="mt-20 grid items-center gap-10 sm:mt-28 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          <WaitChart />
          <ProjectText project={JOB_BROKER} />
        </article>

        <div className="mt-20 grid gap-12 sm:mt-28 lg:grid-cols-2 lg:gap-14">
          {MORE_PROJECTS.map((p) => (
            <article key={p.title} className="border-t-2 border-ink pt-5">
              <h3 className="text-2xl font-bold leading-tight">{p.title}</h3>
              <p className="mt-3 text-lg font-medium leading-snug">{p.blurb}</p>
              <p className="mt-3 leading-relaxed text-soft">{p.detail}</p>
              <p className="mt-4 font-medium">{p.stack.join(", ")}</p>
              {p.link ? (
                <a href={p.link.href} {...NEW_TAB} className="link mt-4 inline-flex items-center gap-1 py-1 text-lg font-semibold text-track">
                  {p.link.label}
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-4 py-1 text-lg text-soft">Links coming soon</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className={`${SHELL} py-20 sm:py-28`}>
      <Heading id="skills">Skills</Heading>
      <dl className="mt-10 border-t-2 border-ink sm:mt-14">
        {SKILLS.map((g) => (
          <div key={g.label} className="grid gap-x-10 gap-y-2 border-b border-rule py-6 lg:grid-cols-[1fr_2.4fr]">
            <dt className="text-xl font-bold">{g.label}</dt>
            <dd className="text-lg leading-relaxed text-soft">{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Credentials() {
  return (
    <section id="credentials" aria-labelledby="credentials-heading" className={`${SHELL} pb-20 sm:pb-28`}>
      <Heading id="credentials">Credentials</Heading>
      <div className="mt-10 grid gap-14 sm:mt-14 lg:grid-cols-2 lg:gap-14">
        <div>
          <h3 className="text-xl font-bold">Peak competitive programming ratings</h3>
          <ul className="mt-4 border-t-2 border-ink">
            {RATINGS.map((r) => (
              <li key={r.platform} className="flex items-baseline justify-between gap-4 border-b border-rule py-4">
                <span className="text-lg">
                  {r.href ? (
                    <a href={r.href} {...NEW_TAB} className="link font-semibold text-track">{r.platform}</a>
                  ) : (
                    <span className="font-semibold">{r.platform}</span>
                  )}
                  <span className="ml-3 text-soft">{r.note}</span>
                </span>
                <span className="wide text-3xl leading-none tabular-nums sm:text-4xl">{r.rating}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold">Cloud certifications</h3>
          <ul className="mt-4 border-t-2 border-ink">
            {CERTIFICATIONS.map((c) => (
              <li key={c.name} className="flex items-baseline justify-between gap-4 border-b border-rule py-4 text-lg">
                <span>
                  <span className="block font-semibold leading-snug">{c.name}</span>
                  <span className="text-soft">{c.issued}</span>
                </span>
                <a href={c.href} {...NEW_TAB} aria-label={`Verify ${c.name}`} className="link shrink-0 font-semibold text-track">
                  Verify
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-field text-on-field">
      <div className={`${SHELL} py-16 sm:py-24`}>
        <h2 className="wide max-w-4xl text-4xl leading-none sm:text-6xl">
          Hiring for a software or AI role?
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">
          The fastest way to reach me is email, and I reply to everything.
        </p>
        <a
          href={`mailto:${PROFILE.email}`}
          className="link mt-8 inline-block text-[clamp(1.2rem,5.6vw,2.6rem)] font-semibold leading-tight"
        >
          {PROFILE.email}
        </a>
        <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 text-lg font-semibold">
          <a
            href={PROFILE.resume}
            download={PROFILE.resumeFilename}
            className="inline-flex items-center gap-2 bg-on-field px-5 py-3 text-field hover:bg-bar hover:text-on-bar"
          >
            <Download className="size-5" aria-hidden="true" />
            Download resume
          </a>
          <a href={PROFILE.github} {...NEW_TAB} className="link py-2">GitHub</a>
          <a href={PROFILE.linkedin} {...NEW_TAB} className="link py-2">LinkedIn</a>
        </div>
        <p className="mt-14 text-on-field/70">© {new Date().getFullYear()} {PROFILE.name}</p>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Credentials />
      </main>
      <Footer />
    </>
  );
}
