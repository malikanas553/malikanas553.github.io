# Web Side Interactive Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the Web mode of malikanas553.github.io as an interactive, light page:
- an intro hero
- the "Watch it build itself" section
- the "Step inside the work" fly-in
- before → after
- the restyled sections
- a chat-style brief

Publish it to `/preview/` for Malik's approval.

**Architecture:**
- Pure logic (scroll → stage maps, slug, brief text, fly-in transforms) lives in `src/web/logic.ts` and is unit-tested with Vitest.
- The React sections in `src/web/` render from that logic with framer-motion and sticky scroll containers.
- Iframe helpers are extracted from `src/three/Computer.tsx` into `src/lib/liveFrame.ts` and shared by both sides.
- A `preview` branch with its own workflow deploys to `gh-pages/preview/`.

**Tech Stack:** React 18.3, Vite 5.4, TypeScript 5.6, Tailwind 3.4, framer-motion 11.11, Vitest (new dev dependency), GitHub Actions + peaceiris/actions-gh-pages@v3.

**Spec:** `docs/superpowers/specs/2026-11-24-web-side-interactive-design.md` (approved)

**Repo:** all work happens in the git clone `D:/cache/claude/claude/d777bf435955abfa/c6d43ea7-aae0-4097-a693-75464a477dec/scratchpad/ghio` (called **ghio**) on a new branch `preview`, cut from `main`. At the end, the changed files are mirrored back to the working copy `D:\Portfolio\Revamped_Portfolio`. Commit author: `-c user.name="Malik Babiker" -c user.email="malikanas553@gmail.com"`. **No Co-Authored-By line.**

## Global Constraints
- **Colours:**
  - page `#f6f5f2`; ink `#121212`; muted `#6b6b6b`; hairline `#e4e1da`; accent `#2457ff`
  - work section background `#0f0f10`
  - live badge `#18a058`
- **Fonts:**
  - The page UI uses Inter only, with extra-bold display headlines and negative tracking.
  - Sample sites inside frames may use Fraunces.
- **No emoji anywhere.** No glow, no gradient text, no orbiting badges. No invented testimonials, prices, stats or client counts.
- **Copy:** plain language. No tech or stack names in the hero. Facts only from the CV:
  - First Class Honours and valedictorian, Coventry University
  - top 10% in IEEEXtreme
  - based in Sofia, works remotely
- **Projects:** eTech (`https://malikanas553.github.io/etech/`, `/media/etech.png`) and URIT (`https://malikanas553.github.io/urit/`, `/media/urit.png`) only. No source links, no Etooplay.
- **Phones (≤ 767px):** no horizontal scroll at 375px, controls ≥ 44px tall, AA contrast.
- **Pinned scroll sections:** desktop height 420vh (build) and 520vh (fly); phone height 220vh each.
- **`prefers-reduced-motion: reduce`:** the finished states with no animation. The build section shows the "Live" state. The fly section shows static screenshots with "Open the live site" links.
- **Embedded mode is untouched.** Files under `src/three/`, `src/components/`, `src/theme.js`, `tailwind.config.js` and `src/index.css` change only as listed in Tasks 1–2.

## Review Focus
1. **Empty or long business names:** an empty name shows "Your Business" and `yourbusiness.com`. A 28-character name or emoji input must not break the layout or the slug. Tested in Task 3 (`slugFor`) and checked at 375px in Task 9.
2. **A live iframe that fails, or is slow:** the screenshot stays visible and the page never shows a blank white frame. Covered in Task 2 (helpers) and Task 6 (the phone in the fly-in).
3. **No mail app on the phone:** "Copy brief" works, and falls back to a selectable textarea when `navigator.clipboard` is missing or rejects. Tested in Task 3 (`briefText`) and Task 8.
4. **Resizing or rotating mid-scroll:** the pinned sections recompute their scale and progress on `resize`, and nothing ends up offscreen. Tested in Task 3 (`flyTransform` uses the viewport size) and checked in Task 9.
5. **Keyboard users:** the before/after handle moves with the arrow keys, the brief can be completed without a mouse, and focus rings are visible. Covered in Tasks 7 and 8.

