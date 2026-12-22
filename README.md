# Anuja Mushan — Portfolio

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion (Framer Motion)

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit content
Everything (text, jobs, skills, projects, links) is in `src/data/resume.ts`.
Replace the photo at `public/anuja.jpg` and the resume at `public/Anuja_Mushan_QA_Resume.pdf`.

## Features
Light/dark toggle (remembers choice) · typewriter roles · animated stats · scroll reveal · scroll progress + back-to-top · resume download · copy-email · mobile menu · auto OG share image · favicon · sitemap & robots · reduced-motion support.

## Deploy to Vercel
1. Push this folder to a new GitHub repo.
2. On vercel.com → Add New → Project → import the repo → Deploy (no settings needed).
3. Update `siteUrl` in `src/data/resume.ts` to the live URL for correct link previews.

## Animations (Motion)
- Presets live in `src/lib/motion.ts` (`fadeUp`, `lift`) — change timing there once for the whole site.
- `src/components/Motion.tsx` exports motion elements (`MDiv`, `MP`, `MH2`…) usable in Server Components.
- Hero: staggered intro, word-by-word name reveal, parallax photo, draggable test-run card.
- Navbar: sliding active-link pill, hides on scroll down, animated mobile menu.
- Scroll progress bar (spring), counters, card hover/tap springs, staggered skill chips.
- `MotionConfig reducedMotion="user"` turns motion off for visitors who ask for less motion.
