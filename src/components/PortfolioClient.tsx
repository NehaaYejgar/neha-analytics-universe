"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  BookOpen,
  ChevronRight,
  CircleDot,
  Database,
  Github,
  GraduationCap,
  HeartHandshake,
  Linkedin,
  Mail,
  MapPin,
  Monitor,
  Network,
  PackageCheck,
  Route,
  ScanFace,
  Send,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Target,
  UsersRound,
  Vote,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { Drawer } from "./Drawer";
import { AnalystWorkspace, CityGateway } from "./HeroExperience";
import { Navigation, type SiteMode } from "./Navigation";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { experiences } from "@/data/experience";
import { journey } from "@/data/journey";
import { leadership } from "@/data/leadership";
import { aboutParagraphs, impactMetrics, profile, valueProps, workApproach } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillDomains } from "@/data/skills";
import type { ImpactType, Project } from "@/data/types";

type Detail =
  | { kind: "experience"; id: string }
  | { kind: "project"; id: string }
  | { kind: "metric"; id: string }
  | { kind: "education"; id: string }
  | { kind: "leadership"; id: string }
  | { kind: "value"; id: string };

const impactLabels: Record<ImpactType, string> = {
  measured: "Measured impact",
  operational: "Operational contribution",
  demonstrated: "Demonstrated potential",
};

const sectionIds = ["home", "experience-preview", "about", "experience", "projects", "skills", "leadership", "education", "contact"];

const evidenceSkills = [
  "SQL",
  "Python",
  "Power BI",
  "Excel",
  "Business Analysis",
  "Project Management",
  "QA",
  "Data Validation",
  "DAX",
  "Requirements",
];

const skillAliases: Record<string, string[]> = {
  "business analysis": ["requirements", "business analysis", "process mapping", "stakeholder", "workflow", "roi analysis"],
  "project management": ["project", "risk", "dependency", "agile", "jira", "coordination"],
  qa: ["qa", "testing", "selenium", "uft", "validation", "defect"],
  requirements: ["requirements", "business analysis", "acceptance criteria", "user stories"],
  "data validation": ["data validation", "reconciliation", "sql validation", "quality assurance"],
};

function skillTerms(skill: string) {
  return [skill, ...(skillAliases[skill.toLowerCase()] ?? [])].map((item) => item.toLowerCase());
}

function matchesSkill(items: string[], skill: string) {
  if (!skill) return true;
  const terms = skillTerms(skill);
  return items.some((item) => terms.some((term) => item.toLowerCase().includes(term) || term.includes(item.toLowerCase())));
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </div>
  );
}

function ImpactBadge({ type }: { type: ImpactType }) {
  return <span className={`impact-badge ${type}`}>{impactLabels[type]}</span>;
}

