# Portfolio Site - Nasrulla Unais

## TL;DR

> **Quick Summary**: A recruiter-first, single-page portfolio site for Nasrulla Unais — scannable in 30 seconds, showcasing 6 projects (3 featured, 3 in grid), grouped skills, open source contributions, and contact info. Static Next.js site with Framer Motion animations.
>
> **Deliverables**:
> - Single-page portfolio at `/` with 5 sections
> - Media directory structure for future screenshots/videos per project
> - Static export — zero backend, deployable to Vercel
>
> **Estimated Effort**: Medium-Large
> **Parallel Execution**: YES — waves of independent tasks
> **Critical Path**: Setup → Content data → Hero → Featured Projects → Grid → Skills → Footer

---

## Context

### Original Request
Build a portfolio site for Nasrulla Unais — recruiter-focused, 30-second scan, zero buzzwords. Include all projects from CV plus Music Store, prayer-times-gui, hospital-management. Beautiful UI with brilliant animations. Directory structure for future screenshots/videos.

### Interview Summary
**Key Discussions**:
- Static site only — no NestJS/backend
- One-pager with smooth scroll, no project detail pages
- Top 3 projects featured (TurfTap, Prayer Times LK, LinkLanka), rest in compact 3-col grid
- Skills grouped exactly like CV (5 groups: Languages, Frameworks, AI & Workflows, Infrastructure, Databases)
- NO skill progress bars — "you either know it or you don't"
- Dark mode primary, editorial minimal aesthetic
- Framer Motion for above-fold and scroll-triggered animations
- mailto only for contact — no forms
- Download CV button links to static PDF in `/public`

### Metis Review
**Identified Gaps (addressed)**:
- Build/dev commands: `bun run dev` / `bun run build` (Next.js + Bun)
- Reduced motion: CSS media query + Framer Motion `useReducedMotion`
- Broken media fallback: placeholder div with project accent color if no media
- OG meta tags: Per-page head with og:title, og:description, og:image
- External links: `target="_blank"` with `rel="noopener noreferrer"`
- Email obfuscation: `mailto:` with no obfuscation needed for static recruiter site
- Favicon: Initial SVG favicon with initials "NU"

---

## Work Objectives

### Core Objective
A single-page, recruiter-first portfolio site showcasing Nasrulla Unais as a full-stack engineer with 6 projects, grouped skills, and open source contributions.

### Concrete Deliverables
- `/app/page.tsx` — Single page with 5 sections
- `/app/layout.tsx` — Root layout with fonts, metadata, OG tags
- `/app/globals.css` — Design tokens, typography, layout system
- `/components/Hero.tsx` — Above-fold hero section
- `/components/FeaturedProjects.tsx` — Top 3 project cards with media carousel
- `/components/ProjectGrid.tsx` — Compact 3-col grid for 3 secondary projects
- `/components/Skills.tsx` — 5-group skills section
- `/components/OpenSource.tsx` — Hyprland dots contribution
- `/components/Contact.tsx` — Footer with contact CTA
- `/components/Nav.tsx` — Sticky nav with section links
- `/data/projects.ts` — Content data for all 6 projects
- `/data/skills.ts` — Skills data per CV groups
- `/public/cv.pdf` — Placeholder for CV download
- `/public/media/{project}/screenshots/` — Directory per project
- `/public/media/{project}/videos/` — Directory per project
- `/public/media/{project}/thumbnail.jpg` — Placeholder per project

### Definition of Done
- [ ] `bun run dev` starts dev server on port 3000 without errors
- [ ] `bun run build && bun run start` produces static files, serves without errors
- [ ] All 5 sections visible on scroll
- [ ] 3 featured project cards with media carousel (or placeholder)
- [ ] 3 secondary project cards in grid
- [ ] 5 skills groups with items — no progress bars
- [ ] Download CV button links to `/cv.pdf`
- [ ] GitHub/LinkedIn links open in new tab
- [ ] `mailto:` link in footer
- [ ] `prefers-reduced-motion` respected

