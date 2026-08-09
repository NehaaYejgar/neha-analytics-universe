export type ImpactType = "measured" | "operational" | "demonstrated";

export type ImpactCategory =
  | "Time saved"
  | "Data quality"
  | "Reporting accuracy"
  | "Automation"
  | "Decision support"
  | "Stakeholder value"
  | "Process improvement"
  | "Risk reduction";

export type Impact = {
  type: ImpactType;
  text: string;
  category: ImpactCategory;
};

export type ExperienceRole = {
  title: string;
  dates?: string;
  context: string;
  responsibilities: string[];
  tools: string[];
  impacts: Impact[];
};

export type Initiative = {
  title: string;
  challenge: string;
  approach: string[];
  impact: string[];
  tools: string[];
};

export type Experience = {
  id: string;
  organization: string;
  shortName: string;
  role: string;
  dates: string;
  location?: string;
  department?: string;
  industry: string;
  context: string;
  challenge: string;
  responsibilities: string[];
  tools: string[];
  impacts: Impact[];
  learning: string;
  roles?: ExperienceRole[];
  initiatives?: Initiative[];
};

export type Project = {
  id: string;
  title: string;
  kicker: string;
  industry: string;
  status: "Portfolio" | "Academic";
  challenge: string;
  objective: string;
  role: string;
  inputs: string[];
  approach: string[];
  tools: string[];
  solution: string;
  impact: Impact;
  challenges: string[];
  lessons: string[];
  businessView: string[];
  technicalView: string[];
  metrics?: { label: string; value: string }[];
  demoUrl?: string;
  repositoryUrl?: string;
  ethicalNote?: string;
};

export type SkillDomain = {
  id: string;
  title: string;
  description: string;
  skills: string[];
};

export type Education = {
  id: string;
  institution: string;
  degree: string;
  school?: string;
  dates?: string;
  coursework?: string[];
  learning: string[];
};

export type Leadership = {
  id: string;
  title: string;
  context: string;
  activities: string[];
  impact: string[];
  crossLink?: string;
};

export type Certification = {
  title: string;
  category: string;
  status: "Completed" | "In Progress" | "Planned";
  issuer?: string;
  date?: string;
  credentialUrl?: string;
  skills: string[];
};
