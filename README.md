# Zikra Haroon — Personal Portfolio

A responsive single-page portfolio built with React 18, TypeScript (strict), Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Getting Started

### Prerequisites

- Node.js 20+ (Node.js 22 recommended)
- npm

### Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Available Scripts

- `npm run dev` — Start the Vite development server on port 3000
- `npm run build` — Run strict TypeScript typechecking (`tsc --noEmit`) and build to `dist/` with `base: '/My-portfolio/'`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript typechecking (`tsc --noEmit`)

## Editing Content (`src/data`)

All portfolio content lives in typed data modules under `src/data/`:

- `src/data/site.ts` — Name, role, headline, navigation links, and About bento content
- `src/data/skills.ts` — Grouped technical skills across Programming, Web Development, AI & Machine Learning, Data Analytics, and Tools
- `src/data/projects.ts` — Featured projects (`ExamSphere AI`, `AI Quiz Generator`, `DecisionVerse`, `StudyFlow AI`)
- `src/data/learning.ts` — Academic background (`BS Mathematics`, Bahauddin Zakariya University) and applied AI development
- `src/data/contact.ts` — Contact links (`GitHub`, `Portfolio`, `LinkedIn`, `Email`)

## Deploying to GitHub Pages

The repository includes `.github/workflows/deploy.yml`, which builds the Vite bundle and deploys `./dist` via `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages` on pushes to `main`.

1. In your GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment → Source**, switch from **Deploy from a branch** to **GitHub Actions**.
3. Commit and push all files (including `package-lock.json` and `.github/workflows/deploy.yml`) to `main` — or trigger **Deploy Portfolio to GitHub Pages** manually under **Actions**.

Production builds use `base: '/My-portfolio/'` in `vite.config.ts` so all assets resolve cleanly at `https://zikra48.github.io/My-portfolio/`.
