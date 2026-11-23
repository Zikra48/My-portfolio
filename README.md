# Zikra — Personal Portfolio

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
- `src/data/projects.ts` — Featured projects (`ExamSphere AI`, `AI Quiz Generator`, `DecisionVerse`, `StudyFlow AI`, `Math Visualized`)
- `src/data/learning.ts` — Academic studies and certification placeholders
- `src/data/contact.ts` — Contact links (`GitHub`, `Portfolio`, `LinkedIn`, `Email`)

Search for `TODO:` across `src/data/` to locate every placeholder ready to fill in.

## Deploying to GitHub Pages

The repository includes `.github/workflows/deploy.yml`, which runs `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages` on pushes to `main`.

1. In GitHub repository settings, open **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push changes to `main` (or run **Deploy Portfolio to GitHub Pages** manually from **Actions**).

Production builds use `base: '/My-portfolio/'` in `vite.config.ts` so all assets resolve cleanly at `https://zikra48.github.io/My-portfolio/`.
