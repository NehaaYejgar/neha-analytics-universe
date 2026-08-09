"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Rocket } from "lucide-react";
import { PointerEvent, useRef } from "react";

type WorkspaceProps = {
  hasHeroImage: boolean;
  onNavigate: (target: string) => void;
  onCoffee: () => void;
};

const stars = [
  [8, 16], [18, 34], [27, 12], [36, 28], [48, 17], [58, 37],
  [66, 10], [73, 27], [81, 15], [89, 34], [94, 8], [42, 43],
];

export function AnalystWorkspace({ hasHeroImage, onNavigate, onCoffee }: WorkspaceProps) {
  const reduceMotion = useReducedMotion();
  const sceneRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 22, mass: 0.45 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 22, mass: 0.45 });
  const nearX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const nearY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const midX = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const midY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);
  const farX = useTransform(smoothX, [-0.5, 0.5], [-2, 2]);
  const farY = useTransform(smoothY, [-0.5, 0.5], [-2, 2]);
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start end", "end start"] });
  const figureDepth = useTransform(scrollYProgress, [0, 1], [5, -7]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      ref={sceneRef}
      className="analyst-workspace"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Interactive analyst workspace with navigation to portfolio sections"
    >
      <motion.div className="workspace-far-layer" style={reduceMotion ? undefined : { x: farX, y: farY }} aria-hidden="true">
        <div className="hero-window">
          <div className="window-atmosphere">
            {stars.map(([left, top], index) => <i className="window-star" key={index} style={{ left: `${left}%`, top: `${top}%` }} />)}
            <span className="distant-orbit"><Rocket /></span>
          </div>
          <div className="hero-skyline">
            {[41, 62, 49, 78, 56, 70, 43, 66, 51, 74, 46].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
          </div>
        </div>
      </motion.div>

      <button type="button" className="workspace-target target-window" onClick={() => onNavigate("experience-preview")} aria-describedby="tip-window">
        <span id="tip-window" className="workspace-tooltip" role="tooltip">Enter Experience City</span>
      </button>

      <motion.div className="workspace-mid-layer" style={reduceMotion ? undefined : { x: midX, y: midY }}>
        <div className="hero-wall" aria-hidden="true" />
        <button type="button" className="hero-bookshelf" onClick={() => onNavigate("education")} aria-describedby="tip-bookshelf">
          <span className="shelf-board"><i /><i /><i /><i /><b /></span>
          <span id="tip-bookshelf" className="workspace-tooltip" role="tooltip">Education &amp; Learning</span>
        </button>
        <button type="button" className="hero-pinboard" onClick={() => onNavigate("leadership")} aria-describedby="tip-community">
          <span><i /><i /><i /></span>
          <span id="tip-community" className="workspace-tooltip" role="tooltip">Leadership &amp; Community</span>
        </button>

        <div className="hero-desk" aria-hidden="true"><i /></div>
        <div className="hero-lamp" aria-hidden="true"><i /><b /><span /></div>

        <button type="button" className="hero-screen hero-main-monitor" onClick={() => onNavigate("experience-preview")} aria-describedby="tip-experience">
          <span className="monitor-frame">
            <span className="monitor-toolbar"><i /><i /><i /><b>PERFORMANCE OVERVIEW</b></span>
            <span className="monitor-kpis"><i><b>5M+</b><small>RECORDS</small></i><i><b>25+</b><small>REPORTS</small></i><i><b>80%</b><small>FASTER</small></i></span>
            <span className="monitor-chart"><i /><i /><i /><i /><i /><i /></span>
          </span>
          <span className="monitor-stand" />
          <span id="tip-experience" className="workspace-tooltip" role="tooltip">Experience &amp; Impact</span>
        </button>

        <button type="button" className="hero-screen hero-data-monitor" onClick={() => onNavigate("skills")} aria-describedby="tip-data">
          <span className="monitor-frame">
            <span className="data-kpi"><b>92.4</b><small>KPI INDEX</small></span>
            <span className="data-trend"><i /><i /><i /><i /><i /></span>
            <span className="data-ring" />
          </span>
          <span className="monitor-stand" />
          <span id="tip-data" className="workspace-tooltip" role="tooltip">Data &amp; BI</span>
        </button>

        <button type="button" className="hero-laptop" onClick={() => onNavigate("projects")} aria-describedby="tip-projects">
          <span className="laptop-display"><i>Austin FC</i><i>Login Risk</i><i>HR Analytics</i><i>SQL CTE</i></span>
          <span className="laptop-deck" />
          <span id="tip-projects" className="workspace-tooltip" role="tooltip">Projects</span>
        </button>

        <button type="button" className="hero-notebook" onClick={() => onNavigate("approach")} aria-describedby="tip-approach">
          <span className="notebook-page"><i /><i /><i /><i /></span>
          <span id="tip-approach" className="workspace-tooltip" role="tooltip">How I Work</span>
        </button>

        <button type="button" className="hero-mug" onClick={onCoffee} aria-describedby="tip-coffee">
          <span />
          <span id="tip-coffee" className="workspace-tooltip" role="tooltip">Curiosity powered.</span>
        </button>

        <div className="hero-plant" aria-hidden="true"><i /><i /><i /><span /></div>
      </motion.div>

      <motion.div className="workspace-near-layer" style={reduceMotion ? undefined : { x: nearX, y: nearY }}>
        <motion.div className={`profile-figure ${hasHeroImage ? "has-photo" : "has-fallback"}`} style={reduceMotion ? undefined : { translateY: figureDepth }}>
          {hasHeroImage ? (
            <Image src="/images/profile/neha-hero.webp" alt="Neha A. Yejgar at her analyst workspace" fill priority sizes="(max-width: 780px) 38vw, 18vw" />
          ) : (
            <div className="profile-silhouette" role="img" aria-label="Neha A. Yejgar initials silhouette">
              <span className="silhouette-head" /><span className="silhouette-body" /><strong>NY</strong>
            </div>
          )}
        </motion.div>
        <div className="hero-chair" aria-hidden="true"><i /><span /></div>
      </motion.div>
      <div className="workspace-grain" aria-hidden="true" />
    </motion.div>
  );
}

