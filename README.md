# Poorna Sri A. — 3D Portfolio

A personalized, single-page portfolio for Poorna Sri A., a second-year B.E. Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. The site uses React, Vite, Three.js / React Three Fiber, and GSAP, with a dark neon visual theme and an animated 3D background.

## Run locally

**Requirements:** Node.js 20.19+ or 22.12+ (recommended for Vite 8) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`. Deploy that folder to a static host such as Vercel, Netlify, or GitHub Pages.

## Personalization

- `src/data.js` contains the portfolio text, education, skills, project descriptions, contact details, and profile links.
- `public/Poorna_Sri_Resume.pdf` is linked from the navigation and contact section.
- `src/index.css` contains the dark neon color palette.
- `src/components/Scene3D.jsx` controls the animated 3D background.

Project descriptions are intentionally kept general where detailed technical descriptions were not included in the supplied resume.
