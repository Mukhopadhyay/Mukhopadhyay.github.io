import { Experience } from "@/types/types";
import DateRange from "./DateRange";

/**
 * One job in full: dates and city in the left metadata column, then role,
 * impact line and every project with its results and stack.
 */
export default function ExperienceCard({ exp }: { exp: Experience }) {
  const city = exp.location.split(",")[0];

  return (
    <article className="grid gap-1 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-8">
      <p className="font-mono text-meta text-subtle-foreground md:pt-1">
        <DateRange start={exp.start_date} end={exp.end_date} />
        <span aria-hidden className="mx-2 md:hidden">·</span>
        <span className="md:mt-1 md:block">{city}</span>
      </p>

      <div className="min-w-0">
        <h2 className="text-lead font-semibold tracking-[-0.01em]">{exp.company}</h2>
        <p className="text-sm text-muted-foreground">{exp.role}</p>
        {exp.impact && <p className="mt-3 text-pretty">{exp.impact}</p>}

        <ul className="mt-5 divide-y divide-border border-t border-border">
          {exp.projects.map((project) => (
            <li key={project.name} className="py-5 last:pb-0">
              <h3 className="font-medium">{project.name}</h3>
              {project.highlights && project.highlights.length > 0 && (
                <ul className="mt-2 space-y-1 text-[0.9375rem]">
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      className="relative pl-4 text-pretty before:absolute before:left-0 before:text-subtle-foreground before:content-['–']"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              )}
              {project.tech_stack && project.tech_stack.length > 0 && (
                <p className="mt-3 font-mono text-meta text-subtle-foreground">
                  <span className="sr-only">Stack: </span>
                  {project.tech_stack.join(" · ")}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
