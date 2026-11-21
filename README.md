# Syed Ali Mustafa Wasti Portfolio

A React portfolio rebuilt from the supplied CV. Uses Vite, Motion for React, and Lucide icons. The right-side profile terminal, case studies, education, experience, skills, and contact links are all backed by CV content.

Brand assets are the user's supplied SAMW logos, preserved as SVG vectors in `public/brand/`. The header uses the supplied standalone symbol on desktop and mobile, with “Syed Ali Mustafa Wasti” beside it as ordinary website text rather than lettering embedded in the logo image. The full lockup and its embedded name/tagline are not displayed. The symbol swaps between the original light and dark variants on theme change, as does the favicon. The button retains a screen-reader label and back-to-top behavior. The legacy standalone logo and favicon paths also contain the supplied light symbol, replacing the former custom mark.

## Motion visibility and controls

Motion starts on by default on every fresh load, as requested by the portfolio owner, including when the device prefers reduced motion. The clearly labeled header toggle lets visitors pause or re-enable it at any time. The app-level MotionPreference context controls effects and transition durations. MotionConfig uses `never` because motion is governed by that explicit app control, avoiding stale visual-element reduced-motion decisions when the toggle changes. The toggle shows its effective state rather than a misleading pause icon.

The `stack.json` terminal tab uses the structured snapshot in `client/src/stackData.ts`, grouping CV technologies, reviewed public-code contributions, and tools used in this portfolio into 15 fields. It includes enterprise AI/data workflows, Linux desktop integrations, desktop Java, infrastructure, security, animation libraries, and deployment tooling. The terminal has a stable-height, keyboard-scrollable code panel, responsive line wrapping, and dynamic line numbers. These are technology categories, not inferred proficiency ratings.

The React Bits Aurora shader uses physical canvas dimensions for `gl_FragCoord` normalization, including capped DPR scaling. A more visible aurora and CSS atmospheric drift appear in both themes; the CSS layer also supplies moving fallback visuals without WebGL. Motion drives the cursor ring and terminal float; the terminal settles when hovered or keyboard-focused. Cursor decoration remains desktop/fine-pointer only and does not replace the native cursor. Pause stops the procedural background and atmospheric loops, hides the cursor decoration, and reduces interface transitions. Anime.js counters and terminal-line effects use the same effective motion state.

## Run

```sh
npm install
npm run dev
npm run build
```

The static deployment bundle is `dist/public`. The included CV opens as a PDF in a separate tab. Contact delivery uses a Vercel Node.js function at `api/contact.js`. No cookies or browser storage are used by the application.

## GitHub and Vercel

The source repository is `VideoPants/syed-ali-mustafa-wasti-portfolio` (private). The existing Vercel project is `syed-ali-mustafa-wasti-portfolio`, serving https://syed-ali-mustafa-wasti-portfolio.vercel.app.

`vercel.json` defines the Vite framework, `npm ci` installation, `npm run build`, and `dist/public` output directory. Git integration is configured on the existing Vercel project, not a replacement project. Once linked, pushes to the production branch (`main`) can deploy production updates; other branches and pull requests follow the project's preview-deployment settings.

Local checks before pushing:

```sh
npm ci
npm run check
npm run build
```

Do not commit `.env` files, connector credentials, `node_modules`, build output, or `.vercel` local association files.

## Motion implementation

The implementation adapts documented Motion patterns rather than copied proprietary examples:

- Scroll progress: `useScroll` and `useSpring`, following https://motion.dev/docs/react-scroll-animations
- Shared terminal-tab and project-filter indicators: `layoutId`, following https://motion.dev/docs/react-layout-animations
- Project filtering: `layout`, `AnimatePresence`, and `mode="popLayout"`, with forwarded DOM refs.
- Code-tab crossfades and expanding case-study/experience content: `AnimatePresence`, following https://motion.dev/docs/react-animate-presence
- Entrance animations, chart illustration reveals, button hover/press feedback, and explicit motion control through `MotionConfig` and `MotionPreference`.

## Anime.js and React Bits

- Anime.js metric count-ups and staggered terminal-line reveals: https://animejs.com/documentation/animation/
- React Bits Aurora background, with local pause, viewport/visibility suspension, WebGL fallback, and capped resolution: https://reactbits.dev/backgrounds/aurora
- React Bits BlurText headline reveal: https://reactbits.dev/text-animations/blur-text
- React Bits Magnet on the primary CTA: https://reactbits.dev/animations/magnet
- Official TypeScript/CSS component sources were imported from React Bits' registry at https://reactbits.dev/r/Aurora-TS-CSS.json, https://reactbits.dev/r/BlurText-TS-CSS.json, and https://reactbits.dev/r/Magnet-TS-CSS.json.
- The optional desktop cursor halo uses Motion values and springs. It retains the normal cursor and is disabled for touch devices and the animation pause control.

The animated feature graphic is explicitly illustrative. All stated achievements are CV-reported, not independently verified benchmarks. Interface previews show feature concepts, not screenshots of deployed projects.

## Coursework

The supplied course list is preserved in `client/src/courses.json`: 32 distinct course entries, comprising 26 completed and six in progress for Fall 2026. ISTE 499 records two completed co-op terms, not two distinct course codes. Each course includes its full supplied catalog description and first-person website blurb.

