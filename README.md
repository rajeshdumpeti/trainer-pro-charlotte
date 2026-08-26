# Trainer Pro Charlotte

A premium, mobile-first demo website for a Charlotte personal trainer. The experience guides visitors from discovery through trust and into a low-friction consultation action.

## Features

- Immersive editorial hero and original fitness photography
- Centralized trainer, program, testimonial, process, and FAQ content
- Accessible mobile navigation, accordion, focus states, and reduced-motion support
- Motion-powered entrances and a GSAP scroll-progress coaching timeline
- Responsive conversion UX with a contextual mobile booking bar
- GitHub Pages-ready SEO, metadata, sitemap, robots, and structured data

## Stack

Vite, React, TypeScript, Tailwind CSS, Motion, GSAP/ScrollTrigger, and Lucide React.

## Local setup

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

## Deploy

```bash
npm run deploy
```

Production target: https://rajeshdumpeti.github.io/trainer-pro-charlotte/

## Customize

Edit `src/data/trainer.ts` for identity, contact details, navigation, specialties, programs, stories, process, and FAQs. Replace the three assets in `public/images/` with verified trainer photography while keeping the filenames, or update the image references in the section components. Update SEO and visible structured data in `index.html` once final business details are verified.

## Structure

```text
src/
  components/
    layout/
    motion/
    navigation/
    sections/
    ui/
  data/trainer.ts
  hooks/
  App.tsx
  index.css
```

All identities, credentials, and client stories in this demo are explicitly placeholders and must be replaced with verified content before commercial launch.