---

### Task 1: Baseline, Vitest and preview deploy

**Files:**
- Create: `.github/workflows/preview.yml`
- Modify: `.github/workflows/deploy.yml` (add `keep_files: true` under `with:`)
- Modify: `package.json` (add devDependency `vitest@2.1.8`, script `"test": "vitest run"`)
- Modify: `index.html` (load Inter 400–800 and Fraunces 600 from Google Fonts. Add `<meta name="robots" content="noindex">` only when `import.meta.env.BASE_URL === '/preview/'`: inject it in `src/three/main.tsx`, since `index.html` is static.)

**Interfaces:**
- Produces: the `npm test` command, and the `preview` branch, which deploys to `https://malikanas553.github.io/preview/`.

- [ ] **Step 1:** In ghio, run `git checkout main && git pull && git checkout -b preview`.
- [ ] **Step 2:** Write `preview.yml`. It triggers on push to `preview`. It is the same job as `deploy.yml`, except the build runs `npx tsc -p tsconfig.json --noEmit && npx vite build --base=/preview/`, and peaceiris gets `destination_dir: preview` and `keep_files: true`.
- [ ] **Step 3:** Add `keep_files: true` to `deploy.yml`.
- [ ] **Step 4:** Run `npm i -D vitest@2.1.8`, then `npm test`. Expected: "No test files found", exit code 1. That is acceptable until Task 3.
- [ ] **Step 5:** Run `npm run build`. Expected: the build succeeds.
- [ ] **Step 6:** Commit with the message "Add preview deploy and test runner", then `git push -u origin preview`. Then `gh run watch` (latest run). Expected: success, and `curl -s https://malikanas553.github.io/preview/ | grep -c assets/index-` returns 1. The main site must still return 200 at `/`.

### Task 2: Shared live-frame helpers

**Files:**
- Create: `src/lib/liveFrame.ts`
- Modify: `src/three/Computer.tsx` (import the helpers instead of defining them locally. No behaviour change.)
- Test: `src/lib/liveFrame.test.ts`

**Interfaces:**
- Produces:
  - `freshUrl(url: string, stamp: number): string`
  - `assetsBroken(frame: HTMLIFrameElement): boolean`
  - `revealInside(frame: HTMLIFrameElement): void`
  - These are moved verbatim from `Computer.tsx` lines 29–70.

- [ ] **Step 1:** Write the test `freshUrl adds or appends v=`:
  - `freshUrl('https://a.b/x/', 5)` should be `'https://a.b/x/?v=5'`
  - `freshUrl('https://a.b/x/?q=1', 5)` should be `'https://a.b/x/?q=1&v=5'`
- [ ] **Step 2:** Run `npm test`. Expected: FAIL, module not found.
- [ ] **Step 3:** Move the three functions into `src/lib/liveFrame.ts` and import them in `Computer.tsx`.
- [ ] **Step 4:** Run `npm test` and `npm run build`. Expected: PASS, and the build succeeds.
- [ ] **Step 5:** Commit with the message "Share live-frame helpers".

### Task 3: Pure scroll and brief logic

**Files:**
- Create: `src/web/logic.ts`
- Test: `src/web/logic.test.ts`

