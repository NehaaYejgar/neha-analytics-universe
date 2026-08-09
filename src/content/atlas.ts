export type ProjectKind = "PORTFOLIO PROJECT" | "ANALYTICS PROJECT" | "INDEPENDENT PROJECT" | "INTERACTIVE PROJECT";

export type ProjectVisualKind = "fan" | "tax" | "cte" | "experiment" | "risk";

export type AtlasProject = {
  slug: string;
  title: string;
  kind: ProjectKind;
  contentKind: "PROJECT" | "INTERACTIVE";
  status: "IN DEVELOPMENT" | "CASE STUDY" | "INTERACTIVE EXPLAINER";
  featured?: boolean;
  visual: ProjectVisualKind;
  summary: string;
  disclosure?: string;
  question?: string;
  whyItMatters?: string;
  data?: string[];
  approach?: string[];
  findings?: string[];
  recommendation?: string;
  impact?: string;
  reflection?: string;
  tools?: string[];
  relatedCapabilities?: string[];
  relatedWork?: string[];
  liveUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
};

export const impactMetrics = [
  {
    value: "~80%",
    label: "less recurring reporting effort",
    source: "Equinix · FP&A Internship",
    detail: "Approximately three hours saved each week on a major churn-reporting workflow.",
  },
  {
    value: "5M+",
    label: "records worked with",
    source: "Accenture",
    detail: "Enterprise data retrieved, validated, reconciled, and prepared for reporting.",
  },
  {
    value: "25+",
    label: "dashboards and reporting solutions",
    source: "Accenture",
    detail: "Decision-ready views and recurring reporting supported across business workflows.",
  },
  {
    value: "100+",
    label: "automation scripts",
    source: "Accenture",
    detail: "Repeatable checks created and maintained across quality-assurance workflows.",
  },
] as const;