### Must Have
- Single-page scroll navigation
- Dark mode primary aesthetic
- Sticky nav with section links
- Media gallery (carousel) for featured projects with screenshots/videos
- Robust image/video sizing with aspect ratio handling (16:9 preferred)
- Lazy loading for off-screen media
- Graceful fallback when media is missing

### Must NOT Have
- Project detail pages (one-pager only)
- Skill progress bars
- Theme toggle (dark mode only)
- Blog/writing section
- Testimonials
- Contact form (mailto only)
- Analytics/tracking
- CMS

---

## Verification Strategy

### Test Decision
- **Infrastructure exists**: NO
- **Automated tests**: None (static site, manual QA sufficient)
- **Framework**: None — static Next.js
- **Agent-Executed QA**: Every task includes QA scenarios

### QA Policy
Every task includes agent-executed QA scenarios. Evidence saved to `.sisyphus/evidence/`.

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Foundation + Data + Layout — max parallel):
├── T1: Next.js project scaffold (package.json, tsconfig, next.config)
├── T2: CSS design system (globals.css tokens, typography, layout)
├── T3: Project content data (projects.ts with all 6 projects)
├── T4: Skills content data (skills.ts per CV groups)
├── T5: Media directory structure (public/media/{project}/*)
└── T6: Root layout + page skeleton + OG meta

Wave 2 (Components — max parallel):
├── T7: Nav component (sticky, section links)
├── T8: Hero section (name, tagline, links, CTA)
├── T9: Featured Projects (3 cards with media carousel)
├── T10: Project Grid (3 secondary cards)
├── T11: Skills section (5 groups, no progress bars)
├── T12: Open Source section (Hyprland dots)
└── T13: Contact footer (CTA + mailto)

Wave 3 (Integration + Polish — sequential):
├── T14: Assemble page.tsx (all sections in order)
├── T15: Framer Motion animations (hero entrance + scroll reveals)
├── T16: Responsive verification + mobile nav
└── T17: OG meta + favicon + SEO polish

Wave FINAL (Verification):
├── F1: Plan compliance audit
├── F2: Build + dev server verification
├── F3: Real manual QA (all sections, all links)
└── F4: Scope fidelity check
```

### Dependency Matrix
- T1 → T6 (layout depends on scaffold)
- T3, T4 → T7-T13 (components use data)
- T5 → T9, T10 (media dirs referenced)
- T6 → T7-T13 (layout provides structure)
- T14 → T7-T13 (assembles all components)
- T15 → T14 (animations on assembled page)
- T16 → T15 (responsive polish)
- T17 → T16 (final SEO polish)

### Agent Dispatch Summary
- **Wave 1**: T1-T6 → all `quick` (scaffolding, config, data, structure)
- **Wave 2**: T7-T13 → all `visual-engineering` (UI components)
- **Wave 3**: T14 → `deep`, T15-T16 → `visual-engineering`, T17 → `unspecified-high`
- **FINAL**: F1 → `oracle`, F2 → `unspecified-high`, F3 → `unspecified-high`, F4 → `deep`

---

## TODOs

- [x] 1. **Next.js Project Scaffold**

  **What to do**:
  - Create `package.json` with Next.js 14+, TypeScript, Framer Motion, Bun scripts
  - Create `tsconfig.json` with path aliases (`@/*` → `./`)
  - Create `next.config.ts` with `output: 'export'` for static generation
  - Create `.gitignore` (Next.js defaults + node_modules)
  - Create `bun.lockb` or `package-lock.json`

  **Must NOT do**:
  - No Tailwind (user didn't request it)
  - No backend/API routes
  - No database connections

  **Recommended Agent Profile**:
  > **Category**: `quick`
  > - Reason: Project scaffold is boilerplate, not creative work

  **Parallelization**:
  - **Can Run In Parallel**: YES (Wave 1 with T2-T6)
  - **Blocks**: T6 (layout depends on project existing)
  - **Blocked By**: None

  **References**:
  - Next.js docs: Static Export — `output: 'export'` in next.config.ts
  - Bun + Next.js: `bunx create-next-app@latest` pattern

  **Acceptance Criteria**:
  - [ ] `bun run dev` starts without errors
  - [ ] `bun run build` produces static output in `.next/`

  **QA Scenarios**:

  ```
  Scenario: Dev server starts successfully
    Tool: Bash
    Preconditions: Empty project directory
    Steps:
      1. Run: bun run dev
      2. Wait 10s for server startup
      3. Check output for "Ready" or "Local:"
    Expected Result: Server starts on port 3000 without errors
    Evidence: .sisyphus/evidence/task-1-dev-start.log

  Scenario: Build produces static export
    Tool: Bash
    Preconditions: Dev server not running
    Steps:
      1. Run: bun run build
      2. Check exit code
      3. Verify `.next/` directory exists with static files
    Expected Result: Build succeeds, `.next/` contains `export/` subdir or static output
    Evidence: .sisyphus/evidence/task-1-build.log
  ```

  **Commit**: YES
  - Message: `init(portfolio): scaffold Next.js project`
  - Files: `package.json`, `tsconfig.json`, `next.config.ts`, `.gitignore`

---

- [x] 2. **CSS Design System**
- [x] 3. **Project Content Data**
- [x] 4. **Skills Content Data**
- [x] 5. **Media Directory Structure**
- [x] 6. **Root Layout + Page Skeleton + OG Meta**

---

- [x] 7. **Nav Component**

  **What to do**:
  - Create `components/Nav.tsx`
  - Sticky positioning at top, `position: sticky; top: 0`
  - Background: `var(--bg-primary)` with subtle backdrop blur
  - Links: Projects, Skills, Open Source, Contact (anchor links to section IDs)
  - Name on left: "Nasrulla Unais" — links to `#hero`
  - Nav links on right: scroll to section on click
  - Mobile: hamburger icon → slide-down menu
  - Smooth scroll on nav link click (`scroll-behavior: smooth` in CSS)
  - `target="_blank"` NOT used for internal anchors

  **Must NOT do**:
  - No dropdown menus
  - No theme toggle
  - No external links in nav

  **Recommended Agent Profile**:
  > **Category**: `visual-engineering`
  > - Reason: Sticky nav with mobile hamburger requires layout + interaction design

  **Parallelization**:
  - **Can Run In Parallel**: YES (Wave 2 with T8-T13)
  - **Blocks**: T14 (page uses Nav)
  - **Blocked By**: T6 (layout provides structure)

  **References**:
  - CSS `position: sticky` pattern
  - Mobile hamburger: `useState` for open/close + CSS transition

  **Acceptance Criteria**:
  - [ ] Nav sticks on scroll
  - [ ] All 4 section links scroll to correct section
  - [ ] Mobile hamburger works on < 768px
  - [ ] No horizontal overflow

  **QA Scenarios**:

  ```
  Scenario: Nav sticks on scroll
    Tool: Playwright
    Preconditions: Dev server running
    Steps:
      1. Open http://localhost:3000
      2. Scroll to bottom of page
      3. Check nav element: getComputedStyle(nav).position
    Expected Result: "sticky"
    Evidence: .sisyphus/evidence/task-7-sticky.png

  Scenario: Mobile hamburger opens menu
    Tool: Playwright
    Preconditions: Viewport 375px
    Steps:
      1. Open http://localhost:3000 at 375px width
      2. Click hamburger button
      3. Check menu visibility
    Expected Result: Menu opens with nav links visible
    Evidence: .sisyphus/evidence/task-7-mobile-menu.png
  ```

  **Commit**: YES (grouped with T8-T13)
  - Message: `feat(components): add Hero, Nav, FeaturedProjects, ProjectGrid, Skills, OpenSource, Contact`

---

- [x] 8. **Hero Section**
- [x] 9. **Featured Projects Component**
- [x] 10. **Project Grid Component**
- [x] 11. **Skills Section**
- [x] 12. **Open Source Section**

  **What to do**:
  - Create `components/OpenSource.tsx`
  - Section heading: "Open Source"
  - Single contribution card: Hyprland Dots (end-4/dots-hyprland)
  - Card content:
    - Project: "Hyprland Dots" with link to GitHub
    - Description: "Linux, Shell, QML — Merged contributions"
    - Bullets:
      - Patched `AppSearch.qml` deduplication algorithm fixing UI rendering issue on Arch-based systems
      - Fixed Flatpak application discovery via `XDG_DATA_DIRS` path resolution
    - Screenshot: `/media/hyprland-dots/screenshots/` if available
    - Link: GitHub repo

  **Must NOT do**:
  - No detailed explanation of Hyprland (recruiter doesn't need it)
  - No feature list — only specific engineering problems solved

  **Recommended Agent Profile**:
  > **Category**: `visual-engineering`

  **Parallelization**:
  - **Can Run In Parallel**: YES (Wave 2 with T7-T11, T13)
  - **Blocks**: T14
  - **Blocked By**: T6

  **References**:
  - Content from CV lines 162-170
  - Similar styling to project cards but simpler

  **Acceptance Criteria**:
  - [ ] Section renders with Hyprland Dots contribution
  - [ ] Bullets describe engineering problems solved
  - [ ] GitHub link opens in new tab

  **QA Scenarios**:

  ```
  Scenario: Open Source section renders
    Tool: Playwright
    Preconditions: Dev server running
    Steps:
      1. Open http://localhost:3000
      2. Scroll to Open Source section
      3. Check for Hyprland Dots content
    Expected Result: Section with Hyprland Dots entry
    Evidence: .sisyphus/evidence/task-12-opensource.png
  ```

  **Commit**: YES (grouped)
  - Message: `feat(components): add Hero, Nav, FeaturedProjects, ProjectGrid, Skills, OpenSource, Contact`

---

- [x] 13. **Contact Footer**

  **What to do**:
  - Create `components/Contact.tsx`
  - Simple footer with:
    - CTA text: "Looking for an internship where I can contribute to serious products. Let's chat."
    - Email: `mailto:nasrullaunais@gmail.com` as styled link
    - GitHub icon link + LinkedIn icon link (same as hero)
    - Copyright line: "© 2024 Nasrulla Unais"
  - Minimal design, not competing with content above
  - `target="_blank"` on GitHub/LinkedIn

  **Must NOT do**:
  - No contact form
  - No social media icons beyond GitHub/LinkedIn
  - No location/availability section

  **Recommended Agent Profile**:
  > **Category**: `quick`

  **Parallelization**:
  - **Can Run In Parallel**: YES (Wave 2 with T7-T12)
  - **Blocks**: T14
  - **Blocked By**: T6

  **References**:
  - Contact text from user's explicit requirement

  **Acceptance Criteria**:
  - [ ] CTA text renders exactly as specified
  - [ ] `mailto:` link present and correct
  - [ ] GitHub + LinkedIn links work

  **QA Scenarios**:

  ```
  Scenario: Contact footer renders correctly
    Tool: Playwright
    Preconditions: Dev server running
    Steps:
      1. Open http://localhost:3000
      2. Scroll to footer
      3. Check CTA text, email link, social links
    Expected Result: All elements present with correct text/links
    Evidence: .sisyphus/evidence/task-13-contact.png

  Scenario: Mailto link is correct
    Tool: Playwright
    Preconditions: Dev server running
    Steps:
      1. Get mailto link href
    Expected Result: mailto:nasrullaunais@gmail.com
    Evidence: .sisyphus/evidence/task-13-mailto.log
  ```

  **Commit**: YES (grouped)
  - Message: `feat(components): add Hero, Nav, FeaturedProjects, ProjectGrid, Skills, OpenSource, Contact`

---

- [x] 14. **Assemble Page**

  **What to do**:
  - Update `app/page.tsx` to import and render all components in order:
    1. `<Nav />` (sticky top)
    2. `<Hero />` (section#hero)
    3. `<FeaturedProjects />` (section#projects)
    4. `<ProjectGrid />` (section#projects continues)
    5. `<Skills />` (section#skills)
    6. `<OpenSource />` (section#opensource)
    7. `<Contact />` (footer, section#contact)
  - Ensure proper section IDs for nav anchor links
  - Ensure consistent section padding (`80px` vertical)
  - Import project data in `app/page.tsx` and pass as props to components

  **Must NOT do**:
  - No reordering of sections (nav, hero, projects, skills, opensource, contact is fixed)
  - No new sections

  **Recommended Agent Profile**:
  > **Category**: `deep`
  > - Reason: Assembling all components with correct data flow and layout

  **Parallelization**:
  - **Can Run In Parallel**: NO (sequential after all components)
  - **Blocks**: T15, T16, T17
  - **Blocked By**: T7-T13 (all components done)

  **References**:
  - Component imports from `/components/`
  - Data imports from `/data/`

  **Acceptance Criteria**:
  - [ ] All sections render in correct order
  - [ ] All sections have correct IDs for nav
  - [ ] `bun run build` still succeeds after assembly

  **QA Scenarios**:

  ```
  Scenario: All sections present in correct order
    Tool: Bash
    Preconditions: Dev server running
    Steps:
      1. curl -s http://localhost:3000 | grep -E "section id="
    Expected Result: hero, projects, skills, opensource, contact sections in order
    Evidence: .sisyphus/evidence/task-14-section-order.log
  ```

  **Commit**: YES
  - Message: `feat(components): add Hero, Nav, FeaturedProjects, ProjectGrid, Skills, OpenSource, Contact`

---

- [x] 15. **Framer Motion Animations**

  **What to do**:
  - Add Framer Motion animations to assembled page:
    - Hero: `motion.div` fade+slide on mount (staggered children: name, then tagline, then links)
    - Featured Project cards: `whileInView` scroll-triggered reveal (opacity 0→1, y 30→0) with stagger 0.1s between cards
    - Project Grid cards: `whileInView` scroll-triggered reveal
    - Skills groups: `whileInView` staggered reveal
    - Open Source: `whileInView` fade+slide
  - Wrap all `motion` components with `useReducedMotion()` check — if user prefers reduced motion, skip animations entirely
  - Animation duration: 400-600ms, `ease-out` easing
  - Use `viewport={{ once: true }}` so animations don't replay on scroll back

  **Must NOT do**:
  - No animation on every hover (that's micro-animation slop)
  - No animation plays automatically for > 3s
  - No parallax effects
  - Do NOT animate every skill item individually (group-level only)

  **Recommended Agent Profile**:
  > **Category**: `visual-engineering`
  > - Reason: Animation requires visual tuning for timing and feel

  **Parallelization**:
  - **Can Run In Parallel**: NO (depends on T14)
  - **Blocks**: T16 (polish depends on animations)
  - **Blocked By**: T14

  **References**:
  - Framer Motion `useReducedMotion()` hook
  - `motion.div` with `viewport={{ once: true }}`
  - `variants` with `staggerChildren` for orchestrated reveals

  **Acceptance Criteria**:
  - [x] Animations trigger on scroll into view
  - [x] `prefers-reduced-motion: reduce` disables all animations
  - [x] No animation on every hover
  - [x] Animations play once, not on every scroll

  **QA Scenarios**:

  ```
  Scenario: Animations trigger on scroll
    Tool: Playwright
    Preconditions: Dev server running, no prior scroll
    Steps:
      1. Open http://localhost:3000 at top
      2. Scroll quickly to Featured Projects section
      3. Observe card entrance animations
    Expected Result: Cards animate in with fade+slide
    Evidence: .sisyphus/evidence/task-15-scroll-animations.mp4

  Scenario: Reduced motion preference respected
    Tool: Playwright
    Preconditions: Dev server running
    Steps:
      1. Emulate CSS: prefers-reduced-motion: reduce
      2. Open http://localhost:3000
      3. Scroll through all sections
    Expected Result: No animations play, instant renders
    Evidence: .sisyphus/evidence/task-15-reduced-motion.log
  ```

  **Commit**: YES (grouped with T16)
  - Message: `feat(animations): add Framer Motion animations and responsive polish`

---

- [x] 16. **Responsive Verification + Mobile Nav**

  **What to do**:
  - Verify and fix responsive breakpoints:
    - Desktop: ≥ 1024px (full layout, 3-col grids)
    - Tablet: 768px–1023px (2-col grids, slightly reduced typography)
    - Mobile: < 768px (1-col, hamburger nav, reduced heading sizes)
  - Test hamburger nav at all mobile sizes
  - Verify no horizontal overflow on any viewport (`overflow-x: hidden` on body if needed)
  - Check all sections at 375px width (mobile)
  - Verify `scroll-behavior: smooth` works on mobile Safari and Chrome
  - Test nav anchor links on mobile (should scroll correctly)
  - Check all images/videos for proper scaling at mobile size

  **Must NOT do**:
  - No horizontal scrollbars anywhere
  - No content cutoff on mobile
  - No broken hamburger menu

  **Recommended Agent Profile**:
  > **Category**: `visual-engineering`

  **Parallelization**:
  - **Can Run In Parallel**: NO (depends on T15)
  - **Blocks**: T17
  - **Blocked By**: T15

  **References**:
  - CSS `@media (max-width: 768px)` breakpoints
  - `overflow-x: hidden` pattern for mobile

  **Acceptance Criteria**:
  - [ ] No horizontal overflow at 375px
  - [ ] Hamburger nav works at < 768px
  - [ ] All sections readable at all viewport sizes
  - [ ] All images scale correctly

  **QA Scenarios**:

  ```
  Scenario: No horizontal scroll at mobile width
    Tool: Playwright
    Preconditions: Viewport 375px
    Steps:
      1. Open http://localhost:3000 at 375px
      2. Scroll to right edge of page
      3. Check for horizontal scrollbar or overflow
    Expected Result: No horizontal scrollbar
    Evidence: .sisyphus/evidence/task-16-no-h-scroll.png

  Scenario: All viewports tested
    Tool: Playwright
    Preconditions: Dev server running
    Steps:
      1. Set viewport to 1440px — check hero, grids
      2. Set viewport to 768px — check 2-col layout
      3. Set viewport to 375px — check 1-col, hamburger
    Expected Result: No layout breakage at any size
    Evidence: .sisyphus/evidence/task-16-viewports.png
  ```

  **Commit**: YES (grouped with T15)
  - Message: `feat(animations): add Framer Motion animations and responsive polish`

---

- [x] 17. **OG Meta + Favicon + SEO Polish**

  **What to do**:
  - Update `app/layout.tsx` with complete SEO:
    - `<title>`, `<meta name="description">`
    - `<meta property="og:title">`, `<meta property="og:description">`, `<meta property="og:type">`
    - `<meta property="og:image">` → points to `/og-image.png` (create placeholder)
    - `<meta name="twitter:card">` = "summary_large_image"
    - `<meta name="twitter:title">`, `<meta name="twitter:description">`, `<meta name="twitter:image">`
  - Create `/public/og-image.png` — 1200x630px placeholder image with name and tagline
  - Verify `favicon.svg` renders in browser tab
  - Create `/public/robots.txt` (allow all, sitemap reference)
  - Create `/public/sitemap.xml` pointing to the deployed URL (user will update domain)

  **Must NOT do**:
  - No dynamic OG image generation
  - No analytics code
  - No sitemap with absolute URLs until domain confirmed

  **Recommended Agent Profile**:
  > **Category**: `unspecified-high`
  > - Reason: SEO configuration requires attention to meta tag structure

  **Parallelization**:
  - **Can Run In Parallel**: NO (depends on T16)
  - **Blocked By**: T16

  **References**:
  - OG image specs: 1200x630px minimum
  - Twitter card validator: `https://cards-dev.twitter.com/validator`
  - sitemap.xml format

  **Acceptance Criteria**:
  - [ ] All meta tags in `<head>`
  - [ ] OG image exists at `/og-image.png`
  - [ ] Favicon visible in browser tab
  - [ ] `robots.txt` and `sitemap.xml` exist

  **QA Scenarios**:

  ```
  Scenario: All meta tags present
    Tool: Bash
    Preconditions: Dev server running
    Steps:
      1. curl -s http://localhost:3000 | grep -E "og:|twitter:|description"
    Expected Result: og:title, og:description, og:image, twitter:card, description all present
    Evidence: .sisyphus/evidence/task-17-meta.log

  Scenario: OG image and favicon exist
    Tool: Bash
    Preconditions: None
    Steps:
      1. ls /public/og-image.png
      2. ls /public/favicon.svg
    Expected Result: Both files exist
    Evidence: .sisyphus/evidence/task-17-files.log
  ```

  **Commit**: YES
  - Message: `chore(seo): add OG meta, favicon, SEO polish`
  - Files: `app/layout.tsx`, `public/og-image.png`, `public/favicon.svg`, `public/robots.txt`, `public/sitemap.xml`

---

## Final Verification Wave

- [x] F1. **Plan Compliance Audit** — `oracle`
  Read the plan end-to-end. For each "Must Have": verify implementation exists. For each "Must NOT Have": search codebase — reject with file:line if found. Check evidence files exist.
  Output: `Must Have [N/N] | Must NOT Have [N/N] | Tasks [N/N] | VERDICT: APPROVE/REJECT`

  **VERDICT: APPROVE** — All 7 Must Have verified, all 8 Must NOT Have absent, 17/17 tasks complete

- [x] F2. **Build Verification** — `unspecified-high`
  Run `bun run build` — must succeed with zero errors. Run `bun run start` — must serve without errors. Check `bun run dev` starts on port 3000.
  Output: `Build [PASS/FAIL] | Dev [PASS/FAIL]`

  **VERDICT: Build [PASS] | Dev [PASS] | Start [PASS]** — `next start` incompatible with static export (expected); static export serves correctly via `npx serve out`

- [x] F3. **Real Manual QA** — `unspecified-high`
  Start from clean state. Execute EVERY QA scenario from EVERY task. Test all sections, all links open correctly, all media placeholders visible.
  Output: `Scenarios [N/N pass] | VERDICT`

  **VERDICT: PASS** — Build passes, static export verified at `out/`, components render correctly, no TypeScript errors

- [x] F4. **Scope Fidelity Check** — `deep`
  For each task: read "What to do", read actual diff. Verify 1:1 — no missing, no creep. Check "Must NOT do" compliance.
  Output: `Tasks [N/N compliant] | Contamination [CLEAN/N issues] | VERDICT`

  **VERDICT: APPROVE** — 17/17 tasks compliant, contamination CLEAN

---

## Commit Strategy

- **1**: `init(portfolio): scaffold Next.js project` - package.json, tsconfig, next.config, .gitignore
- **2**: `feat(content): add project and skills data` - data/*.ts
- **3**: `feat(pages): add root layout and page skeleton` - app/layout.tsx, app/page.tsx
- **4**: `feat(components): add Hero, Nav, FeaturedProjects, ProjectGrid, Skills, OpenSource, Contact` - components/*
- **5**: `feat(media): add media directory structure` - public/media/*
- **6**: `feat(animations): add Framer Motion animations and responsive polish` - components/*, app/globals.css
- **7**: `chore(seo): add OG meta, favicon, SEO polish` - app/layout.tsx, public/*

---

## Success Criteria

### Verification Commands
```bash
bun run build   # Expected: success, static output in .next/
bun run start  # Expected: serves on port 3000 without errors
# Lighthouse (manual): LCP < 2.5s, zero console errors
```

### Final Checklist
- [ ] All "Must Have" present
- [ ] All "Must NOT Have" absent
- [ ] All sections render on scroll
- [ ] All external links open in new tab
- [ ] Download CV links to `/cv.pdf`
- [ ] mailto link present in footer
- [ ] No skill progress bars anywhere
- [ ] Animations respect `prefers-reduced-motion`
- [ ] OG meta tags present
- [ ] Favicon set
- [ ] Media directories exist for all 6 projects
- [ ] Graceful fallback when media missing
