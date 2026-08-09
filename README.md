# Neha A. Yejgar — Analytics Universe Portfolio

A production-ready, data-driven portfolio for **Neha A. Yejgar**, designed as one connected universe: a modern analyst workspace opens into a futuristic professional city, an innovation lab, an education district, a community district, and a final return to mission control at night.

The site supports two modes that share the same content and components:

- **Recruiter View** — a faster, quieter scan of professional summary, evidence, experience, projects, skills, education, and contact.
- **Interactive Journey** — the full workspace, city, career flight path, skill network, project lab, and community experience.

The selected mode is saved in the visitor’s browser. The interface respects reduced-motion preferences, supports keyboard navigation, and keeps all visual interactions available through normal navigation and text controls.

## Technology

- Next.js App Router
- React and TypeScript
- Tailwind CSS with a custom design layer
- Framer Motion
- Lucide React icons
- Recharts
- Vercel-ready static/server rendering

No Three.js scene is used. The environment is built with lightweight CSS shapes and transforms to keep the initial experience fast.

## Local setup

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Create a production build with:

```bash
npm run build
npm start
```

## Content editing

Most public content lives in structured TypeScript files under `src/data/`:

| File | What to edit |
|---|---|
| `profile.ts` | Name, headline, summary, contact details, resume availability, top metrics, working approach, recruiter value panel |
| `experience.ts` | Organizations, roles, dates, responsibilities, tools, initiatives, measured and operational impact |
| `projects.ts` | Case studies, business and technical views, metrics, limitations, tools, and future links |
| `skills.ts` | Skill domains, individual capabilities, and featured skill filters |
| `education.ts` | Degrees, dates, coursework, and learning outcomes |
| `leadership.ts` | Leadership and community activities, contributions, and cross-links |
| `certifications.ts` | Courses, issuer details, status, dates, and credential URLs |
| `journey.ts` | Career flight-path stops and the connection between them |
| `types.ts` | Shared content types and the three impact labels |

The impact labels are intentional:

- `measured` — a source-backed number from professional work.
- `operational` — a supported contribution without an exact measurement.
- `demonstrated` — potential illustrated by a portfolio or academic project, not a production outcome.

Keep those distinctions intact when editing content.

### Add contact details

Edit `src/data/profile.ts`:

```ts
contact: {
  email: "your-real-email@example.com",
  phone: "", // Leave empty to hide it.
  linkedin: "https://www.linkedin.com/in/your-profile",
  github: "https://github.com/your-profile",
  resumeUrl: "/resume/neha-yejgar-resume.pdf",
  resumeAvailable: true,
}
```

Empty contact values are not rendered. A phone number remains hidden unless you explicitly add it.

## Add or remove projects

Each project in `src/data/projects.ts` follows the `Project` type in `src/data/types.ts`.

1. Duplicate an existing project object.
2. Give it a unique `id`.
3. Add business framing, technical details, impact type, limitations, and tools.
4. Add verified `demoUrl` or `repositoryUrl` values only when they exist.
5. Delete a project object to remove it from the site.

The skill map automatically finds projects from their `tools` tags. Use consistent names such as `Power BI`, `Python`, or `SQL` to keep the mapping useful.

## Adding images

Place optimized public images in these folders:

```text
public/images/profile/
public/images/projects/
public/images/experience/
public/images/leadership/
public/images/education/
public/certificates/
```

Recommended formats:

- WebP or AVIF for screenshots and photographs.
- 1600 × 1000 px for wide dashboard images.
- 1200 × 1200 px for profile or square card imagery.
- Keep most files below 300 KB when practical.
- Write concise, descriptive alt text when wiring images into components.

The current build intentionally uses polished CSS placeholders instead of fabricated screenshots or a generated face. Update `PortfolioClient.tsx` with Next.js `Image` components after real files are added.

## Resume setup

1. Add the real PDF as `public/resume/neha-yejgar-resume.pdf`.
2. In `src/data/profile.ts`, set `resumeAvailable: true`.
3. If you use another filename, update `resumeUrl` at the same time.
4. Run the site and confirm that the navigation resume button downloads the correct file.

Until those steps are complete, the resume control stays hidden and does not link to a missing file. This portfolio currently keeps it disabled because Neha uses tailored resumes for different roles.

## Contact form setup

Without configuration, the form copies a formatted message to the visitor’s clipboard. To send messages through a form service, create `.env.local` and set:

```bash
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://your-form-service-endpoint
```

Do not commit secret keys. The included `.env.example` documents the optional public endpoint.

## GitHub deployment

1. Create a new empty GitHub repository.
2. From this project folder, initialize Git.
3. Add and commit the files.
4. Add your new remote repository.
5. Push the `main` branch.

```bash
git init
git add .
git commit -m "Initial portfolio build"
git branch -M main
git remote add origin [GITHUB_REPOSITORY_URL]
git push -u origin main
```

Replace `[GITHUB_REPOSITORY_URL]` with the repository URL created in GitHub.

## Vercel deployment

1. Sign in to Vercel.
2. Select **Add New → Project**.
3. Import the GitHub repository.
4. Confirm that Vercel detects **Next.js**.
5. Add `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` only if you configured a form service.
6. Optionally add `NEXT_PUBLIC_SITE_URL` with the final custom domain.
7. Select **Deploy**.
8. Add a custom domain later from the project’s domain settings if desired.

No custom `vercel.json` is necessary.

## Updating the live site

Edit the data or components, commit, and push:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

Each push to the production branch automatically starts a new Vercel deployment. Use a feature branch or pull request when you want a preview URL before publishing to production.

## Pre-launch checklist

- Add and verify email, LinkedIn, and GitHub URLs.
- Keep the resume control disabled while using tailored resumes, or add one version only if the portfolio strategy changes.
- Review all dates and metrics against the latest resume.
- Add only real credential issuers, dates, URLs, and certificate images.
- Add verified project repository/demo links and real screenshots.
- Test the contact form endpoint, if configured.
- Run `npm run build`.
- Test keyboard navigation, mobile layout, both exploration modes, and reduced motion.
- Run Lighthouse against the deployed production URL.

## Project structure

```text
src/
  app/
    globals.css
    icon.tsx
    layout.tsx
    opengraph-image.tsx
    page.tsx
    robots.ts
    sitemap.ts
  components/
    Drawer.tsx
    Navigation.tsx
    PortfolioClient.tsx
  data/
    certifications.ts
    education.ts
    experience.ts
    journey.ts
    leadership.ts
    profile.ts
    projects.ts
    skills.ts
    types.ts
  lib/
    site.ts
public/
  certificates/
  images/
  resume/
```
