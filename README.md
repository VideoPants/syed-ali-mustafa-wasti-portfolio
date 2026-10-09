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

## Anime.js and React Bits

- Anime.js metric count-ups and staggered terminal-line reveals: https://animejs.com/documentation/animation/
- React Bits Aurora background, with local pause, viewport/visibility suspension, WebGL fallback, and capped resolution: https://reactbits.dev/backgrounds/aurora
- React Bits BlurText headline reveal: https://reactbits.dev/text-animations/blur-text
- React Bits Magnet on the primary CTA: https://reactbits.dev/animations/magnet
- Official TypeScript/CSS component sources were imported from React Bits' registry at https://reactbits.dev/r/Aurora-TS-CSS.json, https://reactbits.dev/r/BlurText-TS-CSS.json, and https://reactbits.dev/r/Magnet-TS-CSS.json.
- The optional desktop cursor halo uses Motion values and springs. It retains the normal cursor and is disabled for touch devices, reduced-motion settings, and the animation pause control.

The animated feature graphic is explicitly illustrative. All stated achievements are CV-reported, not independently verified benchmarks. Interface previews show feature concepts, not screenshots of deployed projects.

## Coursework

The supplied course list is preserved in `client/src/courses.json`: 32 distinct course entries, comprising 26 completed and six in progress for Fall 2026. ISTE 499 records two completed co-op terms, not two distinct course codes. Each course includes its full supplied catalog description and first-person website blurb.

The section opens with 12 relevant courses, including completed foundations and clearly labeled current studies. Visitors can view all courses, filter by status and subject, search codes/titles/topics, and expand full descriptions. No courses were omitted. NSSA 102 retains its original title and description, with the catalog retitling note preserved.

Every course has curated metadata in `client/src/courseTags.ts`: course type, explicitly supported languages/technologies, and topics taught or currently studied. Tags are clickable filters and included in multi-term keyword search. Five topics are previewed with an expand control for the remainder. Languages not identified in the supplied description (for example, a specific GCIS programming language) are not guessed.