**Interfaces:**
- Produces:
  - `type Kind = 'cafe' | 'clinic' | 'course' | 'shop'`
  - `slugFor(name: string): string`: lowercase a–z0–9 only, plus `.com`. An empty result gives `yourbusiness.com`.
  - `displayName(name: string): string`: trimmed, at most 28 characters. Empty gives `'Your Business'`.
  - `buildStage(p: number): 0|1|2|3|4|5`: thresholds `<.12→0, <.3→1, <.5→2, <.7→3, <.88→4, else 5`. `p` is clamped to 0–1.
  - `wordsShown(p: number, total: number): number`: `ceil(clamp((p-.3)/.17) * total)`, and 0 when the stage is below 2.
  - `flyTransform(p: number, vw: number, vh: number, laptopW: number): { laptop: { x: number; y: number; s: number; o: number }; phone: { off: number; rot: number; o: number }; cap: 0|1|2 }`
    - `fill = max(vw/(laptopW*.956), vh/(laptopW*.956*.625))*1.02`
    - `a = ease(clamp(p/.3))`, `c = ease(clamp((p-.5)/.22))`, `d = ease(clamp((p-.62)/.3))`
    - `s = lerp(lerp(1, fill, a), .62, c)`
    - `x = -50 - 38c`, `y = -50 + 4a - 4c`, `o = 1 - .6d`
    - `phone.off = vw*(.7(1-d)+.1d)`, `rot = 14(1-d)`, `phone.o = d`
    - `cap`: 1 when `.3 < p < .56`, 2 when `p > .84`, else 0
    - `ease` is the cubic in-out used in the prototype.
  - `briefText(a: { needs: string[]; kind: string; extras: string[]; when: string; name: string; note: string }): string`: the same lines as the deployed `src/web/Brief.tsx` mailto body.
  - `mailtoBrief(a): string`: subject `Website project from <name>` (or `Website project` when the name is empty), body `briefText(a)`, both URL-encoded.

- [ ] **Step 1:** Write the tests:
  - `slugFor("Layla's Bakery")` gives `'laylasbakery.com'`; `slugFor('  ')` and `slugFor('☕☕')` give `'yourbusiness.com'`
  - `displayName('')` gives `'Your Business'`; the length of `displayName('x'.repeat(40))` is 28
  - `buildStage(-1)` is 0, `buildStage(.2)` is 1, `buildStage(.95)` is 5, `buildStage(2)` is 5
  - `wordsShown(.2, 4)` is 0, `wordsShown(.47, 4)` is 4
  - `flyTransform(0, 1280, 800, 620).laptop.s` is 1; at p = .4 the scale is > 1.9 and `cap` is 1; at p = 1, `phone.o` is 1, `phone.rot` is 0 and `cap` is 2
  - `briefText({...,note:''})` contains no blank `Notes` line
  - `mailtoBrief` starts with `mailto:malikanas553@gmail.com?subject=`
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement `logic.ts`. Take the email from `profile.email` in `src/data/profile.ts`.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit with the message "Add web-side scroll and brief logic".

### Task 4: Design kit, light toggle, page shell and hero intro

**Files:**
- Replace: `src/web/kit.tsx`. It exports `wrap`, `Kicker`, `btnPrimary`, `btnGhost`, `LIVE` and `mailto`, restyled to the Global Constraints colours. It uses `rounded-xl` buttons, `min-h-[44px]`, and an accent focus ring.
- Replace: `src/web/Hero.tsx`
- Replace: `src/web/WebApp.tsx`. It renders, in order: Hero, BuildLive, FlyWork, BeforeAfter, Services, Process, About, Faq, ChatBrief, Closing. TopBar is kept and restyled.
- Delete: `YourBusiness.tsx`, `Work.tsx`, `Devices.tsx`, `Story.tsx` (replaced by the new section files)
- Modify: `src/index.css` (`body.web-light` gets background `#f6f5f2`, colour `#121212`, Inter, no grain), `src/App.tsx` (toggle the body class `web-light`), `src/components/ModeToggle.tsx` (`light` when mode is web: a white pill, ink text and an accent thumb)

**Interfaces:**
- Consumes: `profile` from `src/data/profile.ts`.
- Produces: the kit exports listed above, and the section ids `top`, `build`, `work`, `before-after`, `services`, `process`, `about`, `faq`, `brief`.

- [ ] **Step 1:** Build the hero:
  - **Layout:** left column, then right column. Stacked on phones, with the photo first.
  - **Eyebrow:** a green dot and "Taking on new projects".
  - **h1:** "Hi, I'm Malik. I build websites that make small businesses look their best."
  - **Paragraph:** "I studied engineering at Coventry University, where I graduated top of my class, and now I design and build websites for small businesses, courses and startups. I'm based in Sofia and work with clients remotely."
  - **Buttons:** "See my work" (`#work`) and "Start a project" (`#brief`).
  - **Photo:** the cut-out `/media/profile-removebg.png` on a soft `#ece8e0` circle.
  - **Entrance:** one framer-motion entrance on load (lines rise 0.8s, staggered 0.08s). No scroll animation.
