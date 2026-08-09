import type { SkillDomain } from "./types";

export const skillDomains: SkillDomain[] = [
  {
    id: "analytics",
    title: "Data Analytics & BI",
    description: "From source validation to decision-ready reporting.",
    skills: ["SQL", "Python", "Power BI", "Tableau", "Excel", "DAX", "Power Query", "Pandas", "NumPy", "Matplotlib", "SciPy", "Data cleaning", "Data validation", "Exploratory analysis", "KPI reporting", "Dashboard development", "Executive reporting", "Variance analysis", "Forecasting support", "Data reconciliation", "Root-cause analysis", "Data storytelling", "Data modeling", "ETL", "Data warehousing", "Reporting automation", "Statistical analysis", "Machine learning foundations"],
  },
  {
    id: "business-analysis",
    title: "Business Analysis",
    description: "Clarifying needs, processes, rules, and decision context.",
    skills: ["Requirements gathering", "Stakeholder interviews", "Business process analysis", "Process mapping", "Gap analysis", "Current-state analysis", "Future-state analysis", "User stories", "Acceptance criteria", "Functional documentation", "Use cases", "Data requirements", "Workflow analysis", "Change impact analysis", "Process improvement", "Root-cause analysis", "ROI analysis", "Stakeholder management", "Cross-functional communication"],
  },
  {
    id: "project-management",
    title: "Project Management",
    description: "Making progress, risk, and dependencies visible.",
    skills: ["Project planning", "Project tracking", "Risk management", "Dependency tracking", "Deliverable management", "Status reporting", "Agile", "Scrum", "Kanban", "Sprint planning", "Backlog management", "Meeting facilitation", "Stakeholder communication", "Cross-functional collaboration", "Resource coordination", "Jira", "Smartsheet", "Monday.com", "Azure DevOps", "PMP knowledge areas", "Value-stream mapping", "Time-motion analysis", "Lean Six Sigma concepts"],
  },
  {
    id: "qa",
    title: "QA & Test Automation",
    description: "Designing repeatable checks and investigating failure.",
    skills: ["Manual testing", "Automation testing", "Selenium", "UFT", "Functional testing", "Regression testing", "Smoke testing", "Integration testing", "System testing", "SQL validation", "PL/SQL validation", "XML testing", "Test-case design", "Defect reporting", "Defect lifecycle", "Root-cause investigation", "Jira", "GitLab", "Quality assurance", "Data validation"],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Applying transparent models and rules to business problems.",
    skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "Logistic regression", "Random forest", "Computer vision foundations", "Predictive analytics", "Prompt engineering", "AI-assisted analysis", "Workflow automation", "Business applications of AI", "Explainable rule-based systems"],
  },
  {
    id: "platforms",
    title: "Data Platforms",
    description: "Enterprise sources, databases, and reporting ecosystems.",
    skills: ["Oracle", "Snowflake", "Salesforce", "Siebel", "SQL Server", "Oracle PBCS", "Hyperion", "Tableau data sources", "Excel-based data workflows"],
  },
  {
    id: "collaboration",
    title: "Collaboration & Development",
    description: "Tools that support delivery, documentation, and teamwork.",
    skills: ["Jira", "Confluence", "Git", "GitHub", "GitLab", "VS Code", "Jupyter Notebook", "Vercel", "Salesforce", "Smartsheet", "Monday.com", "Lucidchart", "SAP Signavio", "Azure DevOps"],
  },
];

export const featuredSkills = ["SQL", "Python", "Power BI", "Excel", "Data validation", "Business analysis", "Project tracking", "Selenium", "DAX", "Pandas", "Requirements gathering", "Risk management"];
