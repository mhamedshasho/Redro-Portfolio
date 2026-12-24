# Redro Portfolio

A responsive personal portfolio for Mohamed Shasho, built with React and Vite.

## Stack
- React + Vite
- React Three Fiber + Drei for the lazy-loaded 3D hero
- GSAP + ScrollTrigger for section reveals
- Motion for interface transitions and entrance choreography
- Lenis for optional smooth desktop scrolling
- AutoAnimate for project filtering
- Lucide React for interface icons

## Development
\`\`\`bash
npm install
npm run dev
\`\`\`

## Production build
\`\`\`bash
npm run build
npm run preview
\`\`\`

The 3D hero is dynamically imported and has a static fallback. Reduced-motion preferences disable nonessential motion and smooth scrolling.