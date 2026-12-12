# Muhammad Qais — 3D Personal Portfolio

Interactive 3D portfolio built with **Vite**, **React**, **TypeScript**, **React Three Fiber**, **drei**, **GSAP ScrollTrigger**, **Framer Motion**, and **Tailwind CSS**.

## Local Setup

```bash
npm install
npm run dev
```

Build and lint checks:

```bash
npm run lint
npm run build
```

## Editing Content (`src/data/portfolio.ts`)

All personal details, education/program milestones, skills, and projects are centralized in `src/data/portfolio.ts`:

- `PROFILE`: Update your name, role, location, bio, **contact email** (search for `TODO`), GitHub, and LinkedIn URLs.
- `ABOUT_MILESTONES`: Add or update education, competitions, fellowships, or open-source highlights.
- `SKILLS`: Add or edit skills, categories (`Frontend`, `Backend & DB`, `Tools & APIs`), and orbital parameters.
- `PROJECTS`: Add, reorder, or update project descriptions, tech stacks, `repoUrl`, optional `liveUrl` (controls the `Live` badge), and `previewTheme`.

## Deployment

### Vercel (Default)

The project is preconfigured for Vercel (`vercel.json` + `base: '/'` in `vite.config.ts`). Connect the repository in Vercel or run:

```bash
npx vercel
```

### GitHub Pages

If deploying to `https://<username>.github.io/<repo-name>/`, update `base` in `vite.config.ts`:

```ts
export default defineConfig({
  base: '/<repo-name>/',
  // ...
});
```

## Assumptions

- **Contact Email:** Configured to `qaismohib340@gmail.com` in `src/data/portfolio.ts`.
- **LinkedIn Access:** LinkedIn blocks automated scraping, so bio, education (`Lahore Garrison University`), programs (`IntraTech 3.0`, `TYM Fellowship / NAVTTC`, `Hacktoberfest`), and projects were grounded directly from public GitHub repositories (`MQaisMohib`). No unverified work experience was added.
- **3D Typeface:** `helvetiker_bold.typeface.json` from `three/examples/fonts` is bundled locally in `public/fonts/` so `<Text3D>` works offline and on Vercel without remote font fetches.
- **Project Previews:** Because repository screenshots are not available, each project card renders a custom CSS/SVG gradient preview.
