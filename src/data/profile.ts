import type { ImpactCategory } from "./types";

export const profile = {
  name: "Neha A. Yejgar",
  initials: "NY",
  role: "Business, Data & BI Analyst",
  location: "San Antonio, Texas",
  headline: "Turning business data into decisions that matter.",
  summary:
    "I’m a business, data, and BI analyst with experience across consulting, FP&A, transportation analytics, nonprofit work, quality assurance, and process improvement. I use data, technology, and business thinking to improve reporting, validate information, automate repetitive work, and help teams make more confident decisions.",
  skillsLine: "SQL · Python · Power BI · Excel · Business Analysis · Project Management · QA",
  contact: {
    // Add real values here. Empty values stay hidden in the public interface.
    email: "nehaayejgar@gmail.com",
    phone: { public: false },
    linkedin: "https://www.linkedin.com/in/neha-yejgar",
    github: "https://github.com/NehaaYejgar",
    resumeUrl: "/resume/neha-yejgar-resume.pdf",
    resumeAvailable: false,
  },
};

export const aboutParagraphs = [
  "I enjoy working at the intersection of business and technology. My career began with software testing and application support, where I learned how important accuracy, reliability, and structured problem-solving are. Over time, I became increasingly interested in the business questions behind the systems and data I was working with.",
  "That curiosity led me toward data analytics, business intelligence, financial analysis, process improvement, and business analysis. Since then, I’ve worked with large datasets, executive dashboards, reporting automation, data validation, KPI development, stakeholder requirements, and cross-functional projects.",
  "What I enjoy most is taking a problem that initially feels unclear, organizing it, understanding the data behind it, and creating something people can actually use.",
];

export const impactMetrics: {
  value: string;
  label: string;
  detail: string;
  source: string;
  category: ImpactCategory;
}[] = [
  { value: "5M+", label: "records handled", detail: "Analyzed, validated, or processed across enterprise reporting workflows.", source: "Accenture enterprise data analysis", category: "Data quality" },
  { value: "1M+", label: "records integrated", detail: "Processed for a connected churn reporting model spanning multiple source groups.", source: "Equinix Power BI churn dashboard", category: "Automation" },
  { value: "25+", label: "dashboards & reports", detail: "Developed or supported recurring reporting and decision-ready visual products.", source: "Accenture data analyst work", category: "Decision support" },
  { value: "80%", label: "faster reporting", detail: "Approximate reduction in reporting effort for a major churn workflow.", source: "Equinix FP&A reporting", category: "Time saved" },
  { value: "7", label: "source groups connected", detail: "Combined and reconciled for a single executive-facing reporting solution.", source: "Equinix Power BI churn dashboard", category: "Reporting accuracy" },
  { value: "100+", label: "automation scripts", detail: "Created and maintained to improve repeatability across QA workflows.", source: "Accenture QA and automation", category: "Automation" },
  { value: "15K+", label: "transport records", detail: "Cleaned, validated, and explored for transportation safety analysis.", source: "USF Center for Urban Transportation Research", category: "Data quality" },
  { value: "8", label: "industry contexts", detail: "From consulting and FP&A to transportation, nonprofit, sports, e-commerce, and security analytics.", source: "Professional and portfolio work", category: "Stakeholder value" },
];

export const workApproach = [
  ["Understand the business question", "Clarify the decision, who will use the result, and what success looks like."],
  ["Identify users and stakeholders", "Map the people affected, their needs, and the handoffs between them."],
  ["Review the available data", "Trace each source, grain, owner, definition, and practical limitation."],
  ["Validate definitions and quality", "Check completeness, consistency, duplicates, date logic, and source reconciliation."],
  ["Analyze patterns and root causes", "Separate visible symptoms from the process or data issue underneath."],
  ["Build the solution", "Choose the simplest useful dashboard, workflow, model, or analysis for the decision."],
  ["Test and reconcile results", "Compare outputs to trusted references and make edge cases visible."],
  ["Communicate insights clearly", "Explain what changed, why it matters, and what is still uncertain."],
  ["Measure impact and improve", "Look for time saved, trust gained, manual effort removed, and better decisions."],
] as const;

export const valueProps = [
  ["Business mindset", "Starts with the decision—not the dashboard."],
  ["Technical foundation", "SQL, Python, Power BI, Excel, Tableau, validation, automation, and reporting."],
  ["Cross-functional range", "QA, analytics, FP&A, business analysis, project tracking, and stakeholder collaboration."],
  ["Data-quality mindset", "Prioritizes reconciliation, honest interpretation, and clear KPI definitions."],
  ["Clear communication", "Translates technical information into business-friendly language."],
  ["Continuous learning", "Graduate AI and analytics study, certification preparation, and hands-on projects."],
] as const;
