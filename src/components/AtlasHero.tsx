import Image from "next/image";
import nehaPortrait from "@/app/assets/neha-profile.jpeg";

const professionalAreas = [
  {
    title: "Business Intelligence",
    detail: "Executive reporting · KPI design · dashboards",
  },
  {
    title: "Data Analytics",
    detail: "SQL · Python · analysis · validation",
  },
  {
    title: "Business Analysis",
    detail: "Requirements · processes · stakeholders",
  },
  {
    title: "Project Management",
    detail: "Planning · coordination · execution",
  },
] as const;

export function AtlasHero() {
  return (
    <section className="atlas-hero" id="home" aria-labelledby="hero-title">
      <div className="atlas-hero-grid">
        <p className="hero-identity">NEHA YEJGAR</p>

        <h1 id="hero-title" className="hero-title">
          <span className="hero-title-line hero-title-line-one">Curious about the question.</span>
          <span className="hero-title-line hero-title-line-two">Serious about finding the answer.</span>
        </h1>

        <figure className="hero-portrait">
          <div className="hero-portrait-matte" aria-hidden="true" />
          <Image
            className="hero-portrait-image"
            src={nehaPortrait}
            alt="Neha Yejgar, a business intelligence, data analytics, and business analysis professional"
            sizes="(max-width: 767px) 90vw, (max-width: 1100px) 41vw, 575px"
            preload
          />
          <figcaption className="sr-only">Portrait of Neha Yejgar</figcaption>
          <div className="hero-atlas-line" aria-hidden="true">
            <i />
          </div>
        </figure>

        <div className="hero-areas" aria-labelledby="professional-areas-title">
          <h2 className="sr-only" id="professional-areas-title">
            Professional areas
          </h2>
          <ul>
            {professionalAreas.map((area) => (
              <li key={area.title}>
                <details>
                  <summary>
                    <span>{area.title}</span>
                    <i aria-hidden="true">+</i>
                  </summary>
                  <p>{area.detail}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>

        <p className="hero-supporting-copy">
          I work across business intelligence, data analytics, and business analysis to turn complex information into
          clear, useful decisions.
        </p>

        <a className="hero-cta" href="#work">
          Explore my work <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
