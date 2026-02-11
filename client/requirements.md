## Packages
@react-three/fiber | Lightweight Three.js renderer for React (3D hero/globe/mockups)
@react-three/drei | Helpful 3D helpers (Float, OrbitControls, Environment, Text)
three | Core 3D library used by fiber/drei
react-helmet-async | SEO: title/meta/OG tags per route (safe with async rendering)

## Notes
Single route `/` only (landing page); `/api/contact` POST used for contact form submission.
3D canvases are lazy-loaded and disabled for users with prefers-reduced-motion.
Dark theme default; uses next-themes (already installed in base stack).
Google Map uses iframe embed (no API key required).
Tailwind config should extend fontFamily for `display` and `body` if you want class utilities; CSS already sets font-family via variables.
