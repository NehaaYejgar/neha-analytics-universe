import type { ProjectVisualKind } from "@/content/atlas";

type ProjectVisualProps = {
  kind: ProjectVisualKind;
  title: string;
};

export function ProjectVisual({ kind, title }: ProjectVisualProps) {
  return (
    <figure className={`project-visual project-visual-${kind}`} aria-label={`Recreated project view for ${title}`}>
      <figcaption>RECREATED PROJECT VIEW</figcaption>

      {kind === "fan" ? (
        <div className="visual-fan-layout" aria-hidden="true">
          <div className="visual-fan-center">
            <span>FAN</span>
            <strong>360°</strong>
          </div>
          {[
            ["MEMBERSHIP", "Retention"],
            ["ATTENDANCE", "Matchday"],
            ["TICKETING", "Activity"],
            ["ENGAGEMENT", "Signals"],
          ].map(([label, value]) => (
            <div className="visual-fan-node" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      ) : null}

      {kind === "tax" ? (
        <div className="visual-tax-layout" aria-hidden="true">
          <span>10+ PUBLIC DATASETS</span>
          <span>$2B+ REGIONAL TAX REVENUE</span>
          <span>25–30% FUNDING GAPS</span>
          <p>U.S. DEVELOPMENT DISPARITIES</p>
        </div>
      ) : null}

      {kind === "cte" ? (
        <div className="visual-cte-layout" aria-hidden="true">
          {[
            ["01", "STORE", "Database"],
            ["02", "SHELVES", "Tables"],
            ["03", "CART", "CTE"],
            ["04", "CHECKOUT", "Final query"],
          ].map(([number, titleLabel, detail], index) => (
            <div className="visual-cte-step" key={titleLabel}>
              <span>{number}</span>
              <strong>{titleLabel}</strong>
              <small>{detail}</small>
              {index < 3 ? <i>→</i> : null}
            </div>
          ))}
        </div>
      ) : null}

      {kind === "experiment" ? (
        <div className="visual-experiment-layout" aria-hidden="true">
          <div>
            <span>GROUP A</span>
            <strong>10%</strong>
          </div>
          <i>VERSUS</i>
          <div>
            <span>GROUP B</span>
            <strong>15%</strong>
          </div>
          <ul>
            <li>GMV</li>
            <li>ROAS</li>
            <li>CONVERSIONS</li>
            <li>CTR</li>
          </ul>
        </div>
      ) : null}

      {kind === "risk" ? (
        <div className="visual-risk-layout" aria-hidden="true">
          {[
            ["IMPOSSIBLE TRAVEL", "HIGH"],
            ["NEW DEVICE", "REVIEW"],
            ["NEW GEOGRAPHY", "REVIEW"],
            ["UNUSUAL TIMING", "SIGNAL"],
          ].map(([rule, level]) => (
            <div key={rule}>
              <span>{rule}</span>
              <strong>{level}</strong>
            </div>
          ))}
          <p>TRACEABLE RISK SCORE</p>
        </div>
      ) : null}
    </figure>
  );
}
