import type { Education } from "./types";

export const education: Education[] = [
  {
    id: "usf",
    institution: "University of South Florida",
    school: "Muma College of Business",
    degree: "M.S. in Artificial Intelligence and Business Analytics",
    coursework: ["Data Visualization", "Project Management", "IT Security and Risk", "Advanced Database Management", "Foundations of Business Analytics", "Machine Learning", "Artificial Intelligence for Business"],
    learning: ["Translate business problems into analytical questions.", "Apply machine learning in business contexts.", "Design clear visualizations and data models.", "Evaluate technology, security, and project risks."],
  },
  {
    id: "nmims",
    institution: "NMIMS",
    degree: "MBA in Marketing",
    dates: "2021–2024",
    learning: ["Customer and market understanding.", "Business strategy and decision-making.", "Marketing analytics and consumer behavior.", "Clear business communication."],
  },
  {
    id: "sppu",
    institution: "Savitribai Phule Pune University",
    degree: "Bachelor of Engineering in Information Technology",
    dates: "2017–2021",
    learning: ["Programming and database fundamentals.", "Software engineering and web development.", "Networking, application development, and testing.", "Structured technical problem-solving."],
  },
];
