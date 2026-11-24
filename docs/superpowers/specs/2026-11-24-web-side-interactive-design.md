# Web side redesign: interactive, "built in front of you"

**Date:** 2026-11-24 · **Status:** draft, awaiting Malik's approval

## Intent
The Web side of malikanas553.github.io is for mostly non-technical small-business clients. It has to hook them by letting them do something, not just read. They watch a website get built for their own business, step inside Malik's real sites, and end by sending him a brief.

Four looks were rejected before this one:
- neon / orbiting logos ("AI")
- paper / terracotta / handwriting ("too crafted")
- Linear
- Apple ("doesn't fit")

Malik liked the clickable prototype at `.superpowers/brainstorm/670-1795528476/content/spike-build-and-fly-v3.html` and asked for it to be built into the site.

## Goals
- **Hero, an introduction to Malik (decided by Malik):**
  - His name, what he does in plain words, and a short, warm intro.
  - The cut-out portrait `public/media/profile-removebg.png` *(my call)*.
  - Two buttons: "See my work" and "Start a project".
  - Facts only from the CV (Coventry First Class / valedictorian, based in Sofia, works remotely).
  - The hero enters once on load. No scroll animation.
- **"Watch it build itself" (the section below the hero, decided by Malik):** the visitor types a business name and picks a type. Scrolling builds a sample site in five steps, ending in "Live" plus a phone view.
- **Work, "Step inside the work":** scrolling zooms into a laptop showing eTech until it fills the screen. Then a phone swings in with the **live** URIT site at phone width.
- **Before → after drag:** a dated sample site with a handle that reveals a clean redesign, aimed at visitors who already have a site.
- **Chat-style brief:** the five brief questions appear as message bubbles one at a time. It ends with "Send to Malik" (opens a pre-filled email) plus "Copy brief" for phones with no mail app set up.
- **Restyled sections:** services, how it works, about and FAQ are kept, in the prototype's look.

## Non-goals
- The Embedded side (3D board) is not changed.
- No new projects or content beyond what exists.

## Anti-goals (a failure even if it works)
- It looks AI-made: glow blobs, gradient text, emoji-heavy UI, orbiting badges.
- It reads like a copy of another brand (Apple, Linear) or of the reference portfolio.
- Animation gets in the way of reading on a phone, or scrolling feels hijacked.
- It invents testimonials, prices, client counts or stats.

## Constraints
- **Content:** facts only from the CV, LinkedIn and the old portfolio. Projects shown: eTech and URIT. No source-code links, no Etooplay, no tech/stack names in the hero, plain language.
- **Stack:** React 18 + Vite + Tailwind + framer-motion. Web mode is lazy-loaded via `src/App.tsx`, and `?mode=web` deep-links to it.
- **Mobile:** 375px with no sideways scroll, tap targets ≥ 44px, AA contrast, and `prefers-reduced-motion` shows the finished states with no motion.
- **Live iframes:** eTech and URIT are same-origin under malikanas553.github.io. The existing fresh-load and reveal fixes in `src/three/Computer.tsx` are the reference for loading them reliably.
- **Commits:** authored as Malik Babiker, no co-author line.
- **Release:** published first to `malikanas553.github.io/preview/` (marked noindex; the deploy must not wipe the main site). It goes to the main site only after Malik approves the preview.

## Approaches considered
- **A · The prototype's look becomes the whole Web side (chosen).** The only look Malik hasn't rejected, and one coherent page.
- **B · Drop the two pieces into the current live Web side (paper/terracotta).** Faster, but it clashes with a look he rejected.
- **C · Start from the dark Linear-style version in the working tree.** That direction was rejected.

## Decided
- **Page order:**
  1. hero (intro about Malik)
  2. build it live
  3. "Step inside the work" (dark)
  4. before → after
  5. services
  6. how it works
  7. about (a short follow-on to the hero intro: CV facts; no repeated photo)
  8. FAQ
  9. chat brief
  10. footer
- **Look:**
  - off-white page `#f6f5f2`, near-black ink `#121212`, muted `#6b6b6b`, hairlines `#e4e1da`
  - one blue accent `#2457ff`
  - the work section on `#0f0f10`
  - Inter, with extra-bold tight headlines as in the prototype
