<!-- Auto-generated guidance for AI coding agents. Ask the repo owner before making major changes. -->
# Copilot / AI agent instructions — Portfolio site

Short, targeted guidance to help AI agents be productive in this codebase.

1) Big picture
- This is a single-page React + Vite + TypeScript portfolio app. See `src/App.tsx` for the page composition: top-level `Navigation` plus section components (e.g. `src/sections/About.tsx`).
- Sections are anchored by `id` attributes (example: `id="about"`) and rely on DOM scrolling rather than client-side routing. Do not convert these to routes unless you update `Navigation` and scroll logic.

2) Build / dev / lint
- Dev: `npm run dev` (runs `vite`).
- Build: `npm run build` (runs `vite build`).
- Preview: `npm run preview`.
- Lint: `npm run lint` (ESLint config is project-root based). Typecheck: `npm run typecheck` uses `tsconfig.app.json`.

3) Key conventions & patterns (do follow these)
- Component layout: `src/components/*` are small reusable UI pieces; `src/sections/*` are page sections rendered in `App.tsx`.
- Section IDs: Keep section `id`s stable (`home`, `about`, `projects`, `skills`, `extracurriculars`, `contact`). `Navigation` relies on these exact IDs for `scrollIntoView` and active-section detection.
- Animations: Tailwind + custom utility classes are used. See `src/index.css` for custom classes (`fade-in`, `fade-in-right`, `scale-in`, `stagger-child`, etc.) and reuse those rather than adding ad-hoc CSS rules.
- Scroll visibility: `useScrollAnimation` (in `src/hooks/useScrollAnimation.ts`) returns `{ ref, isVisible }` and uses an `IntersectionObserver` (threshold 0.1) and unobserves after first intersect. Attach `ref` to the element and conditionally add animation classes when `isVisible` is true.

4) Vite / dep quirks
- `vite.config.ts` excludes `lucide-react` from `optimizeDeps`. If you add new packages that cause dev bundling issues, check `vite.config.ts` and `optimizeDeps.exclude`/`include` first.

5) External integrations
- `@supabase/supabase-js` is listed in `package.json`. If you wire Supabase in, follow env var conventions (do not commit keys). Search for usage before adding duplication.

6) Styling and layout patterns
- Container pattern: `container mx-auto px-6` is used widely — follow it for consistent horizontal padding.
- Buttons / nav items use utility-first Tailwind classes and conditional classnames for active/hover states (see `src/components/Navigation.tsx`).

7) Safe changes and pitfalls to avoid
- Do not rename section IDs or remove the `scroll-behavior` CSS in `src/index.css` without updating `Navigation`'s `scrollToSection` logic.
- Avoid adding client-side routing (React Router) without updating the whole scroll/active-section logic; the app is structured as a single-page scroller.
- Because `useScrollAnimation` unobserves after the first intersection, components expecting repeat animations must use a different pattern.

8) Where to look for context
- Entry/composition: `src/App.tsx`
- Navigation and scroll logic: `src/components/Navigation.tsx`
- Hooks: `src/hooks/useScrollAnimation.ts`
- Styles + custom animations: `src/index.css`
- Build/dev: `package.json`, `vite.config.ts`, `tsconfig.app.json`

If anything here is unclear or you want different agent behavior (e.g., be more aggressive editing, or prefer opening PRs first), tell me which parts to adjust.