- [ ] **Step 2:** Run `npm run build`. Expected: success. Then open `http://localhost:5173/?mode=web` at 1280 and 375. Expected: the hero shows with no horizontal scroll, and the toggle is the light pill.
- [ ] **Step 3:** Commit with the message "Web side: light kit and intro hero".

### Task 5: "Watch it build itself" section

**Files:**
- Create: `src/web/BuildLive.tsx`, `src/web/sampleSites.ts`

**Interfaces:**
- Consumes: `buildStage`, `wordsShown`, `slugFor`, `displayName` and `Kind` from Task 3.
- Produces: `SAMPLE: Record<Kind, { bg; ink; acc; soft; pic: string /* CSS gradient */; h; sub; cta; links: string[3]; cards: string[3] }>`. These are the prototype's values, with the emoji removed from `cards`.

- [ ] **Step 1:** Port the prototype's build section from `.superpowers/brainstorm/670-1795528476/content/spike-build-and-fly-v3.html`:
  - **Intro:** the heading "Watch your website get built" and a line "Type your business name, pick what you do, then scroll."
  - **Controls:** the name input (`maxLength` 28, labelled) and four type buttons.
  - **Pinned stage:** 420vh, or 220vh at ≤ 767px. It holds the step list, labelled exactly as the spec's five steps, and a browser frame with:
    - skeleton blocks
    - nav, headline words, sub, CTA, picture clip, cards
    - a moving cursor, the "Live" badge and the phone mock
  - **Scroll progress:** read with framer-motion's `useScroll({ target, offset:['start start','end end'] })`.
  - **Rendering:** the stage comes from `buildStage`.
  - **Reduced motion** (`useReducedMotion()`): render stage 5 statically at normal height.
- [ ] **Step 2:** Verify:
  - In the browser at 1280, scrolling through the section reaches "Live", and the steps tick 1 to 5.
  - Typing "Layla's Bakery" shows `laylasbakery.com` and the name in the nav and the phone.
  - At 375 there is no overflow, and each type button is ≥ 44px tall.
  - With reduced motion emulated, the finished site shows immediately.
- [ ] **Step 3:** Commit with the message "Web side: build-it-live section".

### Task 6: "Step inside the work" fly-in

**Files:**
- Create: `src/web/FlyWork.tsx`

**Interfaces:**
- Consumes: `flyTransform` (Task 3), `freshUrl` / `assetsBroken` / `revealInside` (Task 2), `LIVE` (Task 4).

- [ ] **Step 1:** Port the prototype's fly section:
  - **Pinned area:** 520vh, or 220vh at ≤ 767px, on `#0f0f10`.
  - **Opening heading:** "Real websites I've built" and "Step inside the work."
  - **Laptop:** shows the eTech screenshot.
  - **Phone:** shows the URIT live iframe at 390px, scaled to fit, with `/media/urit.png` underneath until `onLoad`. It applies the retry and reveal helpers.
  - **Caption cards:** cap1 (eTech) and cap2 (URIT), each on `rgba(15,15,16,.88)`, with the copy from the prototype and "Open the live site ↗" links.
  - **Progress dots:** four.
  - **Transforms:** recomputed on scroll and on `resize`.
  - **Reduced motion:** two static cards (screenshot + copy + link) instead.
- [ ] **Step 2:** Verify:
  - At 1280 the laptop zooms to fill, cap1 shows, then the phone lands on the right with the live URIT mobile layout scrollable, and cap2 shows.
  - At 375 the full sequence fits with no overflow.
  - Blocking `malikanas553.github.io/urit` in DevTools leaves the screenshot visible.
- [ ] **Step 3:** Commit with the message "Web side: step inside the work".

### Task 7: Before → after, services, process, about, FAQ

**Files:**
- Create: `src/web/BeforeAfter.tsx`, `src/web/Sections.tsx` (exports `Services`, `Process`, `About`, `Faq`)
- Modify: `src/web/Closing.tsx` and `src/web/TopBar.tsx` (restyle only)

