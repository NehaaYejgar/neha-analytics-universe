# Neha Yejgar — Project Atlas Portfolio

Project Atlas is a story-led analytics portfolio built with Next.js, React, and TypeScript. It keeps the warm ivory, forest, and brass editorial language established in Build 1 and extends it through impact, selected work, process, professional journey, capabilities, community, education, tailored résumé paths, and contact.

The site is intentionally not a dashboard gallery or a résumé replica. Its narrative moves through a clear sequence:

1. Who is Neha?
2. What impact has she created?
3. What problems has she explored?
4. How does she think?
5. Where did she build the experience?
6. What capabilities support the work?
7. Who is she beyond work?
8. How can someone start a conversation?

## Technology

- Next.js App Router
- React and TypeScript
- CSS design system with responsive editorial layouts
- Static project routes with metadata
- Vercel-ready build output

## Local development

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Quality checks:

```bash
npm run lint
npm run build
```

## Content architecture

The curated public story is in `src/content/atlas.ts`. It contains:

- impact evidence;
- the featured-work inventory;
- optional case-study fields;
- the six-step working approach;
- corrected experience labels and Accenture role progression;
- capability panels;
- leadership, community, and personal themes;
- education and verified continuous learning.

Legacy structured source material remains under `src/data/` for reference. Public portfolio routes use the curated Atlas content model so missing evidence can be omitted rather than guessed.

## Project routes

Each selected-work item has a static detail route:

- `/work/austin-fc`
- `/work/tax-analytics`
- `/work/cte-explainer`
- `/work/amazon-promotion`
- `/work/login-risk`

The model supports optional live, GitHub, and LinkedIn URLs. A link is rendered only when a verified URL is present. Recreated analytical visuals are labeled `RECREATED PROJECT VIEW` and do not represent production screenshots.

## Accuracy rules

- Professional experience, internships, volunteer experience, student leadership, community service, portfolio projects, independent projects, and interactive projects are labeled distinctly.
- Project management is presented as a capability, never as a job title.
- Accenture is one employer with an internal progression from Application Development Associate to Data Analyst. Quality assurance and automation are part of that foundation, not a fabricated role.
- Austin FC is explicitly identified as independent portfolio work with no affiliation.
- Demonstrated project value is not presented as a production outcome.
- Missing fields stay hidden or are marked for verification.

## Résumé strategy

Neha uses tailored résumés. The public site therefore offers two intentional request paths:

- Data / BI Résumé
- Business Analysis / Project Delivery Résumé

Both currently open a pre-addressed email. No public résumé PDF is linked.

## Verified contact links

- Email: `nehaayejgar@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/neha-yejgar`
- GitHub: `https://github.com/NehaaYejgar`

## Launch content status

No required public content is currently outstanding. Project source URLs, screenshots, and repository links are intentionally omitted because verified public artifacts are not available. The hospital supporting the health-awareness work remains unnamed by choice. Tailored résumés continue to use the request-by-email strategy.

## Responsive and accessibility behavior

- Desktop navigation becomes a keyboard-accessible mobile menu below 1100px.
- Capability tabs support Arrow Up, Arrow Down, Home, and End on desktop; native accordions are used on mobile.
- Project layouts stack on smaller screens without horizontal overflow.
- Visible focus styles, semantic landmarks, a skip link, reduced-motion handling, descriptive image alt text, and forced-colors fallbacks are included.

## Deployment

The existing GitHub/Vercel architecture is unchanged. A push to the connected production branch triggers the normal Vercel deployment; no custom `vercel.json` is required.
