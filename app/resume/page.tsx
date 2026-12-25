import type { Metadata } from "next";
import personalData from "@/data/personal.json";
import experienceData from "@/data/experiences.json";
import projectsData from "@/data/projects.json";
import skillsData from "@/data/skills.json";
import educationData from "@/data/education.json";
import certificationsData from "@/data/certifications.json";
import {
  Certification,
  Education,
  Experience,
  PersonalInfo,
  Project,
  Skill,
} from "@/types/types";
import DateRange from "@/components/DateRange";
import { SITE_URL } from "@/lib/site";
import "./resume.css";

/**
 * Source of the resume PDF. `npm run resume` prints this page, so it is
 * kept out of the nav and out of search results.
 */
export const metadata: Metadata = {
  title: "Resume",
  robots: { index: false },
};

const personal = personalData as PersonalInfo;
const experience = experienceData as Experience[];
const projects = projectsData as Project[];
const skills = skillsData as Skill;
const education = educationData as Education[];
const certifications = certificationsData as Certification[];

/** "https://github.com/x/" → "github.com/x", so links still read on paper. */
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function A({ href, children }: React.PropsWithChildren<{ href: string }>) {
  return (
    <a href={href} className="underline decoration-border underline-offset-2">
      {children}
    </a>
  );
}

function Block({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return (
    <section className="mt-5">
      <h2 className="border-b border-border pb-1 text-sm font-semibold">{title}</h2>
      <div className="mt-2.5">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-0.5 list-disc pl-4 marker:text-subtle-foreground">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const meta = "font-mono text-xs text-subtle-foreground";
const row = "flex flex-wrap items-baseline justify-between gap-x-4";

export default function ResumePage() {
  return (
    <article className="resume text-sm">
      <header>
        <h1 className="text-title font-semibold tracking-[-0.02em]">{personal.name}</h1>
        <p className="mt-1 text-base">
          {personal.role}, {personal.location}
        </p>
        <ul className="mt-1.5 flex flex-wrap gap-x-4 text-muted-foreground">
          <li>
            <A href={`mailto:${personal.email}`}>{personal.email}</A>
          </li>
          {[SITE_URL, ...personal.links.map((l) => l.url)].map((url) => (
            <li key={url}>
              <A href={url}>{bare(url)}</A>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-pretty">{personal.summary}</p>
      </header>

      <Block title="Experience">
        <div className="space-y-4">
          {experience.map((exp) => (
            <section key={`${exp.company}-${exp.start_date}`}>
              <div className="resume-entry">
                <div className={row}>
                  <h3 className="text-base font-semibold">
                    {exp.role}, {exp.company}
                  </h3>
                  <p className={meta}>
                    {exp.location} · <DateRange start={exp.start_date} end={exp.end_date} />
                  </p>
                </div>
                {exp.impact && <p className="mt-1 text-pretty">{exp.impact}</p>}
              </div>
              {exp.projects.map((p) => (
                <div key={p.name} className="resume-entry mt-2">
                  <h4 className="font-medium">{p.name}</h4>
                  {p.highlights && <Bullets items={p.highlights} />}
                  {p.tech_stack && <p className={`mt-0.5 ${meta}`}>{p.tech_stack.join(" · ")}</p>}
                </div>
              ))}
            </section>
          ))}
        </div>
      </Block>

      <Block title="Projects">
        <div className="space-y-3">
          {projects.map((p) => (
            <div key={p.name} className="resume-entry">
              <div className={row}>
                <h3 className="font-medium">{p.name}</h3>
                {p.links?.[0] && (
                  <p className={meta}>
                    <A href={p.links[0].url}>{bare(p.links[0].url)}</A>
                  </p>
                )}
              </div>
              <p className="text-pretty">{p.description}</p>
              {p.highlights && <Bullets items={p.highlights} />}
              {p.tags && <p className={`mt-0.5 ${meta}`}>{p.tags.join(" · ")}</p>}
            </div>
          ))}
        </div>
      </Block>

      <Block title="Skills">
        <dl className="space-y-0.5">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="resume-entry grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3">
              <dt className="text-muted-foreground">{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title="Education">
        <ul className="space-y-1">
          {education.map((e) => (
            <li key={e.degree} className={`resume-entry ${row}`}>
              <span>
                <span className="font-medium">{e.degree}</span>, {e.institution}, {e.location}
              </span>
              <span className={meta}>{e.year}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Certifications">
        <ul className="space-y-1">
          {certifications.map((c) => (
            <li key={c.id} className={`resume-entry ${row}`}>
              <span>
                <span className="font-medium">{c.name}</span>, {c.provider}
              </span>
              <span className={meta}>ID {c.id}</span>
            </li>
          ))}
        </ul>
      </Block>
    </article>
  );
}
