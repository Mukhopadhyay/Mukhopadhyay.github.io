# mukhopadhyay.is-a.dev

My portfolio. It's a Next.js static export, deployed to GitHub Pages on every push to `master`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npm run lint
```

This Next.js version has breaking changes, so read `AGENTS.md` before changing code.

## Where each fact lives

Every page and the resume PDF read the same files, so change a fact once.

| What | File |
| --- | --- |
| Name, role, city, email, links, summary | `data/personal.json` |
| Jobs, dates, impact lines, results, stacks | `data/experiences.json` |
| Projects | `data/projects.json` |
| Datasets | `data/datasets.json` |
| Skills | `data/skills.json` |
| Education | `data/education.json` |
| Certifications (resume only) | `data/certifications.json` |
| Books | `content/reading.ts` |
| Blog posts | `blogs/*.md` |
| Synapse promo text | `lib/synapse.ts` |

- **Order:** jobs appear in file order, newest first. Put the result first in each project's highlights.
- **Current job:** set `end_date` to `"Present"`. When the job changes, also update `role` in `data/personal.json` and the description in `app/experience/page.tsx`.
- **Years of experience:** worked out from the earliest `start_date` when the site is built.
- **Home page projects:** set `"featured": true`. Synapse has its own card there.
- **Draft posts:** add `draft: true` to the frontmatter. The post keeps its URL but leaves every list. With nothing published, the Blog links are hidden.

## Regenerate the resume

```bash
npm run resume
```

This builds the site and prints `/resume` to `public/Resume-Pranesh.M.pdf` using the Chrome installed on your machine. It stops if the result is longer than two pages. Run it after changing anything in `data/`, and commit the PDF. Deploys don't regenerate it.
