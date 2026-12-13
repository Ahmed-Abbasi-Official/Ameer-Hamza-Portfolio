# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — dev server (Turbopack)
- `npm run build` / `npm start` — production build / serve (`output: 'standalone'` in `next.config.mjs`)
- `npm run lint` — `next lint` (ESLint 9 flat config in `eslint.config.mjs`)

No test framework is configured.

## Architecture

Single-page Next.js 15 (App Router, React 19, Tailwind v4) PWA portfolio. `src/app/page.tsx` is a client component that stacks `Header`, `Hero`, `About` (profile + skills), `Experience` (experience + internships), `Projects`, `Research`, `Achievements`, `Education`, `Contact`, `Footer` from `src/components/sections/`. The header nav links (`#id` anchors) in `src/components/header.tsx` must match section ids.

**All site content lives in `constant.ts` (repo root)** as a single `profileData` object typed by `IProfile` in `types.d.ts` (root). Sections import it via a relative path (`../../../constant`), not the `@/` alias (which only maps to `./src/*`). To add a content field, update both files. Empty strings/arrays are intentional placeholders: components skip rendering empty fields (CV link, GitHub/LinkedIn, project images/links/objective/results, internship details), so filling a value in `constant.ts` makes it appear.

Other cross-file pieces:
- **Icons**: `profileData` stores Lucide icon names as strings (e.g. `"Palette"`); `src/components/Icon.tsx` resolves them dynamically from `lucide-react`, so names must match exactly.
- **Contact form**: `contact.tsx` → `POST /api/send-mail` (`src/app/api/send-mail/route.ts`) → `src/lib/sendEmail.ts` (nodemailer over Gmail SMTP). The sender and recipient are both `profileData.contact.email`; auth requires `GMAIL_APP_PASSWORD` in `.env`. Form values are interpolated into the HTML email without sanitization or server-side validation.
- **Analytics**: `NEXT_PUBLIC_GA_MEASUREMENT_ID` enables GA4 (`src/lib/analytics.ts`); it only fires when `NODE_ENV === 'production'`. `useSectionTracking` (IntersectionObserver) reports section views.
- **Hero visuals**: the 3D sphere uses `@react-three/fiber`/`drei` (`AnimatedSphere.tsx`), loaded with `next/dynamic`; GSAP + ScrollTrigger drive animations. Theme switching uses `next-themes` (`theme-provider.tsx`, Tailwind `dark:` classes).
- **PWA / metadata**: `public/manifest.json` and the icon folders (`android`, `ios`, `windows11`) plus `APP_*` metadata constants in `src/app/layout.tsx` must be updated together when rebranding (see README steps).