The section opens with 12 relevant courses, including completed foundations and clearly labeled current studies. Visitors can view all courses, filter by status and subject, search codes/titles/topics, and expand full descriptions. No courses were omitted. NSSA 102 retains its original title and description, with the catalog retitling note preserved.

Every course has curated metadata in `client/src/courseTags.ts`: course type, explicitly supported languages/technologies, and topics taught or currently studied. Tags are clickable filters and included in multi-term keyword search. Five topics are previewed with an expand control for the remainder. Languages not identified in the supplied description (for example, a specific GCIS programming language) are not guessed.
# GitHub collection

`client/src/githubData.ts` is a curated snapshot updated on 21 November 2026, not a live API feed. The 18 project entries include 14 non-empty public repositories under VideoPants, two contributed team repositories, and two private-source projects presented through their public websites: Setline and this portfolio. Private code and commit links are not rendered. Empty repositories and personal machine configuration remain excluded.

All ten public authored PRs found in the GitHub review are listed with verified status: six merged, three open, and one closed without merging. Two grouped direct-commit highlights and one teammate PR merged by VideoPants remain distinct from authored PRs. The newest entry is the open Omarchy clock-time reminder proposal, https://github.com/omacom/omarchy/pull/15136. PR statistics derive from the contribution data rather than hardcoded numbers.

Setline is the first selected-work case study, linking to https://setline-chi.vercel.app rather than private source. Its description and tags reflect its Next.js 16/React 19 implementation, Prisma/PostgreSQL data layer, Auth.js, bilingual next-intl/RTL layouts, vendor workflows, Stripe test-mode checkout, Zod validation, Vitest tests and GitHub Actions. The stack terminal includes these technologies while retaining its 15 groups. Payment integration is described as test mode, not live commerce. The portfolio entry describes the contact endpoint without implying delivery is configured.

Repository descriptions were checked against source code, including the vaguely named academic exercises. Tutorial, collaborative, port, and early prototype scope is documented in source notes. Performance figures originate from the supplied CV and were not independently benchmarked. The GPU analysis code targets a stock index; EcoTrack's carbon service migrated to Climatiq; myRIT includes an Express/SQLite backend with simulated login.

The visitor-facing portfolio omits review methodology, source-provenance disclaimers, and repository context panels at the owner's request. Project details focus on implementation, while repository kinds, contribution authorship and status, course completion status, and upstream credit in the Linux-port summary remain intact. Review documentation and source notes are retained here for maintenance rather than displayed on the website.

## Mobile project layout

Below 850px, the airport operations graphic uses content-driven height so wrapped function rows, including SCALE, remain inside its surface. The contribution-navigation action occupies a separate flex row with explicit spacing and no inherited top margin. Desktop project layouts are unchanged.

## Secure contact delivery

The contact section has name, reply email, subject, and message fields. A Vercel function validates input, verifies Cloudflare Turnstile on the server (including hostname and action), and sends plain-text email through Resend. The recipient is fixed in server code to `aliwasti786@gmail.com`; visitors cannot supply a recipient or sender. Resend's `reply_to` is the visitor address, so replies reach the sender without spoofing their address.

Configure these environment variables in the existing Vercel project's Production environment, then redeploy:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | A Resend sending-only key scoped to the sender domain where available. Mark it sensitive. |
| `CONTACT_FROM_EMAIL` | A sender on a domain verified in Resend, e.g. `Portfolio <contact@your-domain.com>`. Do not impersonate a Gmail sender. |
| `TURNSTILE_SECRET_KEY` | The Cloudflare Turnstile widget's secret. Mark it sensitive. |
| `TURNSTILE_SITE_KEY` | The corresponding public widget site key. |
| `CONTACT_ALLOWED_ORIGINS` | `https://syed-ali-mustafa-wasti-portfolio.vercel.app` (comma-separated HTTPS origins if you add a custom domain). |

Restrict the Turnstile widget to the production hostname. Its action is `contact`. Do not add localhost or public test keys to production. These settings are read at runtime; none belong in `VITE_*` variables or source control. All four email/security values must exist before the form enables sending.

The endpoint enforces origin checks, JSON input, length limits, header-injection rejection, a honeypot, mandatory single-use Turnstile verification, request timeouts, and Resend idempotency. Per-instance throttling limits six attempts per ten minutes, but is not a global distributed rate limiter; add a Vercel Firewall rate-limit rule for `/api/contact` for stronger traffic control. The application does not log or store message bodies. Resend and Cloudflare process submissions/security data under their own service policies. There are no visitor auto-replies and no user-controlled email destination.

A successful response means Resend accepted the send request, not that Gmail inbox placement was independently confirmed. Missing configuration or provider failures never display success. In the static Computer preview, the form stays safely unavailable because Vercel functions run only on Vercel; the direct email link remains usable.

Use `npm test` for server tests (provider calls are mocked, so no test emails are sent), plus `npm run check` and `npm run build`. After configuration, test a real submission on the production site and confirm receipt in the inbox before declaring delivery operational.

Implementation references: [Resend email API](https://resend.com/docs/api-reference/emails/send-email), [Turnstile server validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/), and [Turnstile testing](https://developers.cloudflare.com/turnstile/troubleshooting/testing/).
