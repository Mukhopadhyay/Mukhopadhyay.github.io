// Personal
export type PersonalInfo = {
  name: string;
  /** GitHub-style username, e.g. "Mukhopadhyay". */
  username: string;
  /** One-line role shown under the name, e.g. "ML Engineer at Infosys". */
  role: string;
  location: string;
  email: string;
  links: Link[];
  summary: string;
};

export type ProjectType = "app" | "library" | "dataset" | "tool";
export type ProjectStatus = "active" | "maintained" | "archived";

// Experiences
export interface Project {
  name: string;
  description?: string;
  /** Kind of thing, used by the type filter on /projects. */
  type?: ProjectType;
  status?: ProjectStatus;
  /** Shown in Projects on the home page, in file order. */
  featured?: boolean;
  /** Year shown in the row and used for sorting when `date` is missing. */
  year?: number;
  /** Stack tags. The stack filter on /projects is built from these. */
  tags?: string[];
  /** Used by projects nested under an experience. */
  tech_stack?: string[];
  highlights?: string[];
  links?: Link[];
  /** Full release date (YYYY-MM-DD), for sorting within a year. */
  date?: string;
  /**
   * Optional outcome signals, e.g. { "label": "PyPI downloads / month", "value": "1.2k" }.
   * Entries with an empty value are kept as placeholders and not rendered.
   */
  metrics?: Metric[];
}

export type Metric = {
  label: string;
  value: string;
};

export interface Experience {
  company: string;
  role: string;
  /** "YYYY-MM". */
  start_date: string;
  /** "YYYY-MM", or "Present" for the current job. */
  end_date: string;
  location: string;
  /** One impact line, shown on the home page, /experience and /resume. */
  impact?: string;
  projects: Project[];
}

// Projects
export type Link = {
  // type: "github" | "docs" | "pypi" | "kaggle" | "linkedin";
  type: string;
  url: string;
};

// export type Projects = {
//   name: string;
//   description: string;
//   tech_stack: string[];
//   highlights: string[];
//   links: Link[];
// };

// Education
export type Education = {
  institution: string;
  degree: string;
  year: string;
  location: string;
};

// Certifications
export type Certification = {
  name: string;
  provider: string;
  id: string;
};

// Skills
export type Skill = {
  Languages: string[];
  Backend: string[];
  DevOps: string[];
  Databases: string[];
  ML: string[];
  MLOps: string[];
  LLM: string[];
};