- **Mode toggle:** a light variant on the Web side.
- **Working tree:** the dark Linear-style restyle in `src/web/` and `src/index.css` / `theme.js` (uncommitted, never deployed) is dropped.
  - The Web side is rebuilt from the prototype.
  - The Embedded side returns to its deployed state.

## Answers and calls (from the builder check)

### Repo and baseline
- The real repo is the clone of `malikanas553.github.io` at `D:/cache/claude/claude/d777bf435955abfa/c6d43ea7-aae0-4097-a693-75464a477dec/scratchpad/ghio`. Its `main` branch is the deployed baseline.
- `D:\Portfolio\Revamped_Portfolio` is the working copy, and it is not a git repo.
- Embedded files (`src/index.css`, `src/theme.js`, `tailwind.config.js`, `src/components/*`, `src/three/*`, `index.html`) are restored from ghio `main`.
- The dark Linear restyle was never committed, so dropping it loses nothing deployed.

### Preview deploy *(my call)*
- A `preview` branch in ghio, with its own workflow that builds with `vite build --base=/preview/` and deploys with peaceiris `destination_dir: preview` + `keep_files: true`.
- The existing main workflow also gets `keep_files: true`, so neither deploy wipes the other.
- The preview page carries `<meta name="robots" content="noindex">`.
- `?mode=web` works under `/preview/` (the query string is unaffected).
- Absolute `/media/...` paths resolve to the main site's media, which exists, so they are fine.
- **Promote** means merging `preview` into `main`.

### Prototype vs spec *(my call)*
- The written spec wins.
- No emoji. Sample-site cards use plain text labels, or small inline line icons where an icon helps.
- The page UI uses Inter only.
- The sample sites inside the frames may use their own font (Fraunces), because they are content, like a client's site.

### Business types and sample copy *(my call)*
- The types are Café, Clinic, Online course and Shop.
- Sample headlines are clearly sample content for a fictional business, with no stats, prices or claims.
- The name field allows 28 characters.
- An empty name falls back to "Your Business".
- The URL slug is lowercase alphanumerics + `.com`.

### Five steps
- The steps are: Plan the pages → Lay out the structure → Write your words → Add your look → Go live.
- Stage 0 is the bare skeleton before step 1.
- Reduced motion shows the finished, live state.
- The dot indicator on the work section is separate, with 4 dots, one per phase.

### Live iframes *(my call)*
- Extract the fresh-stamp, broken-asset and reveal helpers from `Computer.tsx` into a shared module and use them in both places.
- **Laptop:** uses the screenshot (`public/media/etech.png`) while zooming, for smoothness.
- **Phone:** shows the live URIT iframe at 390px, with the screenshot underneath until it loads.
- **Reduced motion:** static layout, with screenshots plus "Open the live site" links.

### Brief *(my call)*
- Reuse the five questions, options and mailto body from the deployed `src/web/Brief.tsx` (ghio `main`), presented as chat bubbles.
- **Copy brief:** writes the same text with `navigator.clipboard`. If that fails, it falls back to a selected `<textarea>` with a "Copied" or "Select and copy" message.

### Mode toggle *(my call)*
- Reuse the existing `ModeToggle`: white pill, ink text and a blue thumb on the Web side.
- The dark work section stays dark under it.

### Before → after *(my call)*
- Uses a fictional, unbranded business, "Corner Bakery".
- The handle works with a mouse, touch and the keyboard (arrow keys), and has an accessible label ("Drag to compare before and after").

### Mobile scroll (decided by Malik)
- The build-it-live section and the laptop zoom stay pinned and scroll-driven on phones too.
- They are shorter there: about 2 screens of scroll each (vs about 4–5 on desktop), so the page never feels stuck.

## Left to the builder
- Component split inside `src/web/`.
- Exact scroll lengths and easing.
- How the before/after sample sites are drawn: plain HTML/CSS mock sites with no stock photos, and nothing branded as a real company.
- Copy for the services, steps, about and FAQ sections, reused from the current Web side where it is already approved.
- Implementing the reduced-motion fallbacks.
