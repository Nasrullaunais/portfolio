# Portfolio Project Learnings

## Next.js 14 Configuration

- Next.js 14.2.29 does NOT support `next.config.ts` - only `.js` or `.mjs`
- When using ESM (`.mjs`), use `export default` instead of `module.exports`
- Correct config format for `.mjs`:
  ```js
  /** @type {import('next').NextConfig} */
  const nextConfig = { ... }
  export default nextConfig
  ```
- `bun pm untrusted` blocked 1 postinstall - may need to address later

## Dev Server
- Port 3000 may already be in use - Next.js auto-selects 3001
- Server starts successfully on alternative port

## Nav Component (2026-04-21)
- Use `'use client'` directive for React stateful components
- CSS modules need `.module.css` extension
- TypeScript check via `bunx tsc --noEmit` needs project context to resolve CSS module types

## FeaturedProjects Component (2026-04-21)
- `featuredProjects` array has type `Project[]` — use `typeof featuredProjects[number]` for component props
- CSS `:target` lightbox needs `id` on the lightbox div and `href` on the trigger anchor
- Lightbox anchor `href="#"` closes the lightbox (navigates to page top)
- `scroll-snap-type: x mandatory` on gallery container with `scroll-snap-align: start` on slides
- `aspect-ratio: 16 / 9` enforced on slide containers for consistent media sizing
- `object-fit: cover` on images/videos fills the 16:9 container
- `flex-shrink: 0` on slides prevents shrinking in flexbox layout
- Arrow buttons use `disabled` prop and `aria-label` for accessibility
- `useCallback` for gallery scroll/arrow handlers to avoid re-renders
- `scrollIntoView` with `block: 'nearest'` prevents vertical scroll jump on mobile
- `onScroll` handler on gallery div syncs dot indicators with scroll position