export const projects: AtlasProject[] = [
  {
    slug: "austin-fc",
    title: "Austin FC Fan & Ticketing Intelligence",
    kind: "PORTFOLIO PROJECT",
    contentKind: "PROJECT",
    status: "IN DEVELOPMENT",
    featured: true,
    visual: "fan",
    summary:
      "A connected Power BI concept for exploring ticketing, membership, attendance, engagement, marketing, and survey decisions.",
    disclosure: "Independent portfolio work. No affiliation with Austin FC.",
    question:
      "How might a sports organization connect fragmented fan signals to understand retention, attendance, and engagement?",
    whyItMatters:
      "Ticketing, membership, match attendance, marketing, and survey data become more useful when teams can see how the signals relate to one another.",
    data: ["Fans", "Marketing", "Matches", "Membership", "Surveys", "Ticketing", "Measures table"],
    approach: [
      "Defined decision-useful KPIs before designing the views.",
      "Structured a connected model across six subject areas and a dedicated measures table.",
      "Validated relationships, calculation logic, and the boundaries of the sample data.",
      "Designed executive, membership, attendance, ticketing, and engagement views.",
    ],
    findings: [
      "The model is designed to compare member cohorts and reveal where attendance or engagement begins to change.",
      "This case study demonstrates a decision framework; it does not claim production outcomes.",
    ],
    recommendation:
      "Use connected cohort and attendance views to identify where a deeper retention investigation should begin before targeting campaigns.",
    impact:
      "Demonstrates how a governed KPI model can organize fan data around retention and engagement decisions.",
    reflection:
      "A dashboard earns trust when every metric has a clear definition, a known source, and a decision it is meant to support.",
    tools: ["Power BI", "DAX", "Power Query", "SQL", "Data modeling", "KPI design", "Data validation"],
    relatedCapabilities: ["Business Intelligence", "Data Analytics", "Business Analysis"],
    relatedWork: ["cte-explainer", "amazon-promotion"],
  },
  {
    slug: "tax-analytics",
    title: "Tax Impact and U.S. Development Disparities",
    kind: "PORTFOLIO PROJECT",
    contentKind: "PROJECT",
    status: "CASE STUDY",
    visual: "tax",
    summary:
      "Integrated 10+ public datasets into a Power BI analysis of $2B+ in regional tax revenue, identifying 25–30% infrastructure-funding gaps.",
    question:
      "What does regional tax revenue reveal about infrastructure-funding disparities across U.S. development contexts?",
    whyItMatters:
      "Regional revenue totals become more decision-useful when they are considered alongside the infrastructure funding available for development.",
    data: ["10+ public datasets", "$2B+ regional tax revenue"],
    approach: ["Integrated more than 10 public datasets into a connected Power BI analysis."],
    findings: ["Identified infrastructure-funding gaps of approximately 25–30%."],
    impact:
      "Made U.S. development disparities visible across an analysis of more than $2B in regional tax revenue.",
    tools: ["Power BI", "Public data integration"],
    relatedCapabilities: ["Business Intelligence", "Data Analytics"],
    relatedWork: ["austin-fc", "amazon-promotion"],
  },
  {
    slug: "cte-explainer",
    title: "SQL CTE Visual Explainer",
    kind: "INTERACTIVE PROJECT",
    contentKind: "INTERACTIVE",
    status: "INTERACTIVE EXPLAINER",
    visual: "cte",
    summary: "A grocery-store analogy that makes the data flow behind a Common Table Expression visible and memorable.",
    question: "How can a reusable SQL result feel intuitive before a learner has mastered the syntax?",
    whyItMatters:
      "CTEs can feel abstract when they are explained only through code. A consistent mental model makes each step easier to follow.",
    data: ["Store as database", "Shelves as tables", "Matching items as filtered rows", "Cart as CTE", "Checkout as final query"],
    approach: [
      "Mapped every SQL concept to one grocery-store object.",
      "Sequenced the explanation from source tables to reusable result to final query.",
      "Used short captions and restrained motion to reinforce the same model.",
    ],
    findings: ["A single consistent analogy can reduce the distance between SQL syntax and conceptual understanding."],
    impact:
      "Demonstrates how visual explanation can make reusable query logic more approachable for SQL beginners.",
    reflection: "Teaching a technical idea well requires the same discipline as presenting an analysis: sequence, context, and clarity.",
    tools: ["SQL", "HTML", "CSS", "JavaScript", "Accessible interaction design"],
    relatedCapabilities: ["Data Analytics", "Business Analysis", "Quality Assurance"],
    relatedWork: ["austin-fc", "login-risk"],
  },
  {
    slug: "amazon-promotion",
    title: "Amazon Promotion A/B Test",
    kind: "ANALYTICS PROJECT",
    contentKind: "PROJECT",
    status: "CASE STUDY",
    visual: "experiment",
    summary: "A 10% versus 15% promotion comparison framed around GMV, ROAS, conversions, CTR, spend, and uncertainty.",
    question: "Which discount level creates the stronger balance of sales performance and promotion efficiency?",
    whyItMatters:
      "Higher topline sales do not automatically create better promotion economics; revenue, cost, conversion, and uncertainty belong in the same decision.",
    data: ["10% discount group", "15% discount group", "30-day comparison periods", "GMV", "ROAS", "Conversions", "CTR", "Ad spend"],
    approach: [
      "Cleaned and aligned the comparison periods.",
      "Compared revenue and spend without treating topline movement as a conclusion.",
      "Defined a statistical comparison and recommendation framework.",
      "Kept unavailable evidence visibly separate from known data.",
    ],
    findings: [
      "The analysis is structured to compare GMV, ROAS, conversions, CTR, and spend together.",
      "A final public recommendation is intentionally withheld until the supporting evidence is ready to publish.",
    ],
    impact: "Demonstrates a more complete way to evaluate promotion decisions than revenue alone.",
    reflection: "A useful experiment readout explains both what changed and how confident the decision-maker should be.",
    tools: ["Python", "Pandas", "NumPy", "SciPy", "Matplotlib", "Looker Studio"],
    relatedCapabilities: ["Data Analytics", "Business Intelligence", "Business Analysis"],
    relatedWork: ["austin-fc", "login-risk"],
  },
  {
    slug: "login-risk",
    title: "Explainable Login Risk Detection",
    kind: "INDEPENDENT PROJECT",
    contentKind: "PROJECT",
    status: "CASE STUDY",
    visual: "risk",
    summary: "A transparent behavioral-risk framework for suspicious sign-ins, with traceable rules and plain-language explanations.",
    question: "How can suspicious login behavior be flagged without turning the decision into a black box?",
    whyItMatters:
      "Security teams need enough context to investigate quickly, while users need explanations they can understand and act on.",
    data: ["User ID", "Timestamp", "IP address", "User agent", "Optional geolocation", "Authentication method", "Login outcome"],
    approach: [
      "Built rolling behavior profiles for each user.",
      "Evaluated impossible travel, new device, country, time, and location-deviation rules.",
      "Combined fired rules into a risk score.",
      "Produced separate user and administrator explanations.",
    ],
    findings: ["Composable rules make each verdict traceable and easier to review than an unexplained score."],
    recommendation:
      "Use the score to prioritize investigation or step-up authentication, while preserving a human review path for edge cases.",
    impact: "Demonstrates explainable triage logic without claiming production security outcomes.",
    reflection: "Explainability is operational infrastructure, not an annotation added after a model is finished.",
    tools: ["Python", "Behavioral profiling", "Rule-based detection", "Risk scoring", "Data validation"],
    relatedCapabilities: ["Data Analytics", "Quality Assurance", "Business Analysis"],
    relatedWork: ["cte-explainer", "amazon-promotion"],
  },
];

