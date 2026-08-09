import type { Certification } from "./types";

export const certifications: Certification[] = [
  { title: "Excel for FP&A", category: "Business & Finance", status: "Completed", skills: ["Excel", "Financial analysis"] },
  { title: "Financial Accounting", category: "Business & Finance", status: "Completed", skills: ["Accounting", "Business fundamentals"] },
  { title: "HR Analytics", category: "Analytics", status: "Completed", skills: ["HR analytics", "Data storytelling"] },
  { title: "Reinforcement Learning", category: "AI & Machine Learning", status: "Completed", skills: ["Machine learning", "Python"] },
  { title: "Deep Learning with PyTorch", category: "AI & Machine Learning", status: "Completed", skills: ["PyTorch", "Deep learning"] },
  { title: "Machine Learning", category: "AI & Machine Learning", status: "Completed", skills: ["Modeling", "Validation"] },
  { title: "Microeconomics", category: "Business & Finance", status: "Completed", skills: ["Economics", "Decision-making"] },
  { title: "Business Communication", category: "Business & Finance", status: "Completed", skills: ["Communication", "Stakeholder alignment"] },
  { title: "Agile Project Management with Jira", category: "Project Management", status: "Completed", skills: ["Agile", "Jira"] },
  { title: "CMMS Change Management", category: "Project Management", status: "Completed", skills: ["Change management", "Process improvement"] },
  { title: "Snowflake Coursework", category: "Analytics", status: "Completed", skills: ["Snowflake", "Data platforms"] },
  { title: "Microsoft PL-300", category: "In Progress", status: "In Progress", issuer: "Microsoft", skills: ["Power BI", "Data modeling"] },
  { title: "PMP", category: "In Progress", status: "In Progress", issuer: "Project Management Institute", skills: ["Project management", "Risk management"] },
  { title: "AWS Cloud Practitioner", category: "In Progress", status: "Planned", issuer: "AWS", skills: ["Cloud foundations"] },
];
