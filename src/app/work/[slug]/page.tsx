import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/ProjectVisual";
import { getProject, projects } from "@/content/atlas";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Work not found" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: `${project.title} — Neha Yejgar`, description: project.summary },
  };
}

function DetailSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="case-section">
      <p>{label}</p>
      <div>{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const related = project.relatedWork?.map(getProject).filter((item) => item !== undefined) ?? [];

  return (
    <>
      <a className="skip-link" href="#case-content">Skip to case study</a>
      <header className="case-header">
        <div>
          <Link href="/#home" aria-label="Neha Yejgar, return to portfolio">NEHA YEJGAR</Link>
          <nav aria-label="Case study navigation">
            <Link href="/#work">All work</Link>
            <Link href="/#resume">Résumé</Link>
            <Link href="/#connect">Connect</Link>
          </nav>
        </div>
      </header>
      <main className="case-main" id="case-content">
        <div className="case-shell">
          <Link className="case-back" href="/#work">← Back to work</Link>
          <header className="case-hero">
            <div className="case-title-block">
              <div className="project-meta"><span>{project.kind}</span><span>{project.status}</span></div>
              <h1>{project.title}</h1>
              <p>{project.summary}</p>
              {project.disclosure ? <p className="project-disclosure">{project.disclosure}</p> : null}
            </div>
            <ProjectVisual kind={project.visual} title={project.title} />
          </header>

          <article className="case-body">
            {project.question ? <DetailSection label="THE QUESTION"><h2>{project.question}</h2></DetailSection> : null}
            {project.whyItMatters ? <DetailSection label="WHY IT MATTERS"><p>{project.whyItMatters}</p></DetailSection> : null}
            {project.data?.length ? (
              <DetailSection label="THE DATA">
                <ul className="case-tag-list">{project.data.map((item) => <li key={item}>{item}</li>)}</ul>
              </DetailSection>
            ) : null}
            {project.approach?.length ? (
              <DetailSection label="THE APPROACH">
                <ol className="case-process">{project.approach.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol>
              </DetailSection>
            ) : null}
            {project.findings?.length ? (
              <DetailSection label="FINDINGS">
                <ul className="case-findings">{project.findings.map((item) => <li key={item}>{item}</li>)}</ul>
              </DetailSection>
            ) : null}
            {project.recommendation ? <DetailSection label="RECOMMENDATION"><p>{project.recommendation}</p></DetailSection> : null}
            {project.impact ? <DetailSection label="DEMONSTRATED VALUE"><p>{project.impact}</p></DetailSection> : null}
            {project.reflection ? <DetailSection label="REFLECTION"><blockquote>{project.reflection}</blockquote></DetailSection> : null}
            {project.tools?.length ? (
              <DetailSection label="TOOLS & METHODS"><ul className="case-tag-list">{project.tools.map((item) => <li key={item}>{item}</li>)}</ul></DetailSection>
            ) : null}
            {project.relatedCapabilities?.length ? (
              <DetailSection label="RELATED CAPABILITIES"><ul className="case-tag-list">{project.relatedCapabilities.map((item) => <li key={item}>{item}</li>)}</ul></DetailSection>
            ) : null}
          </article>

          {project.liveUrl || project.githubUrl || project.linkedinUrl ? (
            <div className="case-links" aria-label="Project links">
              {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer">Open live project ↗</a> : null}
              {project.githubUrl ? <a href={project.githubUrl} target="_blank" rel="noreferrer">View GitHub ↗</a> : null}
              {project.linkedinUrl ? <a href={project.linkedinUrl} target="_blank" rel="noreferrer">Read on LinkedIn ↗</a> : null}
            </div>
          ) : null}

          {related.length ? (
            <section className="related-work" aria-labelledby="related-work-title">
              <p className="eyebrow">CONTINUE EXPLORING</p>
              <h2 id="related-work-title">Related work</h2>
              <div>
                {related.map((item) => (
                  <Link href={`/work/${item.slug}`} key={item.slug}>
                    <span>{item.kind}</span><strong>{item.title}</strong><i aria-hidden="true">↗</i>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </main>
      <footer className="case-footer">
        <p>NEHA YEJGAR</p>
        <Link href="/#work">Back to portfolio ↑</Link>
      </footer>
    </>
  );
}