export const thinkingSteps = [
  ["Understand the question", "Clarify the decision, the people using it, and what a useful answer would change."],
  ["Understand the data", "Trace the source, grain, owner, definitions, and practical limits of the evidence."],
  ["Validate", "Check completeness, consistency, duplicates, date logic, and reconciliation before trusting the output."],
  ["Analyze", "Explore patterns and root causes, then choose the simplest method that fits the question."],
  ["Communicate", "Make the conclusion, uncertainty, and next decision easy to understand."],
  ["Measure", "Look for time saved, trust gained, manual effort removed, and better decisions."],
] as const;

export type JourneyEntry = {
  organization: string;
  title: string;
  type: string;
  location: string;
  dates: string;
  summary: string;
  contributions: string[];
  progression?: { title: string; dates: string; note: string }[];
};

export const journeyEntries: JourneyEntry[] = [
  {
    organization: "Community Dreams Foundation",
    title: "Volunteer Business Analyst",
    type: "VOLUNTEER EXPERIENCE",
    location: "United States",
    dates: "February 2026–Present",
    summary: "Supports nonprofit projects through business analysis, reporting, process improvement, and project coordination.",
    contributions: [
      "Tracks risks, deliverables, status, and dependencies across three nonprofit projects.",
      "Creates executive and operational dashboards and reviews project data for quality gaps.",
      "Uses process mapping, time-motion analysis, and ROI thinking to shape recommendations.",
    ],
  },
  {
    organization: "Equinix",
    title: "FP&A Intern — Americas Revenue FP&A",
    type: "INTERNSHIP",
    location: "United States",
    dates: "June 2025–February 2026",
    summary: "Connected fragmented financial and operational data to recurring KPI reporting and executive business reviews.",
    contributions: [
      "Reduced a major churn-reporting workflow by approximately 80%, saving about three hours each week.",
      "Integrated seven source groups and more than one million records in a connected Power BI model.",
      "Supported bookings, churn, pricing, monthly, quarterly, and executive reporting workflows.",
    ],
  },
  {
    organization: "Center for Urban Transportation Research · University of South Florida",
    title: "Data Analyst",
    type: "PART-TIME PAID STUDENT RESEARCH POSITION",
    location: "United States",
    dates: "January 2025–May 2025",
    summary: "Prepared transportation evidence for analysis and made crash patterns easier to explore.",
    contributions: [
      "Analyzed more than 15,000 crash and transportation records and validated more than 10,000 records.",
      "Built Power BI views across roadway, location, driver, and crash variables.",
      "Applied logistic regression and random forest techniques with appropriately qualified interpretation.",
    ],
  },
  {
    organization: "Accenture",
    title: "Data Analyst · Application Development Associate",
    type: "PROFESSIONAL EXPERIENCE",
    location: "Pune, India",
    dates: "2021–2024",
    summary: "Progressed from enterprise application and quality foundations into business data analysis and reporting.",
    contributions: [
      "Worked with more than five million records and supported more than 25 dashboards and reporting solutions.",
      "Used SQL, Python, Power BI, Excel, Oracle, and Siebel across validation, reconciliation, and reporting workflows.",
      "Created and maintained more than 100 automation scripts as part of the quality-assurance foundation—not as a separate job title.",
    ],
    progression: [
      { title: "Data Analyst", dates: "July 2022–July 2024", note: "Reporting, reconciliation, dashboards, and business data analysis." },
      { title: "Application Development Associate", dates: "2021–2022", note: "Enterprise systems, operational data, validation, and automation." },
    ],
  },
  {
    organization: "Eamvey",
    title: "Web Developer Intern",
    type: "INTERNSHIP",
    location: "India",
    dates: "July 2020–August 2020",
    summary: "Contributed to a responsive e-commerce experience and its end-to-end digital shopping workflow.",
    contributions: [
      "Built and improved responsive interfaces.",
      "Supported payment gateway integration, feature testing, and issue resolution.",
    ],
  },
];