function scrollToDistrict(target: string) {
  document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function ProjectInterface({ project }: { project: Project }) {
  switch (project.id) {
    case "austin-fc":
      return <div className="project-interface stadium-ui"><span className="stadium-pitch"><i /><i /></span><span className="stadium-score">84%</span><span className="stadium-bars"><i /><i /><i /><i /><i /></span></div>;
    case "sql-cte":
      return <div className="project-interface grocery-ui"><span className="grocery-shelf"><i /><i /><i /><i /><i /><i /></span><ShoppingCart aria-hidden="true" /><code>WITH basket AS</code></div>;
    case "amazon-btp":
      return <div className="project-interface experiment-ui"><span>A/B</span><div><i style={{ height: "54%" }} /><i style={{ height: "78%" }} /></div><small>ROAS · GMV · CVR</small></div>;
    case "login-risk":
      return <div className="project-interface security-ui"><ShieldAlert aria-hidden="true" /><span className="security-radar"><i /><i /><i /></span><small>Risk 72 · review</small></div>;
    case "food-donation":
      return <div className="project-interface dispatch-ui"><Route aria-hidden="true" /><span className="route-line"><i /><i /><i /></span><PackageCheck aria-hidden="true" /></div>;
    case "hr-analytics":
      return <div className="project-interface people-ui"><UsersRound aria-hidden="true" /><span><i /><i /><i /><i /></span><small>Retention view</small></div>;
    case "pain-detection":
      return <div className="project-interface vision-ui"><ScanFace aria-hidden="true" /><span className="scan-line" /><small>Research prototype</small></div>;
    default:
      return <div className="project-interface voting-ui"><Vote aria-hidden="true" /><span><Database aria-hidden="true" /><i /><i /><i /></span><small>Verified transaction</small></div>;
  }
}

function ContactIcon({ type }: { type: "email" | "linkedin" | "github" | "location" }) {
  const Icon = type === "email" ? Mail : type === "linkedin" ? Linkedin : type === "github" ? Github : MapPin;
  return <Icon aria-hidden="true" />;
}

export default function PortfolioClient({ hasHeroImage }: { hasHeroImage: boolean }) {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  const [mode, setMode] = useState<SiteMode>("recruiter");
  const [activeSection, setActiveSection] = useState("home");
  const [detail, setDetail] = useState<Detail | null>(null);
  const [focusedExperience, setFocusedExperience] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("");
  const [industryFilter, setIndustryFilter] = useState("All industries");
  const [certFilter, setCertFilter] = useState("All");
  const [projectView, setProjectView] = useState<"business" | "technical">("business");
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const stored = window.localStorage.getItem("neha-portfolio-mode");
    if (stored !== "recruiter" && stored !== "journey") return;
    const timer = window.setTimeout(() => setMode(stored), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id === "experience-preview" ? "experience" : visible.target.id);
      },
      { rootMargin: "-24% 0px -62% 0px", threshold: [0.05, 0.25, 0.5] },
    );
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const handleModeChange = (nextMode: SiteMode) => {
    setMode(nextMode);
    window.localStorage.setItem("neha-portfolio-mode", nextMode);
  };

  const skillExperience = useMemo(
    () => experiences.filter((experience) => matchesSkill([...experience.tools, ...(experience.roles?.flatMap((role) => role.tools) ?? []), ...(experience.initiatives?.flatMap((initiative) => initiative.tools) ?? [])], selectedSkill)),
    [selectedSkill],
  );
  const skillProjects = useMemo(() => projects.filter((project) => matchesSkill(project.tools, selectedSkill)), [selectedSkill]);
  const skillDomain = skillDomains.find((domain) => matchesSkill([domain.title, ...domain.skills], selectedSkill));
  const industries = useMemo(() => ["All industries", ...Array.from(new Set([...experiences.map((item) => item.industry), ...projects.map((item) => item.industry)]))], []);

  const selectedExperience = detail?.kind === "experience" ? experiences.find((item) => item.id === detail.id) : undefined;
  const selectedProject = detail?.kind === "project" ? projects.find((item) => item.id === detail.id) : undefined;
  const selectedMetric = detail?.kind === "metric" ? impactMetrics.find((item) => item.label === detail.id) : undefined;
  const selectedEducation = detail?.kind === "education" ? education.find((item) => item.id === detail.id) : undefined;
  const selectedLeadership = detail?.kind === "leadership" ? leadership.find((item) => item.id === detail.id) : undefined;
  const selectedValue = detail?.kind === "value" ? valueProps.find(([title]) => title === detail.id) : undefined;

  const drawerTitle = selectedExperience?.organization ?? selectedProject?.title ?? selectedMetric?.label ?? selectedEducation?.institution ?? selectedLeadership?.title ?? selectedValue?.[0] ?? "Details";
  const drawerEyebrow = selectedExperience ? selectedExperience.role : selectedProject ? `${selectedProject.status} case study` : selectedMetric ? "Evidence behind the number" : selectedEducation ? "Education" : selectedLeadership ? "Leadership & community" : "Professional value";

  const openExperience = (id: string) => {
    setFocusedExperience(id);
    window.setTimeout(() => setDetail({ kind: "experience", id }), reduceMotion ? 0 : 180);
  };

  const closeDetail = () => {
    setDetail(null);
    setFocusedExperience("");
  };

  const handleContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT;

    if (endpoint) {
      void fetch(endpoint, { method: "POST", body: form, headers: { Accept: "application/json" } })
        .then((response) => {
          if (!response.ok) throw new Error("Form service error");
          setFormStatus("Message sent. Thank you — I’ll be in touch.");
          formElement.reset();
        })
        .catch(() => setFormStatus("The message could not be sent. Please email me directly."));
      return;
    }

    const subject = encodeURIComponent(String(form.get("subject") ?? "Portfolio inquiry"));
    const body = encodeURIComponent(`Hi Neha,\n\n${String(form.get("message") ?? "")}\n\nFrom: ${String(form.get("name") ?? "")} (${String(form.get("email") ?? "")})`);
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
    setFormStatus("Your email app is opening with the message ready to send.");
  };

  const resumeRequestUrl = `mailto:${profile.contact.email}?subject=${encodeURIComponent("Tailored resume request")}`;

  return (
    <main data-mode={mode}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navigation activeSection={activeSection} mode={mode} onModeChange={handleModeChange} />

      <div id="main-content">
        <section id="home" className="hero flagship-hero section-shell" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <motion.p className="hero-eyebrow" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16, duration: 0.42 }}>
                Business · Data · BI
              </motion.p>
              <h1 id="hero-title">
                <motion.span className="hero-name" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26, duration: 0.5 }}>Neha A. Yejgar</motion.span>
                <motion.span className="hero-headline" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42, duration: 0.58 }}>Turning business data into decisions that matter.</motion.span>
              </h1>
              <motion.p className="hero-summary" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.63, duration: 0.48 }}>
                I work at the intersection of business and technology — using data, analytics, automation, and structured problem-solving to improve reporting, uncover insights, and help teams make more confident decisions.
              </motion.p>
              <motion.p className="hero-skill-line" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.76, duration: 0.42 }}>
                SQL · Python · Power BI · Business Analysis · Project Management
              </motion.p>
              <motion.div className="hero-location" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.82, duration: 0.4 }}>
                <MapPin aria-hidden="true" /> San Antonio, Texas
              </motion.div>
              <motion.div className="hero-actions" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.91, duration: 0.45 }}>
                <a className="button button-primary" href="#experience-preview">Explore My Work <ArrowDownRight aria-hidden="true" /></a>
                {profile.contact.resumeAvailable ? <a className="button" href={profile.contact.resumeUrl}>View Resume</a> : <a className="button" href={resumeRequestUrl}>Request Resume</a>}
                <a className="hero-connect" href="#contact">Connect <ArrowRight aria-hidden="true" /></a>
              </motion.div>
              <motion.div className="hero-impact-line" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.04, duration: 0.45 }} aria-label="Selected impact metrics">
                {[impactMetrics[0], impactMetrics[2], impactMetrics[3]].map((metric) => (
                  <button type="button" key={metric.label} onClick={() => setDetail({ kind: "metric", id: metric.label })}>
                    <strong>{metric.value}</strong><span>{metric.label}</span>
                  </button>
                ))}
              </motion.div>
            </div>

            <div className="hero-visual">
              <AnalystWorkspace
                hasHeroImage={hasHeroImage}
                onNavigate={scrollToDistrict}
                onCoffee={() => setDetail({ kind: "value", id: "Business mindset" })}
              />
            </div>
          </div>
          <a className="hero-scroll-cue" href="#experience-preview"><span>Scroll to explore</span><i aria-hidden="true" /></a>
        </section>

        <CityGateway />

        <section className="impact-section section-shell" aria-labelledby="impact-title">
          <div className="impact-intro">
            <p className="eyebrow">Business impact</p>
            <h2 id="impact-title">The signal before the story.</h2>
            <p>Select any result to see its context and source.</p>
          </div>
          <div className="metrics-rail">
            {impactMetrics.map((metric, index) => (
              <motion.button type="button" className="metric-card" key={metric.label} onClick={() => setDetail({ kind: "metric", id: metric.label })} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: index * 0.03 }}>
                <span className="metric-number">{String(index + 1).padStart(2, "0")}</span>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
                <small>{metric.category}</small>
                <ChevronRight aria-hidden="true" />
              </motion.button>
            ))}
          </div>
        </section>

        <section id="about" className="about-section section-shell" aria-labelledby="about-title">
          <div className="about-grid">
            <div className="about-story">
              <SectionHeading eyebrow="Decision desk" title="Quality thinking, expanded into business impact." />
              <p className="about-lead">{aboutParagraphs[0]}</p>
              <details className="story-reveal">
                <summary>Read the full story <ArrowRight aria-hidden="true" /></summary>
                <div>{aboutParagraphs.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              </details>
            </div>
            <div className="value-console">
              <div className="console-top"><span>Professional operating system</span><CircleDot aria-hidden="true" /></div>
              {valueProps.map(([title, copy], index) => (
                <button type="button" key={title} onClick={() => setDetail({ kind: "value", id: title })}>
                  <span>{String(index + 1).padStart(2, "0")}</span><strong>{title}</strong><small>{copy}</small><ChevronRight aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          <div className="journey-wrap" aria-labelledby="journey-title">
            <div className="journey-title-row"><p className="eyebrow">Career flight path</p><p id="journey-title">Engineering → business, data & BI</p></div>
            <div className="journey-track">
              <div className="journey-line" aria-hidden="true" />
              {journey.map(([title, copy, skill], index) => (
                <article className="journey-stop" key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{copy}</p><small>{skill}</small>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="approach-section section-shell" aria-labelledby="approach-title">
          <div className="approach-layout">
            <SectionHeading eyebrow="The notebook" title="How I approach a business problem" copy="A disciplined operating rhythm connecting the decision, evidence, solution, and user." />
            <div className="approach-grid">
              {workApproach.map(([title, copy], index) => (
                <details className="approach-step" key={title}>
                  <summary><span>{String(index + 1).padStart(2, "0")}</span><strong>{title}</strong><ChevronRight aria-hidden="true" /></summary>
                  <p>{copy}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="experience-section" aria-labelledby="experience-title">
          <div className="section-shell">
            <SectionHeading eyebrow="Professional city" title="Five organizations. One connected decision practice." copy="Choose a building to focus it. Surrounding buildings step back while the strongest evidence opens first." />
            <div className="explorer-bar">
              <div><Network aria-hidden="true" /><span><strong>Evidence explorer</strong><small>Filter the city and project studio together.</small></span></div>
              <div className="chip-scroll">
                {industries.map((industry) => <button type="button" className={industryFilter === industry ? "selected" : ""} key={industry} onClick={() => setIndustryFilter(industry)}>{industry}</button>)}
              </div>
            </div>
            {selectedSkill ? <div className="active-filter-note"><CircleDot aria-hidden="true" /> Evidence connected to <strong>{selectedSkill}</strong><button type="button" onClick={() => setSelectedSkill("")}>Clear</button></div> : null}

            <div className={`city-scene ${focusedExperience ? "has-focus" : ""}`} aria-label="Interactive professional city">
              <div className="city-sky" aria-hidden="true"><i /><i /><i /></div>
              <div className="city-road" aria-hidden="true"><i /><i /><i /></div>
              {experiences.map((experience, index) => {
                const skillMatch = !selectedSkill || skillExperience.some((item) => item.id === experience.id);
                const industryMatch = industryFilter === "All industries" || experience.industry === industryFilter;
                const selected = focusedExperience === experience.id;
                return (
                  <motion.button type="button" key={experience.id} className={`city-building building-${experience.id} ${selected ? "selected" : ""} ${skillMatch && industryMatch ? "matched" : "filtered"}`} onClick={() => openExperience(experience.id)} whileHover={reduceMotion ? undefined : { y: -6 }} aria-label={`Open ${experience.organization} experience details`}>
                    <span className="building-roof" aria-hidden="true" />
                    <span className="building-face" aria-hidden="true">
                      {Array.from({ length: index === 0 ? 18 : 12 }).map((_, windowIndex) => <i key={windowIndex} />)}
                    </span>
                    <span className="building-sign"><small>{experience.industry}</small><strong>{experience.shortName}</strong><span>{experience.role}</span></span>
                    <ArrowRight className="building-arrow" aria-hidden="true" />
                  </motion.button>
                );
              })}
              <div className="city-trees" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            </div>
            <p className="scene-caption"><Sparkles aria-hidden="true" /> The paths show transferable capability—not reporting lines or organizational relationships.</p>
          </div>
        </section>

        <section id="projects" className="projects-section section-shell" aria-labelledby="projects-title">
          <SectionHeading eyebrow="Innovation studio" title="Eight questions. Eight purpose-built interfaces." copy="Every case study opens with the business problem, decision context, and an honestly labeled impact statement." />
          <div className="project-lab">
            {projects.map((project, index) => {
              const skillMatch = !selectedSkill || skillProjects.some((item) => item.id === project.id);
              const industryMatch = industryFilter === "All industries" || project.industry === industryFilter;
              return (
                <motion.article className={`project-pod pod-${project.id} ${skillMatch && industryMatch ? "matched" : "filtered"}`} key={project.id} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: (index % 3) * 0.04 }}>
                  <div className="project-machine"><div className="machine-top"><span>{project.kicker}</span><i /></div><ProjectInterface project={project} /></div>
                  <div className="project-copy">
                    <div className="project-meta"><span>{String(index + 1).padStart(2, "0")}</span><span>{project.status}</span></div>
                    <h3>{project.title}</h3>
                    <p>{project.challenge}</p>
                    <div className="impact-preview"><ImpactBadge type={project.impact.type} /><span>{project.impact.text}</span></div>
                    <div className="tool-row">{project.tools.slice(0, 3).map((tool) => <span key={tool}>{tool}</span>)}</div>
                    <button type="button" className="text-link" onClick={() => { setProjectView("business"); setDetail({ kind: "project", id: project.id }); }}>Open case study <ArrowRight aria-hidden="true" /></button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section id="skills" className="skills-section" aria-labelledby="skills-title">
          <div className="section-shell">
            <SectionHeading eyebrow="Evidence network" title="Skills illuminate where they were used." copy="Select a capability to trace it into professional experience and project work." />
            <div className="skills-layout">
              <div className="skill-constellation" aria-label="Interactive skill constellation">
                <div className="constellation-lines" aria-hidden="true"><i /><i /><i /><i /><i /></div>
                <div className="constellation-core"><Network aria-hidden="true" /><strong>{selectedSkill || "Evidence"}</strong><span>{selectedSkill ? "Connected work" : "Choose a skill"}</span></div>
                {evidenceSkills.map((skill, index) => (
                  <button type="button" key={skill} className={`skill-node node-${index + 1} ${selectedSkill === skill ? "selected" : ""}`} onClick={() => setSelectedSkill(selectedSkill === skill ? "" : skill)}><i /><span>{skill}</span></button>
                ))}
              </div>

              <aside className="skill-inspector" aria-live="polite">
                <p className="eyebrow">Connected evidence</p>
                <h3>{selectedSkill || "Select a node"}</h3>
                {selectedSkill ? (
                  <>
                    <p>{skillDomain?.description ?? "This capability appears across the work below."}</p>
                    <div className="inspector-block"><span>Professional experience · {skillExperience.length}</span>{skillExperience.map((item) => <button type="button" key={item.id} onClick={() => openExperience(item.id)}>{item.shortName}<ChevronRight aria-hidden="true" /></button>)}</div>
                    <div className="inspector-block"><span>Project evidence · {skillProjects.length}</span>{skillProjects.map((item) => <button type="button" key={item.id} onClick={() => setDetail({ kind: "project", id: item.id })}>{item.title}<ChevronRight aria-hidden="true" /></button>)}</div>
                    {skillExperience[0]?.impacts[0] || skillProjects[0]?.impact ? <div className="inspector-outcome"><Target aria-hidden="true" /><span><strong>Evidence example</strong><small>{skillExperience[0]?.impacts[0]?.text ?? skillProjects[0]?.impact.text}</small></span></div> : null}
                  </>
                ) : <p>Each node is mapped to actual tools, responsibilities, and project methods in this portfolio.</p>}
              </aside>
            </div>
            <div className="skill-library">
              {skillDomains.map((domain) => (
                <details key={domain.id} className="skill-domain">
                  <summary><span><strong>{domain.title}</strong><small>{domain.description}</small></span><span>{domain.skills.length}</span></summary>
                  <div className="skill-cloud">{domain.skills.map((skill) => <button type="button" key={skill} className={selectedSkill === skill ? "selected" : ""} onClick={() => setSelectedSkill(skill)}>{skill}</button>)}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="leadership" className="leadership-section section-shell" aria-labelledby="leadership-title">
          <SectionHeading eyebrow="Community district" title="Leadership grounded in service." copy="Representation, awareness, coordination, and mission-driven contribution." />
          <div className="community-street">
            {leadership.map((item, index) => (
              <button type="button" className="community-place" key={item.id} onClick={() => setDetail({ kind: "leadership", id: item.id })}>
                <span className="place-awning" aria-hidden="true" /><span className="place-window" aria-hidden="true"><HeartHandshake /></span>
                <small>District {String(index + 1).padStart(2, "0")}</small><h3>{item.title}</h3><p>{item.context}</p><span className="card-action">View contribution <ArrowRight aria-hidden="true" /></span>
              </button>
            ))}
          </div>
        </section>

        <section id="education" className="education-section" aria-labelledby="education-title">
          <div className="section-shell">
            <SectionHeading eyebrow="Learning campus" title="Business judgment, technical depth, continuous learning." copy="Open a campus building to see how each program shaped the work." />
            <div className="campus-grid">
              {education.map((item, index) => (
                <button type="button" className="campus-building" key={item.id} onClick={() => setDetail({ kind: "education", id: item.id })}>
                  <div className="campus-facade" aria-hidden="true"><span>{Array.from({ length: 6 + index * 2 }).map((_, i) => <i key={i} />)}</span><GraduationCap /></div>
                  {item.dates ? <span>{item.dates}</span> : null}<h3>{item.institution}</h3><p>{item.degree}</p>{item.school ? <small>{item.school}</small> : null}<span className="card-action">Explore learning <ArrowRight aria-hidden="true" /></span>
                </button>
              ))}
            </div>

            <div className="certification-zone">
              <div className="cert-head"><div><p className="eyebrow">Learning archive</p><h3>Courses &amp; certification preparation</h3></div><div className="cert-filters">{["All", "Analytics", "AI & Machine Learning", "Project Management", "Business & Finance", "In Progress"].map((filter) => <button type="button" key={filter} className={certFilter === filter ? "selected" : ""} onClick={() => setCertFilter(filter)}>{filter}</button>)}</div></div>
              <div className="cert-grid">
                {certifications.filter((cert) => certFilter === "All" || cert.category === certFilter).map((cert) => (
                  <article className="cert-card" key={cert.title}>
                    <span className={`status ${cert.status.toLowerCase().replace(" ", "-")}`}>{cert.status}</span><h4>{cert.title}</h4>{cert.issuer ? <p>{cert.issuer}</p> : null}<div className="tool-row">{cert.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <div className="contact-night" aria-hidden="true"><div className="night-window"><div className="night-city">{Array.from({ length: 18 }).map((_, index) => <span key={index} style={{ height: `${20 + ((index * 23) % 74)}px` }} />)}</div></div><div className="night-desk"><i /><i /></div></div>
          <div className="contact-grid section-shell">
            <div>
              <p className="eyebrow">Workspace at night</p>
              <h2 id="contact-title">Let’s turn a business question into something useful.</h2>
              <p>I’m interested in opportunities where analytical thinking, business understanding, data quality, reporting, and cross-functional collaboration solve meaningful problems.</p>
              <div className="contact-list">
                <div><ContactIcon type="location" /><span><small>Location</small>{profile.location}</span></div>
                {profile.contact.email ? <a href={`mailto:${profile.contact.email}`}><ContactIcon type="email" /><span><small>Email</small>{profile.contact.email}</span></a> : null}
                {profile.contact.linkedin ? <a href={profile.contact.linkedin} target="_blank" rel="noreferrer"><ContactIcon type="linkedin" /><span><small>LinkedIn</small>View profile</span></a> : null}
                {profile.contact.github ? <a href={profile.contact.github} target="_blank" rel="noreferrer"><ContactIcon type="github" /><span><small>GitHub</small>View work</span></a> : null}
                {profile.contact.resumeAvailable ? <a href={profile.contact.resumeUrl} download><BookOpen aria-hidden="true" /><span><small>Resume</small>Download resume</span></a> : <a href={resumeRequestUrl}><BookOpen aria-hidden="true" /><span><small>Resume</small>Request a tailored resume</span></a>}
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContact}>
              <div className="form-heading"><span>Start a conversation</span><Send aria-hidden="true" /></div>
              <div className="field-row"><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div>
              <label>Subject<input name="subject" required /></label><label>Message<textarea name="message" rows={5} required /></label>
              <button className="button button-primary" type="submit"><Send aria-hidden="true" /> Send message</button>
              {formStatus ? <p className="form-status" role="status">{formStatus}</p> : null}
            </form>
          </div>
        </section>
      </div>

      <footer className="site-footer section-shell">
        <div><span className="brand-mark">NY</span><span><strong>{profile.name}</strong><small>{profile.role} · {profile.location}</small></span></div>
        <p>Business impact, backed by evidence.</p><span>© {new Date().getFullYear()} {profile.name}</span>
      </footer>

      <Drawer open={Boolean(detail)} title={drawerTitle} eyebrow={drawerEyebrow} onClose={closeDetail}>
        {selectedMetric ? (
          <div className="drawer-stack">
            <div className="drawer-metric"><strong>{selectedMetric.value}</strong><span>{selectedMetric.label}</span></div>
            <div className="detail-card"><p className="eyebrow">Why it matters</p><p>{selectedMetric.detail}</p></div>
            <div className="detail-card"><p className="eyebrow">Evidence source</p><h3>{selectedMetric.source}</h3></div>
            <div className="truth-note"><ShieldCheck aria-hidden="true" /><span><strong>Evidence standard</strong><small>This result is presented as measured because the source record supports it.</small></span></div>
          </div>
        ) : null}

        {selectedExperience ? (
          <div className="drawer-stack">
            <div className="detail-summary"><span>{selectedExperience.dates}</span>{selectedExperience.location ? <span>{selectedExperience.location}</span> : null}{selectedExperience.department ? <span>{selectedExperience.department}</span> : null}</div>
            <div className="experience-impact-strip">{selectedExperience.impacts.slice(0, 4).map((impact) => <div key={impact.text}><ImpactBadge type={impact.type} /><p>{impact.text}</p></div>)}</div>
            <details className="drawer-expander">
              <summary>View full experience details <ChevronRight aria-hidden="true" /></summary>
              <div className="drawer-expanded-content">
                <div className="detail-card"><p className="eyebrow">Business challenge</p><p>{selectedExperience.challenge}</p><h3>My role</h3><p>{selectedExperience.context}</p></div>
                <div className="detail-card"><p className="eyebrow">Responsibilities</p><ul>{selectedExperience.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
                {selectedExperience.roles?.map((role, index) => (
                  <details className="role-floor" key={role.title}>
                    <summary><span>Chapter {index + 1}</span><strong>{role.title}</strong><small>{role.dates}</small><ChevronRight aria-hidden="true" /></summary>
                    <div><p>{role.context}</p><ul>{role.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul><div className="tool-row">{role.tools.map((tool) => <button type="button" key={tool} onClick={() => { setSelectedSkill(tool); closeDetail(); scrollToDistrict("skills"); }}>{tool}</button>)}</div>{role.impacts.map((impact) => <div className="impact-line" key={impact.text}><ImpactBadge type={impact.type} /><p>{impact.text}</p></div>)}</div>
                  </details>
                ))}
                {selectedExperience.initiatives?.map((initiative) => (
                  <details className="initiative-card" key={initiative.title}>
                    <summary><Target aria-hidden="true" /><span><small>Project</small><strong>{initiative.title}</strong></span><ChevronRight aria-hidden="true" /></summary>
                    <div><h4>Challenge</h4><p>{initiative.challenge}</p><h4>Approach</h4><ul>{initiative.approach.map((item) => <li key={item}>{item}</li>)}</ul><h4>Business impact</h4><ul>{initiative.impact.map((item) => <li key={item}>{item}</li>)}</ul><div className="tool-row">{initiative.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
                  </details>
                ))}
                <div className="detail-card"><p className="eyebrow">Business impact</p>{selectedExperience.impacts.map((impact) => <div className="impact-line" key={impact.text}><ImpactBadge type={impact.type} /><p>{impact.text}</p></div>)}</div>
                <div className="detail-card"><p className="eyebrow">Tools</p><div className="tool-row">{selectedExperience.tools.map((tool) => <button type="button" key={tool} onClick={() => { setSelectedSkill(tool); closeDetail(); scrollToDistrict("skills"); }}>{tool}</button>)}</div></div>
                <div className="learning-card"><Target aria-hidden="true" /><span><strong>What I learned</strong><p>{selectedExperience.learning}</p></span></div>
              </div>
            </details>
          </div>
        ) : null}

        {selectedProject ? (
          <div className="drawer-stack">
            <div className="case-study-hero"><ProjectInterface project={selectedProject} /></div>
            <div className="detail-card impact-detail"><p className="eyebrow">Business impact</p><div className="impact-line"><ImpactBadge type={selectedProject.impact.type} /><p>{selectedProject.impact.text}</p></div></div>
            <div className="project-view-toggle"><button type="button" className={projectView === "business" ? "selected" : ""} onClick={() => setProjectView("business")}>Business view</button><button type="button" className={projectView === "technical" ? "selected" : ""} onClick={() => setProjectView("technical")}>Technical view</button></div>
            <div className="detail-card"><p className="eyebrow">Business challenge</p><p>{selectedProject.challenge}</p><h3>Objective</h3><p>{selectedProject.objective}</p><small>{selectedProject.role}</small></div>
            <div className="detail-card"><p className="eyebrow">{projectView === "business" ? "Business lens" : "Technical lens"}</p><ul>{(projectView === "business" ? selectedProject.businessView : selectedProject.technicalView).map((item) => <li key={item}>{item}</li>)}</ul></div>
            {selectedProject.metrics ? <div className="project-metrics">{selectedProject.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div> : null}
            <details className="drawer-expander"><summary>View method, tools &amp; lessons <ChevronRight aria-hidden="true" /></summary><div className="drawer-expanded-content"><div className="detail-card"><p className="eyebrow">Inputs</p><div className="tool-row">{selectedProject.inputs.map((input) => <span key={input}>{input}</span>)}</div><h3>Approach</h3><ol>{selectedProject.approach.map((item) => <li key={item}>{item}</li>)}</ol><h3>Solution</h3><p>{selectedProject.solution}</p></div><div className="detail-card two-column-detail"><div><h3>Challenges</h3><ul>{selectedProject.challenges.map((item) => <li key={item}>{item}</li>)}</ul></div><div><h3>Lessons learned</h3><ul>{selectedProject.lessons.map((item) => <li key={item}>{item}</li>)}</ul></div></div><div className="detail-card"><p className="eyebrow">Tools &amp; architecture</p><div className="tool-row">{selectedProject.tools.map((tool) => <button type="button" key={tool} onClick={() => { setSelectedSkill(tool); closeDetail(); scrollToDistrict("skills"); }}>{tool}</button>)}</div></div></div></details>
            {selectedProject.ethicalNote ? <div className="truth-note"><ShieldCheck aria-hidden="true" /><span><strong>Ethical boundary</strong><small>{selectedProject.ethicalNote}</small></span></div> : null}
            {selectedProject.repositoryUrl || selectedProject.demoUrl ? <div className="project-actions">{selectedProject.repositoryUrl ? <a className="button" href={selectedProject.repositoryUrl} target="_blank" rel="noreferrer"><Github /> Repository</a> : null}{selectedProject.demoUrl ? <a className="button" href={selectedProject.demoUrl} target="_blank" rel="noreferrer"><Monitor /> Live demo</a> : null}</div> : null}
          </div>
        ) : null}

        {selectedEducation ? (
          <div className="drawer-stack">
            <div className="education-hero"><GraduationCap aria-hidden="true" /><div>{selectedEducation.dates ? <span>{selectedEducation.dates}</span> : null}<h3>{selectedEducation.degree}</h3>{selectedEducation.school ? <p>{selectedEducation.school}</p> : null}</div></div>
            {selectedEducation.coursework ? <div className="detail-card"><p className="eyebrow">Relevant coursework</p><div className="tool-row">{selectedEducation.coursework.map((course) => <span key={course}>{course}</span>)}</div></div> : null}
            <div className="detail-card"><p className="eyebrow">What I learned</p><ul>{selectedEducation.learning.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
        ) : null}

        {selectedLeadership ? (
          <div className="drawer-stack">
            <div className="detail-card"><p>{selectedLeadership.context}</p></div>
            <div className="detail-card"><p className="eyebrow">Activities</p><ul>{selectedLeadership.activities.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div className="detail-card"><p className="eyebrow">Operational contribution</p><ul>{selectedLeadership.impact.map((item) => <li key={item}>{item}</li>)}</ul></div>
            {selectedLeadership.crossLink ? <button type="button" className="button" onClick={() => openExperience(selectedLeadership.crossLink!)}>Open professional experience <ArrowRight /></button> : null}
            <div className="truth-note"><ShieldCheck aria-hidden="true" /><span><strong>Scope</strong><small>Contributions are described without unverified participation or event counts.</small></span></div>
          </div>
        ) : null}

        {selectedValue ? (
          <div className="drawer-stack">
            <div className="value-hero"><Target aria-hidden="true" /><p>{selectedValue[1]}</p></div>
            <div className="value-grid">{valueProps.map(([title, copy]) => <button type="button" key={title} className={title === selectedValue[0] ? "selected" : ""} onClick={() => setDetail({ kind: "value", id: title })}><strong>{title}</strong><span>{copy}</span></button>)}</div>
            <a className="button button-primary" href="#experience" onClick={closeDetail}>See the evidence <ArrowRight /></a>
          </div>
        ) : null}
      </Drawer>
    </main>
  );
}
