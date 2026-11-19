# Nirubama Anbhazhakan · Portfolio

Personal portfolio site built with **React 19 + TypeScript + Vite**.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Updating content

All text (bio, skills, projects, experience) lives in [`src/data/profile.ts`](src/data/profile.ts).
To add a link to a project, add a `links` field, e.g.
`links: [{ label: "Code", url: "https://github.com/Nirubama12/driftlens" }]`.

To add a downloadable résumé, put it at `public/resume.pdf` and link it from `src/components/Hero.tsx`
using ``${import.meta.env.BASE_URL}resume.pdf``.

## Deployment

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.
In the repo settings, set **Pages → Source** to **GitHub Actions**.
