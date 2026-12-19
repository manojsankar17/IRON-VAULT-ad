# IRONVAULT — Premium Fitness Club (Fictional Demo)

A cinematic, single-page fitness club website for the fictional brand **IRONVAULT** — _Build Your Legacy._

> **DEMO NOTICE**
> IRONVAULT is a fictional demonstration brand. All business details, trainers, testimonials, prices, offers, contact information and the location are fictional. This project does not offer real services, bookings, payments or data collection. It is not a real gym.

---

## Status

**Phase 1 — Brand identity, design system and project foundation: complete.**

Phases 2–8 of the approved implementation plan are not started. The current homepage is a Phase 1 foundation preview, not the final landing page.

---

## Stack

| Area | Choice |
|---|---|
| Framework | Next.js 16.5.3 (App Router, Turbopack) |
| UI | React 19.3.1, TypeScript 5.9.3 |
| Styling | Tailwind CSS 4.3.3 (CSS-first tokens) |
| Motion | Framer Motion 15.0.3 (installed, reserved for Phase 2+) |
| Icons | Lucide React 1.94.0 |
| Fonts | Archivo (display) + Manrope (body) via `next/font` |
| Testing | Playwright 1.66.1 + axe-core 4.14.1 |

No new runtime dependencies were added in Phase 1.

---

## Getting started

The project targets Node `>=22.12.0` and is developed on Node `24.24.0`. The repository includes `.nvmrc`.

```bash
nvm use
npm install
npm run dev
```

Open `http://localhost:3000`.

> The default shell Node in this environment is `v20.18.0`, which is below the requirement for ESLint 10 and axe-core. Run `nvm use 24` (or `export PATH="$HOME/.nvm/versions/node/v24.24.0/bin:$PATH"`) before installing, building or testing.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run test:e2e` | Playwright end-to-end and axe tests |
| `npm run verify` | Lint + typecheck + production build |

Playwright requires a browser binary once per machine:

```bash
npx playwright install chromium
```

---

## Phase 1 completed work

### 1. Brand identity

- Original geometric **IV monogram** built from an `I` bar, an inward-cut `V` and a vault frame.
- Reusable `IronVaultLogo` React component with accessible text, tagline support and mark-only mode.
- Standalone SVG lockups for dark and light surfaces.
- Brand favicon via `app/icon.svg`; starter `favicon.ico` removed.
- Social share image `public/images/brand/ironvault-og.jpg` (1200×630) with an explicit fictional-demo notice.

### 2. Design tokens and typography

- Exact approved palette: `#080808`, `#121212`, `#191919`, `#B7F34A`, `#FFFFFF`, `#A0A0A0`.
- Tailwind v4 `@theme inline` tokens for color, fonts, radius and easing.
- Semantic type utilities: `.type-display`, `.type-heading`, `.type-title`, `.type-lead`, `.type-body`, `.type-small`, `.type-label`.
- Archivo loaded with its variable width axis (`font-stretch` 108–112% for display type); Manrope for body/UI.
- Base styles for dark color scheme, selection, `:focus-visible`, skip link and `prefers-reduced-motion`.
- Verified contrast: lime on `#080808` 15.19:1, muted on `#080808` 7.66:1, near-black on lime 15.19:1.

### 3. Design-system components

| Component | Purpose |
|---|---|
| `Container` | Max-width and responsive gutters |
| `Section` | Section rhythm and background tones |
| `SectionHeading` | Eyebrow, display heading, lead copy |
| `Button` / `ButtonLink` | Primary, secondary and ghost actions |
| `IconButton` | Labelled square icon control |
| `SurfaceCard` | Hairline-bordered card surface |
| `DemoBadge` | Persistent `DEMO` label with accessible context |
| `DemoNotice` | Full and compact fictional-demo disclosure |
| `SkipLink` | Keyboard skip to main content |
| `IronVaultLogo` | Brand lockup |

### 4. Content and behavior foundation

- Typed site configuration with the exact brand, navigation, contact, hours and demo-disclaimer copy.
- Central CTA target map (no `href="#"` placeholders).
- Non-functional contact details recorded as display-only data with demo notes.
- `robots.txt` disallows all crawling; page metadata sets `index: false` and `follow: false` so the fictional business is not presented as real.

