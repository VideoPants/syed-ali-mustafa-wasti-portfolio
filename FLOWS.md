# Portfolio regression checks

## Initial page and navigation
- Start: home, desktop and 375px mobile.
- Expect: full name beside standalone logo, readable hero and terminal, Motion on.
- Steps: visit Selected work, GitHub, Experience, About, Coursework, Let's talk, then brand/back to top.
- Expect: correct section reached without horizontal overflow.

## Theme, motion and terminal
- Steps: switch light/dark/light; pause/resume; open stack.json and return to profile.json.
- Expect: readable themes, correct pressed/selected states, scrollable terminal.
- Requested: stack.json includes Next.js, PostgreSQL, Prisma, Auth.js, next-intl and Vitest.

## Selected work
- Steps: cycle all categories, restore All work; expand/collapse Details.
- Expect: counts match cards; other projects remain intact.
- Requested: Setline appears first with description, tags, implementation details, and live-demo link instead of private source links.

## GitHub collection
- Steps: expand/collapse all repositories; search by project/technology; cycle kinds; clear search; try no-match text and Reset filters.
- Expect: results and counters work.
- Requested: Setline and portfolio cards; no private code/commit links; working live-site links.

## Contributions
- Steps: open Contributions; cycle status filters; search reminders; open PR; switch back.
- Expect: 13 highlights, 10 authored PRs, six merged and three open.
- Requested: Omarchy clock-time reminder PR first with Open status; repository summary covers both contributions.

## Experience and coursework
- Steps: expand/collapse experience; cycle course status filters; subject filter; keyword search; topic filter and clear; expand description/topics; reset empty result.
- Expect: 32 courses preserved, 26 completed and six in progress.

## Contact, CV and footer
- Steps: open CV; visit contact; copy email; inspect form fields and disabled send; back to top.
- Expect: CV opens, fields visible, delivery unavailable without provider setup; no email sent.

## Responsive and exploratory checks
- Steps: resize desktop/mobile/desktop; inspect new cards/details and search in both themes; try multiword/case-insensitive and no-match searches.
- Expect: no clipped text, horizontal overflow, new console errors or private source links.

## Delivery
- Repeat Setline details/live link, GitHub search and unrelated theme/terminal flow on production and hosted preview in fresh contexts.
- Confirm deployment version; QA notes stay outside dist/public.
