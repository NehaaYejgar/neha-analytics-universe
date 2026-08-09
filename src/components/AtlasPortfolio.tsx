import Link from "next/link";
import { CapabilityExplorer } from "@/components/CapabilityExplorer";
import { ProjectVisual } from "@/components/ProjectVisual";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  communityWork,
  educationEntries,
  impactMetrics,
  journeyEntries,
  learningEntries,
  personalThemes,
  projects,
  thinkingSteps,
} from "@/content/atlas";
import { profile } from "@/data/profile";

type SectionHeadingProps = {
  number: string;
  eyebrow: string;
  title: string;
  intro: string;
  id: string;
};

function SectionHeading({ number, eyebrow, title, intro, id }: SectionHeadingProps) {
  return (
    <header className="section-heading" data-reveal>
      <p className="section-number" aria-hidden="true">{number}</p>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      <p className="section-intro">{intro}</p>
    </header>
  );
}

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="text-link" href={href}>
      <span>{children}</span><i aria-hidden="true">↗</i>
    </Link>
  );
}

export function AtlasPortfolio() {
  const resumeSubject = encodeURIComponent("Tailored résumé request");
  const dataResumeHref = `mailto:${profile.contact.email}?subject=${resumeSubject}&body=${encodeURIComponent("Hello Neha, I would like to request your Data / BI résumé.")}`;
  const businessResumeHref = `mailto:${profile.contact.email}?subject=${resumeSubject}&body=${encodeURIComponent("Hello Neha, I would like to request your Business Analysis / Project Delivery résumé.")}`;
  const year = new Date().getFullYear();

  return (
    <>
      <ScrollReveal />

      <section className="atlas-section impact-section" id="impact" aria-labelledby="impact-title">
        <div className="section-shell">
          <SectionHeading
            number="02"
            eyebrow="IMPACT"
            title="Evidence before adjectives."
            intro="A few outcomes that show the scale, care, and practical value behind the work."
            id="impact-title"
          />
          <div className="impact-list">
            {impactMetrics.map((metric, index) => (
              <article className="impact-item" key={metric.label} data-reveal>
                <span className="impact-index">{String(index + 1).padStart(2, "0")}</span>
                <strong>{metric.value}</strong>
                <div>
                  <h3>{metric.label}</h3>
                  <p>{metric.detail}</p>
                </div>
                <p className="impact-source">{metric.source}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="atlas-section work-section" id="work" aria-labelledby="work-title">
        <div className="section-shell">
          <SectionHeading
            number="03"
            eyebrow="FEATURED & FRESH"
            title="Problems I chose to make visible."
            intro="A curated set of analytical, interactive, and independent work—each framed around the decision, not the software."
            id="work-title"
          />
          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                className={`project-entry ${project.featured ? "project-entry-featured" : ""} ${project.contentKind === "INTERACTIVE" ? "project-entry-interactive" : ""}`}
                key={project.slug}
                data-reveal
              >
                <div className="project-entry-copy">
                  <div className="project-meta">
                    <span>{project.kind}</span>
                    <span>{project.status}</span>
                  </div>
                  <p className="project-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  {project.disclosure ? <p className="project-disclosure">{project.disclosure}</p> : null}
                  {project.tools?.length ? (
                    <ul className="tag-list" aria-label="Tools and methods">
                      {project.tools.slice(0, 5).map((tool) => <li key={tool}>{tool}</li>)}
                    </ul>
                  ) : null}
                  <ArrowLink href={`/work/${project.slug}`}>Explore case study</ArrowLink>
                </div>
                <ProjectVisual kind={project.visual} title={project.title} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="atlas-section thinking-section" id="thinking" aria-labelledby="thinking-title">
        <div className="section-shell">
          <SectionHeading
            number="04"
            eyebrow="HOW I THINK"
            title="A question becomes a decision."
            intro="The method changes with the problem. The discipline underneath it stays consistent."
            id="thinking-title"
          />
          <ol className="thinking-flow">
            {thinkingSteps.map(([title, description], index) => (
              <li key={title} data-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="thinking-note" data-reveal>
            Tools enter after the question is clear. Validation stays present from the first source to the final recommendation.
          </p>
        </div>
      </section>

      <section className="atlas-section journey-section" id="journey" aria-labelledby="journey-title">
        <div className="section-shell">
          <SectionHeading
            number="05"
            eyebrow="PROFESSIONAL JOURNEY"
            title="The work changed. The quality mindset stayed."
            intro="A progression from technical delivery and QA into analytics, BI, FP&A, and business analysis—shown as experience, not a résumé wall."
            id="journey-title"
          />
          <div className="journey-timeline">
            {journeyEntries.map((entry, index) => (
              <article className="journey-entry" key={entry.organization} data-reveal>
                <div className="journey-marker" aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span></div>
                <div className="journey-date">
                  <p>{entry.dates}</p>
                  <span>{entry.location}</span>
                </div>
                <div className="journey-copy">
                  <p className={`experience-type ${entry.type.startsWith("[") ? "experience-type-needs-review" : ""}`}>{entry.type}</p>
                  <h3>{entry.organization}</h3>
                  <h4>{entry.title}</h4>
                  <p>{entry.summary}</p>
                  {entry.progression ? (
                    <div className="progression-list" aria-label="Role progression">
                      {entry.progression.map((role) => (
                        <div key={role.title}>
                          <span>{role.dates}</span>
                          <strong>{role.title}</strong>
                          <p>{role.note}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  <details className="journey-details">
                    <summary>Selected contribution <span aria-hidden="true">+</span></summary>
                    <ul>{entry.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="atlas-section capability-section" id="capabilities" aria-labelledby="capabilities-title">
        <div className="section-shell">
          <SectionHeading
            number="06"
            eyebrow="CAPABILITIES"
            title="Five ways I support better decisions."
            intro="The disciplines overlap, but each brings a distinct contribution—from trusted evidence to visible delivery."
            id="capabilities-title"
          />
          <div data-reveal><CapabilityExplorer /></div>
        </div>
      </section>

      <section className="atlas-section beyond-section" id="beyond" aria-labelledby="beyond-title">
        <div className="section-shell">
          <SectionHeading
            number="07"
            eyebrow="BEYOND"
            title="The person around the practice."
            intro="Leadership, community, and the interests I make room for outside work."
            id="beyond-title"
          />
          <div className="beyond-chapter beyond-leadership" data-reveal>
            <header>
              <p>CHAPTER 01</p>
              <h3>Leadership & community</h3>
              <span>India community work is distinct from my current U.S. volunteer experience.</span>
            </header>
            <div className="community-list">
              {communityWork.map((item) => (
                <article key={item.title}>
                  <p>{item.context}</p>
                  <h4>{item.title}</h4>
                  <span>{item.detail}</span>
                </article>
              ))}
            </div>
          </div>
          <div className="beyond-chapter beyond-personal" data-reveal>
            <header>
              <p>CHAPTER 02</p>
              <h3>What shapes me</h3>
              <span>Not everything needs to become a work lesson. Some things are simply part of a full life.</span>
            </header>
            <div className="personal-grid">
              {personalThemes.map((theme) => (
                <article key={theme.word}>
                  <p>{theme.word}</p>
                  <h4>{theme.title}</h4>
                  <span>{theme.detail}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="atlas-section education-section" id="education" aria-labelledby="education-title">
        <div className="section-shell">
          <SectionHeading
            number="08"
            eyebrow="EDUCATION"
            title="Technology + business + analytics."
            intro="A technical foundation, a business lens, and graduate study focused on applied AI and analytics."
            id="education-title"
          />
          <div className="education-list">
            {educationEntries.map((entry, index) => (
              <article key={entry.institution} data-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p>{entry.institution}{"school" in entry && entry.school ? ` · ${entry.school}` : ""}</p>
                  <h3>{entry.degree}</h3>
                </div>
                {"dates" in entry && entry.dates ? <p className="education-date">{entry.dates}</p> : null}
                <ul>{entry.coursework.map((course) => <li key={course}>{course}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="learning-strip" data-reveal>
            <p>CONTINUOUS LEARNING</p>
            <ul>{learningEntries.map((entry) => <li key={entry}>{entry}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="atlas-section resume-section" id="resume" aria-labelledby="resume-title">
        <div className="section-shell">
          <SectionHeading
            number="09"
            eyebrow="RÉSUMÉ"
            title="The right version for the conversation."
            intro="I use tailored résumés so the most relevant experience is easier to evaluate. Choose the path that matches the role."
            id="resume-title"
          />
          <div className="resume-paths">
            <article data-reveal>
              <p>PATH 01</p>
              <h3>Data / BI Résumé</h3>
              <span>For analytics, business intelligence, reporting, dashboard, and data-focused opportunities.</span>
              <a href={dataResumeHref}>Request tailored résumé <i aria-hidden="true">↗</i></a>
            </article>
            <article data-reveal>
              <p>PATH 02</p>
              <h3>Business Analysis / Project Delivery Résumé</h3>
              <span>For requirements, process improvement, delivery coordination, and cross-functional roles.</span>
              <a href={businessResumeHref}>Request tailored résumé <i aria-hidden="true">↗</i></a>
            </article>
          </div>
          <p className="resume-note" data-reveal>Direct public résumé files are intentionally not linked while tailored versions are in use.</p>
        </div>
      </section>

      <section className="atlas-section connect-section" id="connect" aria-labelledby="connect-title">
        <div className="section-shell connect-shell">
          <div className="connect-copy" data-reveal>
            <p className="section-number" aria-hidden="true">10</p>
            <p className="eyebrow">CONNECT</p>
            <h2 id="connect-title">Have a question worth exploring?</h2>
            <p>I’m open to conversations about analytics, BI, business analysis, and thoughtful project work.</p>
          </div>
          <div className="connect-links" data-reveal>
            <a className="connect-primary" href={profile.contact.linkedin} target="_blank" rel="noreferrer">
              <span>LinkedIn</span><i aria-hidden="true">↗</i>
            </a>
            <a href={`mailto:${profile.contact.email}`}><span>Email</span><i aria-hidden="true">↗</i></a>
            <a href={profile.contact.github} target="_blank" rel="noreferrer"><span>GitHub</span><i aria-hidden="true">↗</i></a>
          </div>
        </div>
      </section>

      <footer className="atlas-footer" aria-labelledby="closing-title">
        <div className="section-shell">
          <p className="eyebrow">11 · CLOSING</p>
          <h2 id="closing-title">Thanks for exploring my story.</h2>
          <p>If something here sparked a conversation, I’d love to hear from you.</p>
          <blockquote>“Leave things better than you found them.”</blockquote>
          <div className="footer-line">
            <p>NEHA YEJGAR · © {year}</p>
            <div>
              <a href={profile.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={`mailto:${profile.contact.email}`}>Email</a>
              <a href={profile.contact.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href="#home">Back to top ↑</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