export function CityGateway() {
  const reduceMotion = useReducedMotion();
  const gatewayRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: gatewayRef, offset: ["start end", "end start"] });
  const cityScale = useTransform(scrollYProgress, [0, 0.55, 1], [0.93, 1, 1.035]);
  const frameOpacity = useTransform(scrollYProgress, [0.05, 0.52, 0.9], [0.88, 0.28, 0]);
  const copyY = useTransform(scrollYProgress, [0.2, 0.65], [34, 0]);
  const copyOpacity = useTransform(scrollYProgress, [0.2, 0.55], [0, 1]);

  return (
    <section ref={gatewayRef} id="experience-preview" className="city-gateway" aria-labelledby="city-gateway-title">
      <motion.div className="gateway-city" style={reduceMotion ? undefined : { scale: cityScale }} aria-hidden="true">
        <div className="gateway-sky" />
        <div className="gateway-buildings">
          {[58, 78, 66, 88, 70, 82, 61, 74, 55].map((height, index) => <i key={index} style={{ height: `${height}%` }}><b /><b /><b /><b /></i>)}
        </div>
        <div className="gateway-street" />
      </motion.div>
      <motion.div className="gateway-window-frame" style={reduceMotion ? undefined : { opacity: frameOpacity }} aria-hidden="true"><i /><i /></motion.div>
      <motion.div className="gateway-copy section-shell" style={reduceMotion ? undefined : { y: copyY, opacity: copyOpacity }}>
        <p className="eyebrow">Professional city · preview</p>
        <h2 id="city-gateway-title">Where I&apos;ve Created Impact</h2>
        <p>Explore the teams, problems, and projects that shaped my analytical journey.</p>
        <a className="gateway-link" href="#experience">Continue to experience <span aria-hidden="true">↓</span></a>
      </motion.div>
    </section>
  );
}
