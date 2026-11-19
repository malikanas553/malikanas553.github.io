# Malik Babiker: Portfolio

Interactive 3D portfolio: embedded projects are chips on a circuit board; plugging into the /web port turns the board into a computer that shows the live web projects. Built with React, Vite, TypeScript, Tailwind, Three.js (react-three-fiber) and Framer Motion.

## Run
    npm install
    npm run dev      # http://localhost:5173
    npm run build    # type-check + production build to dist/

## Edit content
- Projects: `src/data/projects.ts` (embedded entries become board chips; web entries with `live` + `screenshot` become browser tabs)
- Bio, experience, skills, awards: `src/data/profile.ts`
- Images: drop files into `public/media/` and reference them as `/media/<file>`
- CV: export your CV to `public/cv.pdf`

Search for `TODO` to find spots that still need real photos or details.

## Deploy (GitHub Pages)
Push to the `main` branch of the `malikanas553.github.io` repo. `.github/workflows/deploy.yml` builds the site and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves.
