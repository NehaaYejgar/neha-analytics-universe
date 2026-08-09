"use client";

import Link from "next/link";
import { useState } from "react";
import { capabilities } from "@/content/atlas";

function CapabilityContent({ capability }: { capability: (typeof capabilities)[number] }) {
  return (
    <div className="capability-content">
      <div className="capability-intro">
        <p className="capability-positioning">{capability.positioning}</p>
        {capability.evidence ? <p className="capability-evidence">{capability.evidence}</p> : null}
      </div>
      <div className="capability-detail-grid">
        <div>
          <h4>What I do</h4>
          <ul>
            {capability.whatIDo.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div>
          <h4>Where used</h4>
          <ul>
            {capability.whereUsed.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div>
          <h4>Related work</h4>
          <ul className="capability-related">
            {capability.relatedWork.map((item) => (
              <li key={item.label}><Link href={item.href}>{item.label} <span aria-hidden="true">↗</span></Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Tools & methods</h4>
          <ul className="capability-tools">
            {capability.tools.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function CapabilityExplorer() {
  const [activeId, setActiveId] = useState(capabilities[0].id);
  const activeCapability = capabilities.find((capability) => capability.id === activeId) ?? capabilities[0];

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === "ArrowDown") nextIndex = (index + 1) % capabilities.length;
    if (event.key === "ArrowUp") nextIndex = (index - 1 + capabilities.length) % capabilities.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = capabilities.length - 1;
    const next = capabilities[nextIndex];
    setActiveId(next.id);
    document.getElementById(`capability-tab-${next.id}`)?.focus();
  };

  return (
    <>
      <div className="capability-desktop">
        <div className="capability-tabs" role="tablist" aria-label="Capability areas" aria-orientation="vertical">
          {capabilities.map((capability, index) => (
            <button
              id={`capability-tab-${capability.id}`}
              key={capability.id}
              type="button"
              role="tab"
              aria-selected={activeId === capability.id}
              aria-controls={`capability-panel-${capability.id}`}
              tabIndex={activeId === capability.id ? 0 : -1}
              onClick={() => setActiveId(capability.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {capability.title}
              <i aria-hidden="true">→</i>
            </button>
          ))}
        </div>
        <div
          className="capability-panel"
          id={`capability-panel-${activeCapability.id}`}
          role="tabpanel"
          aria-labelledby={`capability-tab-${activeCapability.id}`}
          key={activeCapability.id}
        >
          <p className="eyebrow">CAPABILITY {String(capabilities.indexOf(activeCapability) + 1).padStart(2, "0")}</p>
          <h3>{activeCapability.title}</h3>
          <CapabilityContent capability={activeCapability} />
        </div>
      </div>

      <div className="capability-mobile">
        {capabilities.map((capability, index) => (
          <details key={capability.id} name="capabilities">
            <summary>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span><strong>{capability.title}</strong><small>{capability.positioning}</small></span>
              <i aria-hidden="true">+</i>
            </summary>
            <div className="capability-mobile-body">
              <CapabilityContent capability={capability} />
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
