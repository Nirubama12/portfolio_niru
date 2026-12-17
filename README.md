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

The résumé download buttons serve `public/Nirubama_Anbhazhakan_Resume.pdf` (set by `profile.resume`).
Replace that file to update it, or set `resume: ""` to hide the buttons.

## Deployment

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`
(Pages source: **GitHub Actions**). Live at https://nirubama12.github.io/portfolio_niru/.
