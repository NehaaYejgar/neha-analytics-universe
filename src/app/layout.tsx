import type { Metadata, Viewport } from "next";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Neha A. Yejgar | Business, Data & BI Analyst",
    template: "%s | Neha A. Yejgar",
  },
  description: "Explore Neha A. Yejgar’s work across business intelligence, FP&A, data analytics, business analysis, QA automation, project management, and AI.",
  keywords: ["Neha A. Yejgar", "Business Analyst", "Data Analyst", "BI Analyst", "Power BI", "SQL", "Python", "FP&A", "San Antonio"],
  authors: [{ name: "Neha A. Yejgar" }],
  creator: "Neha A. Yejgar",
  openGraph: {
    title: "Neha A. Yejgar — Turning business data into decisions that matter.",
    description: "An interactive portfolio of data, business intelligence, quality, and measurable impact.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neha A. Yejgar | Business, Data & BI Analyst",
    description: "Data quality, decision-ready reporting, and business impact across industries.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07101f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
