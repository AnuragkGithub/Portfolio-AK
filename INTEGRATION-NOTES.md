# Portfolio 3D + smooth-scroll integration

## Updated files
- `pages/_app.js`: one persistent theme state, saved theme preference, site-wide Lenis + GSAP ticker integration, route reset/refresh, shared 3D canvas mounted for every route.
- `components/Global3DBackground.js`: fixed viewport 3D-like particle network and rotating wireframe core; pointer/scroll response; responsive particle count; reduced-motion support.
- `pages/index.js`: removed the page-local particle network and duplicate global theme stylesheet; hero background is transparent so the shared scene remains visible.
- `pages/hackathons.js`: passes the shared theme state into Hackathons.
- `components/Hackathons.js`: transparent page background, shared Cyber/Dark/Light toggle, warm orange/amber event accents.
- `styles/globals.css`: warm orange/amber theme tokens, persistent scene layering, Lenis scroll behavior, responsive theme control, Hackathons light-mode overrides.

## Apply
1. Back up your existing project.
2. Copy these updated files into your existing project, preserving your existing `.git` and `node_modules`.
3. Run `npm run dev`.
4. Check `/` and `/hackathons`, test all three themes, and scroll from top to bottom.

## Validation
The changed JSX files passed TypeScript's JSX transpile/syntax diagnostics and the global CSS brace-balance check. A full Next.js production build and real-browser interaction test were not run in this environment.