export type Capability = {
  id: string;
  title: string;
  positioning: string;
  whatIDo: string[];
  whereUsed: string[];
  relatedWork: { label: string; href: string }[];
  tools: string[];
  evidence?: string;
};

export const capabilities: Capability[] = [
  {
    id: "bi",
    title: "Business Intelligence",
    positioning: "From fragmented sources to a trusted view of the decision.",
    whatIDo: ["KPI definition", "Data modeling", "Dashboard design", "Reporting automation", "Executive storytelling"],
    whereUsed: ["Equinix FP&A reporting", "Accenture enterprise reporting", "Austin FC portfolio case study"],
    relatedWork: [
      { label: "Austin FC Fan & Ticketing Intelligence", href: "/work/austin-fc" },
      { label: "Amazon Promotion A/B Test", href: "/work/amazon-promotion" },
    ],
    tools: ["Power BI", "DAX", "Power Query", "Tableau", "Excel", "SQL"],
    evidence: "25+ dashboards and reporting solutions supported at Accenture; 1M+ records connected for an Equinix churn model.",
  },
  {
    id: "analytics",
    title: "Data Analytics",
    positioning: "Evidence that is cleaned, questioned, and interpreted with care.",
    whatIDo: ["Data cleaning", "Exploratory analysis", "Statistical comparison", "Root-cause analysis", "Decision framing"],
    whereUsed: ["CUTR transportation analysis", "Accenture data workflows", "Independent analytics projects"],
    relatedWork: [
      { label: "Amazon Promotion A/B Test", href: "/work/amazon-promotion" },
      { label: "Explainable Login Risk Detection", href: "/work/login-risk" },
    ],
    tools: ["SQL", "Python", "Pandas", "NumPy", "SciPy", "Matplotlib", "Excel"],
    evidence: "5M+ enterprise records worked with at Accenture; 15K+ transportation records analyzed at CUTR.",
  },
  {
    id: "business-analysis",
    title: "Business Analysis",
    positioning: "Turning an unclear request into a shared, testable understanding.",
    whatIDo: ["Requirements gathering", "Process mapping", "Gap analysis", "User stories", "Acceptance criteria", "Stakeholder alignment"],
    whereUsed: ["Community Dreams Foundation", "Equinix cross-system KPI work", "Portfolio problem framing"],
    relatedWork: [
      { label: "SQL CTE Visual Explainer", href: "/work/cte-explainer" },
      { label: "Austin FC Fan & Ticketing Intelligence", href: "/work/austin-fc" },
    ],
    tools: ["Jira", "Confluence", "Process mapping", "Lucidchart", "Excel", "Stakeholder interviews"],
    evidence: "Current volunteer work applies reporting, process analysis, risk tracking, and requirements thinking across nonprofit projects.",
  },
  {
    id: "project-management",
    title: "Project Management",
    positioning: "A supporting capability for making work, risks, and dependencies visible.",
    whatIDo: ["Project planning", "Status reporting", "Risk tracking", "Dependency mapping", "Meeting facilitation", "Agile coordination"],
    whereUsed: ["Community Dreams Foundation", "Cross-functional reporting delivery", "Graduate coursework"],
    relatedWork: [{ label: "How I Think", href: "/#thinking" }],
    tools: ["Jira", "Smartsheet", "Monday.com", "Azure DevOps", "Kanban", "Scrum"],
    evidence: "Presented as a capability—not as a past job title.",
  },
  {
    id: "qa",
    title: "Quality Assurance",
    positioning: "Before I learned to analyze data, I learned to question it.",
    whatIDo: ["Test-case design", "Regression testing", "Data validation", "Defect investigation", "Automation", "Reconciliation"],
    whereUsed: ["Accenture enterprise systems", "Dashboard validation", "Analytical quality checks"],
    relatedWork: [
      { label: "Explainable Login Risk Detection", href: "/work/login-risk" },
      { label: "SQL CTE Visual Explainer", href: "/work/cte-explainer" },
    ],
    tools: ["Selenium", "UFT", "SQL", "PL/SQL", "Jira", "GitLab"],
    evidence: "100+ automation scripts created and maintained within Accenture quality-assurance workflows.",
  },
];

