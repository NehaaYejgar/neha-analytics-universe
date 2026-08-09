import type { Metadata, Viewport } from "next";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";
import "./atlas-sections.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Neha Yejgar | Business Intelligence, Data & Business Analysis",
    template: "%s | Neha Yejgar",
  },
  description:
    "Neha Yejgar works across business intelligence, data analytics, and business analysis to turn complex information into clear, useful decisions.",
  keywords: [
    "Neha Yejgar",
    "Business Intelligence",
    "Data Analyst",
    "Business Analyst",
    "Project Management",
    "Power BI",
    "SQL",
    "Python",
  ],
  authors: [{ name: "Neha Yejgar" }],
  creator: "Neha Yejgar",
  openGraph: {
    title: "Neha Yejgar — Curious about the question. Serious about finding the answer.",
    description:
      "Business intelligence, data analytics, and business analysis shaped into clear, useful decisions.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neha Yejgar | Business Intelligence, Data & Business Analysis",
    description: "Curious about the question. Serious about finding the answer.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F2EB",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
