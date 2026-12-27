# Institutional Leadership Dossier

A formal academic leadership website designed for a Director or Principal of an engineering and higher education institute. Built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

> **Note:** All profile details, institutional metrics, initiatives, and contact channels use representative mock data (featuring **Dr. A. P. J. Abdul Kalam** as a sample academic leader).

## Features
- **Executive Academic Design:** Light Ivory & Oxford Navy default palette with optional Evening Study dark mode.
- **Profile Portrait & Leadership Dossier:** Dedicated framed mock portrait on the Overview and Director Profile pages.
- **Compressed Imagery:** Every image in `public/plates/` is optimized and compressed below 500 KB.
- **Back to Top Navigation:** Floating accessible button and inline footer action for smooth scrolling back to the top.
- **Institutional Footer Credit:** Includes a clickable link to the official Incubation Center, DYPCOEI website.

## Routes
- `/` — Executive Overview (Profile Portrait, Key Metrics, Director's Message, Initiatives)
- `/initiatives` (alias `/works`) — Strategic Initiatives Archive (Showcase Grid & Sortable Ledger)
- `/initiatives/:slug` (alias `/works/:slug`) — Detailed Initiative Report with Before/After Slider
- `/profile` (aliases `/about`, `/dossier`) — Director Profile, Vision Pillars, Academic Tenure & Governance Matrix
- `/office` (aliases `/contact`, `/dispatch`) — Office of the Director & Correspondence Form

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

## Deployment
- **Vercel / Netlify:** Import the repository directly (`npm run build`, output directory `dist`). `vercel.json` is preconfigured for client-side routing.

---
Designed by [Incubation Center, DYPCOEI](https://dypcoeiincubationcentre.com/index.html)
