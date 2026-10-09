# Vercel production deployment

The approved portfolio was initially deployed as a static bundle through the connected Vercel CLI on 9 October 2026. The same project is now connected to its private GitHub source repository for automated source builds.

- **Project:** `syed-ali-mustafa-wasti-portfolio`
- **Connected scope:** `personal-4b51`
- **Production alias:** https://syed-ali-mustafa-wasti-portfolio.vercel.app
- **Project ID:** `prj_Kyqr3A7mwjymbQs7U3TgcnnLSWmX`
- **GitHub source:** https://github.com/VideoPants/syed-ali-mustafa-wasti-portfolio
- **Repository visibility:** Private.
- **Production branch:** `main`.
- **Git deployment creation:** Enabled.
- **Initial manual deployment ID:** `dpl_7HFS78rwbb2kNxKoWDviU2kq6Ed2`
- **Initial deployment dashboard:** https://vercel.com/personal-4b51/syed-ali-mustafa-wasti-portfolio/7HFS78rwbb2kNxKoWDviU2kq6Ed2
- **Source directory:** `/home/user/workspace/ali-portfolio`
- **Vite build output:** `dist/public`.

## Future updates

Run `npm ci`, `npm run check`, and `npm run build` in the source project before pushing changes. Push approved changes to `main` to trigger a production build from GitHub. Vercel's project settings and the tracked `vercel.json` specify the Vite framework, `npm ci` install command, `npm run build`, and `dist/public` output directory. Other branches and pull requests use the project's preview-deployment behavior.

The root source directory is associated with the existing Vercel project through an ignored `.vercel/project.json`. Never create a replacement project or link to an unrelated project. Direct Vercel CLI commands must use fresh connector credentials, and deployment completion must be verified separately.

The private repository contains portfolio source, its development history, configuration, documentation, supplied logos, and CV. Build output, dependencies, environment files, and local Vercel metadata are ignored. Public web serving includes built HTML, JavaScript, CSS, logos, and the supplied CV PDF. Review checkouts and private GitHub repository code are not part of this source repository. No runtime secrets, backend server, or external connector dependencies are required.

## Public-site verification

The production alias returned HTTP 200 in an unauthenticated browser. The supplied logo variants loaded, the theme switch and motion controls worked, the Aurora canvas was animating, and the CV PDF returned HTTP 200 with `application/pdf`. All 32 course cards and 16 GitHub repository cards were present. Mobile width checks found no horizontal overflow, and no browser page errors were observed.
