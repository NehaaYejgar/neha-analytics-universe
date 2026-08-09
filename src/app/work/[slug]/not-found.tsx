import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="not-found-shell">
      <p className="eyebrow">PROJECT ATLAS</p>
      <h1>This case study is not available.</h1>
      <p>The link may have changed, or the work may not be ready to publish.</p>
      <Link className="text-link" href="/#work">Return to selected work <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
