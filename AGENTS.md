# Wedding Website — Agent Instructions

## 1. Visual Identity & UI Rules
- Theme: Minimalist, interactive greenish palette (deep forest green, soft sage, warm cream/ivory backgrounds).
- Typography & Motion: Keep smooth scroll reveals, clean spacing, and existing font pairings intact.
- Mobile-First: Every section (Hero, Timeline/Events, Venue Map, RSVP Card) must remain responsive on mobile viewports without horizontal overflow.

## 2. File Ownership & Architecture
- Frontend UI (`src/components/`, `src/app/` or `src/pages/`): Handled in Antigravity IDE. Do not strip custom Tailwind/CSS classes when wiring data.
- Backend & Utilities (`src/lib/`, `src/api/` or `app/api/`): Handled by Codex. Keep database clients, validation schemas, and WhatsApp URL builders modular and strictly typed.

## 3. Verification Requirement
- Always run `npm run build` (or `npm run lint`) after making changes to verify zero broken imports or type errors.