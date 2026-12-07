# Jake Magri — business systems analysis portfolio

A Next.js Pages Router portfolio focused on business systems analysis, requirements, functional validation and technology delivery support. The existing green/cream visual identity is preserved.

## Run locally

Use Node.js 20.9 or later (validated with Node 24.19.0).

```bash
npm ci
npm run dev
```

Open the local URL printed by Next.js. For a production build:

```bash
npm run build
npm start
```

`npm run build` generates the Next.js build and then the sitemap/robots files. `npm run preview` also runs the built Next.js server. Installed dependencies, build output, and Git history are intentionally excluded from the source archive.

## Content and structure

- `src/pages`: page routes and per-page metadata.
- `src/components`: homepage, experience, contact, navigation, footer, notes, project cards.
- `src/data/projects.js`: project summaries, contribution descriptions, tools, validation considerations, and boundaries. Detail pages are generated from this data at `/projects/[slug]/`.
- `src/data/experience.js`: selected relevant professional experience, skills, selected projects and credentials aligned with the approved résumé.
- `src/data/blogData.js`: professional insights, LinkedIn reflections and engineering design notes. HTML is authored locally, not accepted from users. Sanitize it before using untrusted CMS content.
- `src/components/SiteHead.js`: canonical URLs and social/search metadata for career pages.
- `src/styles` and component CSS modules: global and local styles.
- `public`: downloadable résumé and retained image/video assets.
- `public/documents/jake-magri-resume.pdf`: approved Business Analyst résumé; replace only with an explicitly approved new version.
- `docs/software-resume.tex`: historical software-focused résumé source, not the source of the current PDF. Do not compile it over the current PDF.
- `docs/CONSULTING_CONTENT_REVIEW.md`: content preservation review and validation checklist.
- `scripts/audit-content.mjs`: dependency-free content audit; run `node scripts/audit-content.mjs`.
- `docs/SITE_REVIEW.md`: review findings, changes, and validation limits.
- `docs/ORIGINAL_FILE_INVENTORY.json`: original archive inventory with content hashes.

## Routes

`/`, `/portfolio/`, `/projects/[slug]/`, `/resume/`, `/blogs/`, `/blogs/[slug]/`, `/case-studies/` (how I work), `/resources/`, `/contact/`, `/consulting/`.

The contact form opens an email draft using the visitor's email application. It has no submission backend and does not send or store messages itself. Direct email is also visible.

## Deployment

This source retains the existing Netlify Next.js setup. `netlify.toml` uses `npm run build` so the postbuild sitemap step also runs. Keep the existing Netlify project and domain configuration; no hosting migration is needed. Deployment remains controlled by the existing Netlify project; review and merge the feature branch before production deployment.

No environment variables are required for the current static content. Links to external services and social profiles should be checked before publishing.
