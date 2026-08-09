"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  ChevronRight,
  CircleDot,
  Code2,
  Coffee,
  Compass,
  Copy,
  FileDown,
  Filter,
  Github,
  GraduationCap,
  HeartHandshake,
  Laptop2,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Monitor,
  Network,
  NotebookPen,
  Phone,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  TestTube2,
  Zap,
} from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { Drawer } from "./Drawer";
import { Navigation, type SiteMode } from "./Navigation";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { journey } from "@/data/journey";
import { leadership } from "@/data/leadership";
import { aboutParagraphs, impactMetrics, profile, valueProps, workApproach } from "@/data/profile";
import { featuredSkills, skillDomains } from "@/data/skills";
import type { ImpactType } from "@/data/types";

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

const sectionIds = ["home", "about", "experience", "projects", "skills", "leadership", "education", "contact"];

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

function HeroWorkspace({ onOpenValue }: { onOpenValue: () => void }) {
  const controls = [
    { label: "Laptop — open projects", className: "desk-laptop", target: "projects", icon: Laptop2 },
    { label: "Main monitor — open experience", className: "desk-main-screen", target: "experience", icon: Monitor },
    { label: "Dashboard screen — open skills", className: "desk-side-screen", target: "skills", icon: BarChart3 },
    { label: "Notebook — how I work", className: "desk-notebook", target: "approach", icon: NotebookPen },
    { label: "Testing panel — QA and automation", className: "desk-testing", target: "skills", icon: TestTube2 },
    { label: "Bookshelf — education", className: "desk-books", target: "education", icon: BookOpen },
    { label: "Community board — leadership", className: "desk-community", target: "leadership", icon: HeartHandshake },
    { label: "Window — enter experience city", className: "desk-window-hotspot", target: "experience", icon: Building2 },
  ];

  return (
    <div className="workspace-scene" aria-label="Interactive analyst workspace. Every destination is also available in the main navigation.">
      <div className="workspace-stars" aria-hidden="true" />
      <div className="workspace-window" aria-hidden="true">
        <div className="moon" />
        <div className="distant-city">
          {Array.from({ length: 12 }).map((_, index) => <span key={index} style={{ height: `${28 + ((index * 17) % 75)}px` }} />)}
        </div>
      </div>
      <div className="desk-surface" aria-hidden="true" />
      <div className="desk-plant" aria-hidden="true"><i /><i /><i /><span /></div>
      <button type="button" className="desk-mug" title="What I bring" aria-label="Coffee mug — open professional value" onClick={onOpenValue}><Coffee aria-hidden="true" /></button>
      {controls.map(({ label, className, target, icon: Icon }) => (
        <button type="button" className={`scene-control ${className}`} aria-label={label} title={label} key={className} onClick={() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth" })}>
          <Icon aria-hidden="true" />
          <span>{label.split(" — ")[0]}</span>
        </button>
      ))}
      <div className="workspace-data-line" aria-hidden="true" />
    </div>
  );
}

function ContactIcon({ type }: { type: "email" | "phone" | "linkedin" | "github" | "location" }) {
  const Icon = type === "email" ? Mail : type === "phone" ? Phone : type === "linkedin" ? Linkedin : type === "github" ? Github : MapPin;
  return <Icon aria-hidden="true" />;
}

export default function PortfolioClient() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });
  const shipLeft = useTransform(progress, [0, 1], ["1%", "99%"]);
  const [mode, setMode] = useState<SiteMode>("recruiter");
  const [activeSection, setActiveSection] = useState("home");
  const [detail, setDetail] = useState<Detail | null>(null);
  const [selectedSkill, setSelectedSkill] = useState("");
  const [impactFilter, setImpactFilter] = useState("All impact");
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
        if (visible) setActiveSection(visible.target.id);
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

  const matchesSkill = (items: string[], skill: string) => items.some((item) => item.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(item.toLowerCase()));

  const skillExperience = useMemo(
    () => experiences.filter((experience) => matchesSkill([...experience.tools, ...(experience.roles?.flatMap((role) => role.tools) ?? []), ...(experience.initiatives?.flatMap((initiative) => initiative.tools) ?? [])], selectedSkill)),
    [selectedSkill],
  );
  const skillProjects = useMemo(() => projects.filter((project) => matchesSkill(project.tools, selectedSkill)), [selectedSkill]);
  const skillDomain = skillDomains.find((domain) => domain.skills.includes(selectedSkill));

  const industries = useMemo(
    () => ["All industries", ...Array.from(new Set([...experiences.map((item) => item.industry), ...projects.map((item) => item.industry)]))],
    [],
  );

  const selectedExperience = detail?.kind === "experience" ? experiences.find((item) => item.id === detail.id) : undefined;
  const selectedProject = detail?.kind === "project" ? projects.find((item) => item.id === detail.id) : undefined;
  const selectedMetric = detail?.kind === "metric" ? impactMetrics.find((item) => item.label === detail.id) : undefined;
  const selectedEducation = detail?.kind === "education" ? education.find((item) => item.id === detail.id) : undefined;
  const selectedLeadership = detail?.kind === "leadership" ? leadership.find((item) => item.id === detail.id) : undefined;
  const selectedValue = detail?.kind === "value" ? valueProps.find(([title]) => title === detail.id) : undefined;

  const drawerTitle = selectedExperience?.organization ?? selectedProject?.title ?? selectedMetric?.label ?? selectedEducation?.institution ?? selectedLeadership?.title ?? selectedValue?.[0] ?? "Details";
  const drawerEyebrow = selectedExperience ? selectedExperience.role : selectedProject ? `${selectedProject.status} case study` : selectedMetric ? "Evidence behind the number" : selectedEducation ? "Education" : selectedLeadership ? "Leadership & community" : "Professional value";

  const evidenceChart = useMemo(() => {
    const categories = ["Time", "Quality", "Accuracy", "Automation", "Decisions", "Process"];
    return categories.map((short) => {
      const map: Record<string, string> = { Time: "Time saved", Quality: "Data quality", Accuracy: "Reporting accuracy", Automation: "Automation", Decisions: "Decision support", Process: "Process improvement" };
      return { name: short, evidence: experiences.flatMap((item) => item.impacts).filter((impact) => impact.category === map[short]).length };
    });
  }, []);

  const handleContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT;
    if (endpoint) {
      try {
        const response = await fetch(endpoint, { method: "POST", body: form, headers: { Accept: "application/json" } });
        if (!response.ok) throw new Error("Form service error");
        setFormStatus("Message sent. Thank you — I’ll be in touch.");
        event.currentTarget.reset();
        return;
      } catch {
        setFormStatus("The form service is unavailable. Your message was not sent.");
        return;
      }
    }

    const text = `Subject: ${form.get("subject")}\n\nFrom: ${form.get("name")} <${form.get("email")}>\n\n${form.get("message")}`;
    try {
      await navigator.clipboard.writeText(text);
      setFormStatus("Message copied. Paste it into your email once a contact address is listed.");
    } catch {
      setFormStatus("Add a contact form endpoint or email in profile.ts to enable sending.");
    }
  };

  return (
    <main data-mode={mode}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navigation activeSection={activeSection} mode={mode} onModeChange={handleModeChange} />

      <div id="main-content">
        <section id="home" className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-grid">
            <motion.div className="hero-copy" initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
              <div className="availability"><span /> Analytics universe · Mission control</div>
              <p className="role-label">{profile.role}</p>
              <h1 id="hero-title">{profile.headline}</h1>
              <p className="hero-summary">{profile.summary}</p>
              <p className="skill-line">{profile.skillsLine}</p>
              <div className="location-line"><MapPin size={16} aria-hidden="true" /> {profile.location}</div>
              <div className="hero-actions">
                <a className="button button-primary" href="#experience">Explore my work <ArrowDownRight aria-hidden="true" /></a>
                <a className="button" href="#projects">View projects</a>
                <a className="button button-quiet" href="#contact">Contact me</a>
              </div>
              <div className="mode-entry" aria-label="Choose an exploration mode">
                <button type="button" className={mode === "recruiter" ? "selected" : ""} onClick={() => handleModeChange("recruiter")}>
                  <BriefcaseBusiness aria-hidden="true" /> <span><strong>Recruiter view</strong><small>Essential story in under two minutes</small></span>
                </button>
                <button type="button" className={mode === "journey" ? "selected" : ""} onClick={() => handleModeChange("journey")}>
                  <Compass aria-hidden="true" /> <span><strong>Interactive journey</strong><small>Explore the connected data city</small></span>
                </button>
              </div>
            </motion.div>
            <motion.div className="hero-visual" initial={false} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.7 }}>
              <div className="scene-label"><span>LIVE WORKSPACE</span><span>08:42 PM · SAT</span></div>
              <HeroWorkspace onOpenValue={() => setDetail({ kind: "value", id: "Business mindset" })} />
              <p className="scene-note">Tap the workspace objects—or use the navigation. Every visual interaction has a text equivalent.</p>
            </motion.div>
          </div>
        </section>

        <section className="impact-section section-shell" aria-labelledby="impact-title">
          <div className="impact-head-row">
            <SectionHeading eyebrow="Impact at a glance" title="Evidence, with context." copy="Every number opens to its source and why it mattered." />
            <div className="impact-filter" aria-label="Filter impact metrics">
              <Filter size={15} aria-hidden="true" />
              <select value={impactFilter} onChange={(event) => setImpactFilter(event.target.value)} aria-label="Impact category">
                <option>All impact</option>
                {Array.from(new Set(impactMetrics.map((item) => item.category))).map((category) => <option key={category}>{category}</option>)}
              </select>
            </div>
          </div>
          <div className="metrics-grid">
            {impactMetrics.filter((metric) => impactFilter === "All impact" || metric.category === impactFilter).map((metric, index) => (
              <motion.button
                type="button"
                className="metric-card"
                key={metric.label}
                onClick={() => setDetail({ kind: "metric", id: metric.label })}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.04 }}
              >
                <span className="metric-source-dot" />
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
            <div>
              <SectionHeading eyebrow="About me" title="A quality mindset, expanded into business impact." />
              <div className="prose-stack">{aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              <button className="text-link" type="button" onClick={() => setDetail({ kind: "value", id: "Business mindset" })}>Why Neha? <ArrowRight aria-hidden="true" /></button>
            </div>
            <div className="signal-card" aria-label="Impact evidence by category">
              <div className="card-topline"><span>Professional signal</span><span>Role evidence</span></div>
              <div className="signal-number">5</div>
              <p>professional settings connected by one throughline: useful, trusted decisions.</p>
              <div className="mini-chart" aria-hidden="true">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={evidenceChart} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{ fill: "rgba(148,163,184,.08)" }} contentStyle={{ background: "#101827", border: "1px solid #2b3a52", borderRadius: 12 }} />
                    <Bar dataKey="evidence" fill="#63e6be" radius={[6, 6, 2, 2]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <small>Counts are evidence statements in the experience data, not a performance score.</small>
            </div>
          </div>

          <div className="journey-wrap" aria-labelledby="journey-title">
            <div className="journey-title-row"><p className="eyebrow">Career flight path</p><p>Engineering → business, data & BI</p></div>
            <div className="journey-track">
              <div className="journey-line" aria-hidden="true" />
              <motion.div className="journey-ship" style={reduceMotion ? undefined : { left: shipLeft }} aria-hidden="true"><Rocket /></motion.div>
              {journey.map(([title, copy, skill], index) => (
                <article className="journey-stop" key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <small>{skill}</small>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="approach-section section-shell" aria-labelledby="approach-title">
          <SectionHeading eyebrow="How I work" title="How I approach a business problem" copy="A nine-step operating rhythm that keeps the decision, the evidence, and the user connected." />
          <div className="approach-grid">
            {workApproach.map(([title, copy], index) => (
              <details className="approach-step" key={title} open={index === 0}>
                <summary><span>{String(index + 1).padStart(2, "0")}</span><strong>{title}</strong><ChevronRight aria-hidden="true" /></summary>
                <p>{copy}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="experience" className="experience-section section-shell" aria-labelledby="experience-title">
          <SectionHeading eyebrow="Experience city" title="Organizations become connected decision systems." copy="Open a building to see the context, challenge, work, tools, impact, and learning behind it." />
          <div className="explorer-bar">
            <div><Network aria-hidden="true" /><span><strong>Industry explorer</strong><small>Filter the professional city and innovation lab together.</small></span></div>
            <div className="chip-scroll">
              {industries.map((industry) => <button type="button" className={industryFilter === industry ? "selected" : ""} key={industry} onClick={() => setIndustryFilter(industry)}>{industry}</button>)}
            </div>
          </div>
          {selectedSkill ? <div className="active-filter-note"><CircleDot aria-hidden="true" /> Highlighting evidence connected to <strong>{selectedSkill}</strong>. <button type="button" onClick={() => setSelectedSkill("")}>Clear skill filter</button></div> : null}
          <div className="city-scene" aria-label="Clickable organization buildings">
            <div className="city-orbit" aria-hidden="true" />
            <div className="city-road" aria-hidden="true" />
            {experiences.map((experience) => {
              const skillMatch = !selectedSkill || skillExperience.some((item) => item.id === experience.id);
              const industryMatch = industryFilter === "All industries" || experience.industry === industryFilter;
              return (
                <motion.button
                  type="button"
                  key={experience.id}
                  className={`building-card ${skillMatch && industryMatch ? "matched" : "dimmed"}`}
                  onClick={() => setDetail({ kind: "experience", id: experience.id })}
                  whileHover={reduceMotion ? undefined : { y: -8 }}
                  aria-label={`Open ${experience.organization} experience details`}
                >
                  <span className="building-antenna" aria-hidden="true" />
                  <span className="building-windows" aria-hidden="true">{Array.from({ length: 12 }).map((_, windowIndex) => <i key={windowIndex} />)}</span>
                  <span className="building-copy"><small>{experience.industry}</small><strong>{experience.shortName}</strong><span>{experience.role}</span></span>
                  <ArrowUpRightIcon />
                </motion.button>
              );
            })}
          </div>
          <p className="scene-caption"><Sparkles aria-hidden="true" /> Connected paths represent transferable skills—not reporting lines or organizational relationships.</p>
        </section>

        <section id="projects" className="projects-section section-shell" aria-labelledby="projects-title">
          <SectionHeading eyebrow="Project innovation lab" title="Questions tested as interactive case studies." copy="Every project separates business framing from technical execution and labels its impact honestly." />
          <div className="project-grid">
            {projects.map((project, index) => {
              const skillMatch = !selectedSkill || skillProjects.some((item) => item.id === project.id);
              const industryMatch = industryFilter === "All industries" || project.industry === industryFilter;
              return (
                <motion.article className={`project-pod ${skillMatch && industryMatch ? "matched" : "dimmed"}`} key={project.id} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: (index % 3) * 0.05 }}>
                  <div className="project-visual" aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span><div className="holo-grid" /><Code2 /></div>
                  <div className="project-copy">
                    <div className="project-meta"><span>{project.kicker}</span><span>{project.status}</span></div>
                    <h3>{project.title}</h3>
                    <p>{project.challenge}</p>
                    <div className="tool-row">{project.tools.slice(0, 4).map((tool) => <span key={tool}>{tool}</span>)}</div>
                    <button type="button" className="text-link" onClick={() => { setProjectView("business"); setDetail({ kind: "project", id: project.id }); }}>Open case study <ArrowRight aria-hidden="true" /></button>
                  </div>
                </motion.article>
              );
            })}
          </div>
          <div className="empty-state-demo"><div><Monitor aria-hidden="true" /></div><span><strong>Project imagery is ready for your real work.</strong><small>Add dashboard screenshots, live demos, and repositories without exposing dead links.</small></span></div>
        </section>

        <section id="skills" className="skills-section section-shell" aria-labelledby="skills-title">
          <SectionHeading eyebrow="Skills network" title="Capabilities connected to evidence." copy="Choose a skill to see where it appears across roles, initiatives, and projects." />
          <div className="featured-skills" aria-label="Featured skill filters">
            {featuredSkills.map((skill) => <button type="button" key={skill} className={selectedSkill === skill ? "selected" : ""} onClick={() => setSelectedSkill(skill)}>{skill}</button>)}
          </div>
          <div className="skills-layout">
            <div className="skill-domains">
              {skillDomains.map((domain) => (
                <details key={domain.id} className="skill-domain" open={domain.id === skillDomain?.id}>
                  <summary><span><strong>{domain.title}</strong><small>{domain.description}</small></span><span>{domain.skills.length}</span></summary>
                  <div className="skill-cloud">{domain.skills.map((skill) => <button type="button" key={skill} className={selectedSkill === skill ? "selected" : ""} onClick={() => setSelectedSkill(skill)}>{skill}</button>)}</div>
                </details>
              ))}
            </div>
            <aside className="skill-inspector" aria-live="polite">
              <p className="eyebrow">Skill-to-experience map</p>
              <h3>{selectedSkill || "Choose a skill"}</h3>
              {selectedSkill ? (
                <>
                  <div className="inspector-block"><span>Roles & organizations</span>{skillExperience.length ? skillExperience.map((item) => <button type="button" key={item.id} onClick={() => setDetail({ kind: "experience", id: item.id })}>{item.shortName}<ChevronRight aria-hidden="true" /></button>) : <p>No direct role tag yet.</p>}</div>
                  <div className="inspector-block"><span>Related projects</span>{skillProjects.length ? skillProjects.map((item) => <button type="button" key={item.id} onClick={() => setDetail({ kind: "project", id: item.id })}>{item.title}<ChevronRight aria-hidden="true" /></button>) : <p>No direct project tag yet.</p>}</div>
                  <div className="inspector-block"><span>Related skills</span><div className="related-skills">{skillDomain?.skills.filter((skill) => skill !== selectedSkill).slice(0, 5).map((skill) => <button type="button" key={skill} onClick={() => setSelectedSkill(skill)}>{skill}</button>)}</div></div>
                  <div className="inspector-outcome"><Zap aria-hidden="true" /><span><strong>Example outcome</strong><small>{skillExperience[0]?.impacts[0]?.text ?? skillProjects[0]?.impact.text ?? "Select a connected capability to surface evidence."}</small></span></div>
                </>
              ) : <p>Select any skill in the network.</p>}
            </aside>
          </div>
        </section>

        <section id="leadership" className="leadership-section section-shell" aria-labelledby="leadership-title">
          <SectionHeading eyebrow="Community district" title="Leadership & community" copy="Warmth, representation, service, and practical coordination—without overstating the scale." />
          <div className="leadership-grid">
            {leadership.map((item, index) => (
              <button type="button" className="leadership-card" key={item.id} onClick={() => setDetail({ kind: "leadership", id: item.id })}>
                <span className="leadership-index">0{index + 1}</span>
                <HeartHandshake aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.context}</p>
                <span className="card-action">View contribution <ArrowRight aria-hidden="true" /></span>
              </button>
            ))}
          </div>
          <div className="media-placeholders" aria-label="Leadership media placeholders">
            {["Add event photo", "Add certificate", "Add campaign image"].map((label) => <div key={label}><Sparkles aria-hidden="true" /><span>{label}</span></div>)}
          </div>
        </section>

        <section id="education" className="education-section section-shell" aria-labelledby="education-title">
          <SectionHeading eyebrow="Education district" title="Business judgment, technical depth, continuous learning." copy="Open a campus to see coursework and what the learning changed in practice." />
          <div className="campus-grid">
            {education.map((item) => (
              <button type="button" className="campus-card" key={item.id} onClick={() => setDetail({ kind: "education", id: item.id })}>
                <div className="campus-icon"><GraduationCap aria-hidden="true" /></div>
                <span>{item.dates ?? "Date intentionally hidden"}</span>
                <h3>{item.institution}</h3>
                <p>{item.degree}</p>
                {item.school ? <small>{item.school}</small> : null}
                <span className="card-action">What I learned <ArrowRight aria-hidden="true" /></span>
              </button>
            ))}
          </div>

          <div className="certification-zone">
            <div className="cert-head"><div><p className="eyebrow">Continuous learning</p><h3>Courses & certification preparation</h3></div><div className="cert-filters">{["All", "Analytics", "AI & Machine Learning", "Project Management", "Business & Finance", "In Progress"].map((filter) => <button type="button" key={filter} className={certFilter === filter ? "selected" : ""} onClick={() => setCertFilter(filter)}>{filter}</button>)}</div></div>
            <div className="cert-grid">
              {certifications.filter((cert) => certFilter === "All" || cert.category === certFilter).map((cert) => (
                <article className="cert-card" key={cert.title}>
                  <span className={`status ${cert.status.toLowerCase().replace(" ", "-")}`}>{cert.status}</span>
                  <h4>{cert.title}</h4>
                  <p>{cert.issuer ?? "Issuer and credential details can be added in the data file."}</p>
                  <div className="tool-row">{cert.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section section-shell" aria-labelledby="contact-title">
          <div className="contact-night" aria-hidden="true"><div className="night-city">{Array.from({ length: 18 }).map((_, index) => <span key={index} style={{ height: `${20 + ((index * 23) % 74)}px` }} />)}</div><div className="desk-glow" /></div>
          <div className="contact-grid">
            <div>
              <p className="eyebrow">Back at mission control</p>
              <h2 id="contact-title">Let’s turn a business question into something useful.</h2>
              <p>I’m interested in opportunities where I can combine analytical thinking, business understanding, data quality, reporting, and cross-functional collaboration to solve meaningful problems.</p>
              <div className="contact-list">
                <div><ContactIcon type="location" /><span><small>Location</small>{profile.location}</span></div>
                {profile.contact.email ? <a href={`mailto:${profile.contact.email}`}><ContactIcon type="email" /><span><small>Email</small>{profile.contact.email}</span></a> : null}
                {profile.contact.phone ? <a href={`tel:${profile.contact.phone.replace(/[^+\d]/g, "")}`}><ContactIcon type="phone" /><span><small>Phone</small>{profile.contact.phone}</span></a> : null}
                {profile.contact.linkedin ? <a href={profile.contact.linkedin} target="_blank" rel="noreferrer"><ContactIcon type="linkedin" /><span><small>LinkedIn</small>View profile</span></a> : null}
                {profile.contact.github ? <a href={profile.contact.github} target="_blank" rel="noreferrer"><ContactIcon type="github" /><span><small>GitHub</small>View work</span></a> : null}
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContact}>
              <div className="field-row"><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div>
              <label>Subject<input name="subject" required /></label>
              <label>Message<textarea name="message" rows={5} required /></label>
              <button className="button button-primary" type="submit">{process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ? <><Send aria-hidden="true" /> Send message</> : <><Copy aria-hidden="true" /> Copy message</>}</button>
              <p className="form-note">No contact details are invented. Until an email or form endpoint is added, this safely copies your message.</p>
              {formStatus ? <p className="form-status" role="status">{formStatus}</p> : null}
            </form>
          </div>
        </section>
      </div>

      <footer className="site-footer section-shell">
        <div><span className="brand-mark">NY</span><span><strong>{profile.name}</strong><small>{profile.role} · {profile.location}</small></span></div>
        <p>Designed as an interactive story of data, business, and impact.</p>
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </footer>

      <Drawer open={Boolean(detail)} title={drawerTitle} eyebrow={drawerEyebrow} onClose={() => setDetail(null)}>
        {selectedMetric ? (
          <div className="drawer-stack">
            <div className="drawer-metric"><strong>{selectedMetric.value}</strong><span>{selectedMetric.label}</span></div>
            <div className="detail-card"><p className="eyebrow">What it means</p><p>{selectedMetric.detail}</p></div>
            <div className="detail-card"><p className="eyebrow">Source</p><h3>{selectedMetric.source}</h3><p>The metric is kept separate from unrelated projects and can be edited in <code>src/data/profile.ts</code>.</p></div>
            <div className="truth-note"><ShieldCheck aria-hidden="true" /><span><strong>Evidence rule</strong><small>This figure is presented as measured only because the source brief supports it.</small></span></div>
          </div>
        ) : null}

        {selectedExperience ? (
          <div className="drawer-stack">
            <div className="detail-summary"><span>{selectedExperience.dates}</span>{selectedExperience.location ? <span>{selectedExperience.location}</span> : null}{selectedExperience.department ? <span>{selectedExperience.department}</span> : null}</div>
            <div className="detail-card"><p className="eyebrow">Context</p><p>{selectedExperience.context}</p><h3>Business challenge</h3><p>{selectedExperience.challenge}</p></div>
            <div className="detail-card"><p className="eyebrow">Responsibilities</p><div className="detail-list">{selectedExperience.responsibilities.map((item) => <details key={item}><summary>{item}</summary><p>This contribution connects business context, careful execution, and a usable result.</p></details>)}</div></div>
            {selectedExperience.roles?.map((role, index) => (
              <details className="role-floor" key={role.title} open={index === selectedExperience.roles!.length - 1}>
                <summary><span>Floor {index + 1}</span><strong>{role.title}</strong><small>{role.dates}</small><ChevronRight aria-hidden="true" /></summary>
                <div><p>{role.context}</p><ul>{role.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul><div className="tool-row">{role.tools.map((tool) => <button type="button" key={tool} onClick={() => { setSelectedSkill(tool); setDetail(null); document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }); }}>{tool}</button>)}</div>{role.impacts.map((impact) => <div className="impact-line" key={impact.text}><ImpactBadge type={impact.type} /><p>{impact.text}</p></div>)}</div>
              </details>
            ))}
            {selectedExperience.initiatives?.map((initiative) => (
              <details className="initiative-card" key={initiative.title} open>
                <summary><Lightbulb aria-hidden="true" /><span><small>Featured initiative</small><strong>{initiative.title}</strong></span><ChevronRight aria-hidden="true" /></summary>
                <div><h4>Challenge</h4><p>{initiative.challenge}</p><h4>Approach</h4><ul>{initiative.approach.map((item) => <li key={item}>{item}</li>)}</ul><h4>Impact</h4><ul>{initiative.impact.map((item) => <li key={item}>{item}</li>)}</ul><div className="tool-row">{initiative.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
              </details>
            ))}
            {selectedExperience.id === "equinix" ? <div className="pipeline"><span>Operational sources</span><ArrowRight /><span>Validation</span><ArrowRight /><span>KPI model</span><ArrowRight /><span>Power BI</span><ArrowRight /><span>Executive review</span></div> : null}
            {selectedExperience.id === "cutr" ? <div className="road-network" aria-label="Illustrative road-network categories, not actual CUTR data"><i title="Crash severity" /><i title="Time of day" /><i title="Road condition" /><i title="Location pattern" /><span>Illustrative categories only</span></div> : null}
            <div className="detail-card"><p className="eyebrow">Impact</p>{selectedExperience.impacts.map((impact) => <div className="impact-line" key={impact.text}><ImpactBadge type={impact.type} /><p>{impact.text}</p></div>)}</div>
            <div className="detail-card"><p className="eyebrow">Tools</p><div className="tool-row">{selectedExperience.tools.map((tool) => <button type="button" key={tool} onClick={() => { setSelectedSkill(tool); setDetail(null); document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }); }}>{tool}</button>)}</div></div>
            <div className="learning-card"><BrainCircuit aria-hidden="true" /><span><strong>What I learned</strong><p>{selectedExperience.learning}</p></span></div>
          </div>
        ) : null}

        {selectedProject ? (
          <div className="drawer-stack">
            <div className="project-view-toggle"><button type="button" className={projectView === "business" ? "selected" : ""} onClick={() => setProjectView("business")}>Business view</button><button type="button" className={projectView === "technical" ? "selected" : ""} onClick={() => setProjectView("technical")}>Technical view</button></div>
            <div className="case-progress" aria-label="Case study progress">{["Problem", "Question", "Data", "Validation", "Analysis", "Solution", "Impact", "Lessons"].map((step, index) => <span key={step}><i>{index + 1}</i>{step}</span>)}</div>
            <div className="detail-card"><p className="eyebrow">Business challenge</p><p>{selectedProject.challenge}</p><h3>Objective</h3><p>{selectedProject.objective}</p><small>{selectedProject.role}</small></div>
            <div className="detail-card"><p className="eyebrow">{projectView === "business" ? "Business lens" : "Technical lens"}</p><ul>{(projectView === "business" ? selectedProject.businessView : selectedProject.technicalView).map((item) => <li key={item}>{item}</li>)}</ul></div>
            {selectedProject.metrics ? <div className="project-metrics">{selectedProject.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div> : null}
            <div className="detail-card"><p className="eyebrow">Inputs</p><div className="tool-row">{selectedProject.inputs.map((input) => <span key={input}>{input}</span>)}</div><h3>Approach</h3><ol>{selectedProject.approach.map((item) => <li key={item}>{item}</li>)}</ol><h3>Solution</h3><p>{selectedProject.solution}</p></div>
            <div className="detail-card"><p className="eyebrow">Impact</p><div className="impact-line"><ImpactBadge type={selectedProject.impact.type} /><p>{selectedProject.impact.text}</p></div></div>
            {selectedProject.ethicalNote ? <div className="truth-note"><ShieldCheck aria-hidden="true" /><span><strong>Ethical boundary</strong><small>{selectedProject.ethicalNote}</small></span></div> : null}
            <div className="detail-card two-column-detail"><div><h3>Challenges</h3><ul>{selectedProject.challenges.map((item) => <li key={item}>{item}</li>)}</ul></div><div><h3>Lessons learned</h3><ul>{selectedProject.lessons.map((item) => <li key={item}>{item}</li>)}</ul></div></div>
            <div className="detail-card"><p className="eyebrow">Tools & architecture</p><div className="tool-row">{selectedProject.tools.map((tool) => <button type="button" key={tool} onClick={() => { setSelectedSkill(tool); setDetail(null); document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }); }}>{tool}</button>)}</div></div>
            <div className="disabled-actions"><button type="button" disabled><Github /> Repository not added</button><button type="button" disabled><Monitor /> Live demo not added</button><button type="button" disabled><FileDown /> Screenshot coming soon</button></div>
          </div>
        ) : null}

        {selectedEducation ? (
          <div className="drawer-stack">
            <div className="education-hero"><GraduationCap aria-hidden="true" /><div><span>{selectedEducation.dates ?? "Graduation date intentionally hidden until confirmed"}</span><h3>{selectedEducation.degree}</h3>{selectedEducation.school ? <p>{selectedEducation.school}</p> : null}</div></div>
            {selectedEducation.coursework ? <div className="detail-card"><p className="eyebrow">Relevant coursework</p><div className="tool-row">{selectedEducation.coursework.map((course) => <span key={course}>{course}</span>)}</div></div> : null}
            <div className="detail-card"><p className="eyebrow">What I learned</p><ul>{selectedEducation.learning.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
        ) : null}

        {selectedLeadership ? (
          <div className="drawer-stack">
            <div className="detail-card"><p>{selectedLeadership.context}</p></div>
            <div className="detail-card"><p className="eyebrow">Activities</p><ul>{selectedLeadership.activities.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div className="detail-card"><p className="eyebrow">Operational contribution</p><ul>{selectedLeadership.impact.map((item) => <li key={item}>{item}</li>)}</ul></div>
            {selectedLeadership.crossLink ? <button type="button" className="button" onClick={() => { setDetail({ kind: "experience", id: selectedLeadership.crossLink! }); }}>Open professional experience <ArrowRight /></button> : null}
            <div className="truth-note"><ShieldCheck aria-hidden="true" /><span><strong>Truthfulness note</strong><small>These contributions use non-quantified language until exact participation or event metrics are available.</small></span></div>
          </div>
        ) : null}

        {selectedValue ? (
          <div className="drawer-stack">
            <div className="value-hero"><Target aria-hidden="true" /><p>{selectedValue[1]}</p></div>
            <div className="value-grid">{valueProps.map(([title, copy]) => <button type="button" key={title} className={title === selectedValue[0] ? "selected" : ""} onClick={() => setDetail({ kind: "value", id: title })}><strong>{title}</strong><span>{copy}</span></button>)}</div>
            <a className="button button-primary" href="#experience" onClick={() => setDetail(null)}>See the evidence <ArrowRight /></a>
          </div>
        ) : null}
      </Drawer>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight className="building-arrow" aria-hidden="true" />;
}
