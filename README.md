# Ali Wasti Portfolio

A React portfolio rebuilt from the supplied CV. Uses Vite, Motion for React, and Lucide icons. The right-side profile terminal, case studies, education, experience, skills, and contact links are all backed by CV content.

## Run

```sh
npm install
npm run dev
npm run build
```

The static deployment bundle is `dist/public`. The included CV opens as a PDF in a separate tab. No backend, cookies, or browser storage are required.

## Motion implementation

The implementation adapts documented Motion patterns rather than copied proprietary examples:

- Scroll progress: `useScroll` and `useSpring`, following https://motion.dev/docs/react-scroll-animations
- Shared terminal-tab and project-filter indicators: `layoutId`, following https://motion.dev/docs/react-layout-animations
- Project filtering: `layout`, `AnimatePresence`, and `mode="popLayout"`, with forwarded DOM refs.
- Code-tab crossfades and expanding case-study/experience content: `AnimatePresence`, following https://motion.dev/docs/react-animate-presence
- Entrance animations, chart illustration reveals, button hover/press feedback, and reduced-motion handling through `MotionConfig` and `useReducedMotion`.

The animated feature graphic is explicitly illustrative. All stated achievements are CV-reported, not independently verified benchmarks. Interface previews show feature concepts, not screenshots of deployed projects.