### 5. Initial visual assets

The approved image-generation provider returned `Invalid credential` for all three look-development requests. To keep Phase 1 testable without misrepresenting the assets, three clearly labelled **interim visual studies** were generated locally as abstract brand plates:

- `public/images/hero/hero-athlete-dark-gym.jpg` (2400×1350)
- `public/images/facilities/strength-training-zone.jpg` (1600×1200)
- `public/images/trainers/alex-morgan.jpg` (1200×1500)

Each plate contains the text `INTERIM BRAND PLATE — FINAL AI PHOTOGRAPHY PENDING`, is labelled “Interim study” in the UI, and is **not** final photography. Final AI-generated imagery remains pending for Phase 2 onward.

### 6. Tooling

- Git repository initialized with a baseline scaffold commit before changes.
- Playwright and axe-core installed as exact dev dependencies.
- `playwright.config.ts` with desktop Chrome and Pixel 7 projects.
- Phase 1 smoke tests cover rendering, console errors, image loading, horizontal overflow and WCAG A/AA axe checks.

---

## Files changed or added in Phase 1

### Added

```text
.nvmrc
app/icon.svg
app/robots.ts
components/brand/ironvault-logo.tsx
components/layout/skip-link.tsx
components/ui/button.tsx
components/ui/button-link.tsx
components/ui/container.tsx
components/ui/demo-badge.tsx
components/ui/demo-notice.tsx
components/ui/icon-button.tsx
components/ui/section.tsx
components/ui/section-heading.tsx
components/ui/surface-card.tsx
content/site.ts
content/types.ts
lib/cn.ts
lib/cta-targets.ts
playwright.config.ts
public/brand/ironvault-logo-dark.svg
public/brand/ironvault-logo-light.svg
public/brand/ironvault-mark.svg
public/images/brand/ironvault-og.jpg
public/images/hero/hero-athlete-dark-gym.jpg
public/images/facilities/strength-training-zone.jpg
public/images/trainers/alex-morgan.jpg
styles/base.css
styles/tokens.css
tests/e2e/phase-1-foundation.spec.ts
```

### Modified

```text
.gitignore            Playwright artifacts ignored
README.md             This document
app/globals.css       Tailwind entry + brand styles
app/layout.tsx        Archivo/Manrope, metadata, viewport, skip link
app/page.tsx          Phase 1 foundation preview
package.json          Scripts, engines, approved dev dependencies
package-lock.json     Lockfile for approved dev dependencies
```

### Removed (starter assets only)

```text
app/favicon.ico
public/file.svg
public/globe.svg
public/next.svg
public/vercel.svg
public/window.svg
```

Existing configuration (`next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `AGENTS.md`, `.agents/`, `skills-lock.json`) was preserved.

---

## Verification results

Run on Node `24.24.0`:

| Check | Result |
|---|---|
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass — `/` prerendered static |
| `npm run test:e2e` | **6/6 pass** (desktop + Pixel 7) |
| axe serious/critical violations | **0** |
| Console errors | **0** |
| Broken images | **0** |
| Horizontal overflow at desktop/mobile | None |
| Manual screenshot review | Desktop 1440px and Pixel 7 reviewed |
| Font loading | Archivo and Manrope both loaded; width axis active |

---

## Demo safeguards already in place

- Persistent `DEMO` badge in the header with screen-reader context.
- Section-level and footer fictional-demo disclosures.
- `noindex` / `nofollow` metadata and a disallow-all `robots.txt`.
- Contact data stored as display-only strings; no `tel:`, `mailto:`, `wa.me` or social URLs.
- No backend, payment SDK, analytics or data collection.
- Social share image explicitly states “FICTIONAL DEMO”.

---

## Next phase

**Phase 2 — Navigation and cinematic hero** (not started):

- Sticky header with transparent-to-dark scroll state, active-section indicator, Join Now CTA and demo badge.
- Accessible mobile drawer with focus trap, Escape handling and focus return.
- Full-bleed cinematic hero with final imagery, exact brand copy and two CTAs.
- Final hero image requires resolving the image-provider credential issue or supplying approved local assets.

**Stopped at the Phase 1 boundary as instructed.**
