# Operation Indore 2027

An interactive, single-viewport New Year 2027 comedy dossier investigating a suspiciously pending visit to Indore, hosted by the **Ministry of Pending Promises**.

Built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide React, and Canvas Confetti.

## Features

- **8-Stage Interactive Flow**: Portal boot sequence, New Year 2027 confetti celebration, Official Case File (`IND-2027-001`), Evidence Department (`Exhibit A–D`), 5-level Progressive Chaos Escalation, Final Verdict, Rejection/Postponement loop, Promise Acceptance with animated **Certificate of Promise** & `tel:` verification, and Portal Shutdown.
- **Mobile-First & WhatsApp Ready**: Viewport-centered dossier cards, 44px+ touch targets, no horizontal overflow, lazy-loaded route chunks, next-screen GIF/audio preloading, and Open Graph preview metadata (`public/images/og-preview.png`).
- **Single-Channel Audio Engine**: Unlocks on first user gesture, prevents overlapping sounds, supports global mute/unmute, and falls back to Web Audio synthesis if needed.
- **Accessible**: Keyboard navigation, visible focus rings, and `MotionConfig reducedMotion="user"` support.

## Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Typecheck & build for production
npm run build

# 4. Lint codebase
npm run lint
```

## Personalization & Configuration

All personalization fields live in `src/data/config.ts`—you do not need to edit any UI components:

- `recipientName` / `recipientSalutation`: Recipient name or nickname.
- `creatorName`: Your name (displayed on the Certificate of Promise signature & call button label).
- `phoneNumber` / `phoneDisplay`: E.164 phone number used for the `tel:` verification link.
- `year` / `targetCity` / `caseId`: Event year, destination city, and case number.
- `src/data/content.ts`: All dialogue, button labels, stamps, and sticky notes.
- `src/data/assets.ts`: GIF and sound effect file mappings and preload rules.

## Vercel Deployment

The project includes `vercel.json` configured for Vite static output (`dist/`), SPA routing, and immutable caching for `public/gifs/` and `public/sounds/`.

To deploy manually via Vercel CLI when ready:

```bash
npm i -g vercel
vercel
```

Or connect the Git repository in the Vercel dashboard (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).

## Asset Credits

All GIFs (sourced via GIPHY) and sound effects (sourced via MyInstants) are locally hosted in `public/gifs/` and `public/sounds/` and cataloged with their original source URLs in [ASSET_MANIFEST.md](./ASSET_MANIFEST.md).
