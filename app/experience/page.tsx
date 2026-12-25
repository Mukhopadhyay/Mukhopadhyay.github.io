import type { Metadata } from "next";
import experienceData from "@/data/experiences.json";
import skillsData from "@/data/skills.json";
import educationData from "@/data/education.json";
import { Education, Experience, Skill } from "@/types/types";
import ExperienceCard from "@/components/ExperienceCard";
import Section from "@/components/Section";
import { careerStart } from "@/lib/experience";
import { formatMonth } from "@/lib/format";
import { enterAt } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "ML Engineer at Infosys, building an enterprise agent harness. Before that: LLM agents that save 16–20 hours a week, 75% more accurate delivery ETAs and real-time dispatch.",
};

const experience = experienceData as Experience[];
const skills = skillsData as Skill;
const education = educationData as Education[];

export default function ExperiencePage() {
  return (
    <div className="flex flex-col gap-12 md:gap-14">
      <header className="enter">
        <h1 className="text-title font-semibold tracking-[-0.02em]">Experience</h1>
        <p className="mt-3 max-w-[60ch] text-muted-foreground">
          What I&apos;m building now, and what I&apos;ve delivered since{" "}
          {formatMonth(careerStart(experience))}.
        </p>
      </header>

      <ol className="enter divide-y divide-border border-b border-border" style={enterAt(1)}>
        {experience.map((exp) => (
          <li key={`${exp.company}-${exp.start_date}`} className="py-10 first:pt-0">
            <ExperienceCard exp={exp} />
          </li>
        ))}
      </ol>

      <Section id="skills" title="Skills" className="enter" style={enterAt(2)}>
        <dl className="space-y-3 text-[0.9375rem] sm:space-y-2">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="sm:grid sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4">
              <dt className="font-mono text-meta text-subtle-foreground sm:pt-0.5">{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" title="Education" className="enter" style={enterAt(3)}>
        <ul className="divide-y divide-border">
          {education.map((e) => (
            <li key={e.degree} className="py-4 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                <h3 className="font-medium">{e.degree}</h3>
                <p className="font-mono text-meta text-subtle-foreground">{e.year}</p>
              </div>
              <p className="text-sm text-muted-foreground">
                {e.institution}, {e.location}
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