**Interfaces:**
- Produces: `pickNeed(n: 'site'|'forms'|'dashboard'|'refresh'): void`, which dispatches `CustomEvent('brief:need')` and scrolls to `#brief`. It is kept from the deployed `Services.tsx`.

- [ ] **Step 1:** Build before → after:
  - **Heading:** "Already have a website?" with the line "Drag to see what a refresh can do."
  - **Frame:** one fixed-ratio frame with two plain-HTML mock sites for "Corner Bakery":
    - the dated one: crowded, small text, clashing colours, a tiny button
    - the clean one: the sample-site style
  - **Handle:** `role="slider"`, `aria-label="Drag to compare before and after"`, `aria-valuenow` from 0 to 100, start at 50. It responds to pointer drag and the ArrowLeft/ArrowRight keys (±5).
- [ ] **Step 2:** Port the copy of Services (four cards, each with a "Sounds like me →" link that calls `pickNeed`), Process (four steps), About and FAQ from the deployed versions in ghio `main` `src/web/`.
  - About is the CV facts list only, with no photo.
  - Drop any line tied to Etooplay or naming the stack.
  - Restyle them as light cards (`#fff`, hairline border, radius 16px, a 2px lift on hover).
- [ ] **Step 3:** Verify:
  - Dragging and the arrow keys both move the divider.
  - "Sounds like me" scrolls to the brief.
  - At 375 there is no overflow.
- [ ] **Step 4:** Commit with the message "Web side: before/after and content sections".

### Task 8: Chat-style brief

**Files:**
- Create: `src/web/ChatBrief.tsx`
- Delete: `src/web/Brief.tsx`

**Interfaces:**
- Consumes: `briefText` and `mailtoBrief` (Task 3), and the `brief:need` event (Task 7).

- [ ] **Step 1:** Build the chat:
  - **Questions:** the five from the deployed Brief, with the same option lists (`NEEDS`, `KINDS`, `EXTRAS`, `WHEN`, then name + note), asked as left "Malik" bubbles.
  - **Answers:** shown as right bubbles in the accent colour. Options are buttons ≥ 44px tall. A typing indicator shows for 600ms before each question; with reduced motion it doesn't appear.
  - **Pre-fill:** a `brief:need` event pre-selects that need.
  - **End:** a summary bubble, then "Send to Malik" (`mailtoBrief`) and "Copy brief". Copy uses `navigator.clipboard.writeText(briefText(a))`. On error it reveals a read-only `<textarea>` with the text selected and the message "Press and hold to copy". On success it shows "Copied".
  - **Restart:** a "Start over" link.
- [ ] **Step 2:** Verify:
  - Complete the brief using only the keyboard (Tab and Enter).
  - The Send link's decoded body matches `briefText`.
  - With the clipboard stubbed to reject (`navigator.clipboard.writeText = () => Promise.reject()`), the textarea appears.
- [ ] **Step 3:** Commit with the message "Web side: chat-style brief".

### Task 9: Verify, mirror and publish the preview

**Files:**
- Delete: `public/__mock/` in the working copy (a leftover from the mock).

- [ ] **Step 1:** Run `npm test && npm run build`. Expected: all tests pass and the build succeeds.
- [ ] **Step 2:** Run `npm run dev` and check `?mode=web` at 1280×800 and 375×812:
  - No horizontal overflow: `document.documentElement.scrollWidth - innerWidth <= 0`.
  - Every `main a, main button` outside running text is ≥ 44px tall at 375.
  - No console errors.
  - A 28-character name and an emoji-only name render cleanly.
  - Reduced motion shows the finished states.
  - Embedded mode (`?mode=embedded`) loads the 3D board unchanged.
- [ ] **Step 3:** Push `preview` and wait for `gh run watch` to succeed. Then load `https://malikanas553.github.io/preview/?mode=web` and confirm the new hero is there. Confirm `https://malikanas553.github.io/?mode=web` still shows the current live version.
- [ ] **Step 4:** Mirror the changed and new files from ghio back to `D:\Portfolio\Revamped_Portfolio`, deleting `src/web` files that no longer exist, so the working copy matches the `preview` branch.
- [ ] **Step 5:** Send Malik the preview link. **Do not merge into `main`** until he approves.