export const communityWork = [
  {
    title: "Women’s Representative",
    context: "STUDENT LEADERSHIP · INDIA · 2022–2024",
    detail: "Represented student perspectives and helped coordinate women’s health and empowerment activities.",
  },
  {
    title: "Women’s health awareness",
    context: "COMMUNITY SERVICE · INDIA",
    detail: "Supported HPV and menstrual-health awareness with a hospital partner.",
  },
  {
    title: "Traffic awareness",
    context: "COMMUNITY SERVICE · INDIA",
    detail: "Participated in public traffic-safety awareness with Change We Need NGO.",
  },
  {
    title: "Community support",
    context: "COMMUNITY SERVICE · INDIA",
    detail: "Helped distribute books and stationery at a government school, joined two old-age-home visits, and contributed to wall-painting and restoration activities.",
  },
] as const;

export const personalThemes = [
  { word: "EXPLORE", title: "Travel, cultures, history, traditions", detail: "I like seeing how places carry their stories—in architecture, food, rituals, and everyday choices." },
  { word: "CREATE", title: "Drawing", detail: "A quiet practice of observation, patience, and making something by hand." },
  { word: "EXPRESS", title: "Singing", detail: "Something I enjoy for its emotion, presence, and simple joy." },
  { word: "MOVE", title: "Sports and an active life", detail: "Energy, play, and the satisfaction of staying in motion." },
] as const;

export const educationEntries = [
  {
    institution: "University of South Florida",
    school: "Muma College of Business",
    degree: "M.S. in Artificial Intelligence and Business Analytics",
    dates: "August 2024–December 2025",
    coursework: ["Data Visualization", "Project Management", "IT Security and Risk", "Advanced Database Management", "Machine Learning", "AI for Business"],
  },
  {
    institution: "NMIMS",
    degree: "MBA in Marketing",
    dates: "2021–2024",
    coursework: ["Customer understanding", "Business strategy", "Marketing analytics", "Business communication"],
  },
  {
    institution: "Savitribai Phule Pune University",
    degree: "Bachelor of Engineering in Information Technology",
    dates: "2017–2021",
    coursework: ["Programming", "Databases", "Software engineering", "Application development and testing"],
  },
] as const;

export const learningEntries = [
  "Microsoft PL-300 · In progress",
  "PMP · In progress",
  "Excel for FP&A · Completed",
  "Agile Project Management with Jira · Completed",
  "Machine Learning · Completed",
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
