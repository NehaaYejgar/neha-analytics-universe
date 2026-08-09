import type { Leadership } from "./types";

export const leadership: Leadership[] = [
  {
    id: "womens-representative",
    title: "Women’s Representative",
    context: "Represented women students during college for an editable period of approximately two to three years.",
    activities: ["Represented student perspectives.", "Organized awareness activities.", "Coordinated with students and leadership.", "Supported women’s health and empowerment initiatives.", "Planned events and public communication."],
    impact: ["Increased participation in awareness initiatives.", "Helped create space for women’s health conversations.", "Strengthened leadership, public speaking, and event-management skills."],
  },
  {
    id: "health-awareness",
    title: "Women’s Health Awareness",
    context: "Volunteer awareness and outreach work—not medical practice or medical advice.",
    activities: ["Menstrual health awareness.", "Women’s health education support.", "Campaign planning and community outreach.", "Marketing, communication, and event coordination."],
    impact: ["Supported accessible awareness conversations.", "Helped coordinate community-facing education activities."],
  },
  {
    id: "rotaract",
    title: "Rotaract & Community Service",
    context: "Community initiatives centered on teamwork, service, and public engagement.",
    activities: ["Volunteer coordination.", "Event management.", "Public engagement.", "Community teamwork and social responsibility."],
    impact: ["Contributed to organized community initiatives.", "Built practical coordination and service leadership experience."],
  },
  {
    id: "traffic-awareness",
    title: "Traffic Rules Awareness",
    context: "A public-awareness effort focused on safer traffic behavior.",
    activities: ["Traffic safety communication.", "Community outreach.", "Volunteer participation.", "Public-awareness campaign support."],
    impact: ["Helped carry clear traffic-safety messages into the community."],
  },
  {
    id: "community-dreams-leadership",
    title: "Community Dreams Foundation",
    context: "A current volunteer role connecting community contribution with business analysis and project coordination.",
    activities: ["Business analysis.", "Reporting and dashboards.", "Process improvement.", "Risk and dependency tracking.", "Project coordination."],
    impact: ["Improved visibility and structure around nonprofit project work."],
    crossLink: "community-dreams",
  },
];
