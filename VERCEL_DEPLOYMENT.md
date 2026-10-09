# Vercel production deployment

The approved portfolio was deployed through the connected Vercel CLI on 9 October 2026. It is a static deployment of the tested build, not a Git-integrated source deployment.

- **Project:** `syed-ali-mustafa-wasti-portfolio`
- **Connected scope:** `personal-4b51`
- **Production alias:** https://syed-ali-mustafa-wasti-portfolio.vercel.app
- **Deployment ID:** `dpl_7HFS78rwbb2kNxKoWDviU2kq6Ed2`
- **Deployment URL:** https://syed-ali-mustafa-wasti-portfolio-cvs66re8w-personal-4b51.vercel.app
- **Dashboard:** https://vercel.com/personal-4b51/syed-ali-mustafa-wasti-portfolio/7HFS78rwbb2kNxKoWDviU2kq6Ed2
- **Verified final status:** Ready, production.
- **Deployed local directory:** `/home/user/workspace/ali-portfolio/dist/public`

## Future updates

Run `npm run build` in the source project. Vite clears the output directory, so the output directory's `.vercel/project.json` link may need to be restored by linking it explicitly to the existing project and scope above. Never create a replacement project or link to an unrelated project. Deployment commands must use a fresh Vercel connector credential context and must be followed by a separate status verification.

The publication includes only built HTML, JavaScript, CSS, logos, and the supplied CV PDF. Source code, review checkouts, and private-repository material were not uploaded. No server, runtime secrets, or external connector dependencies are needed by the portfolio.

## Public-site verification

The production alias returned HTTP 200 in an unauthenticated browser. The supplied logo variants loaded, the theme switch and motion controls worked, the Aurora canvas was animating, and the CV PDF returned HTTP 200 with `application/pdf`. All 32 course cards and 16 GitHub repository cards were present. Mobile width checks found no horizontal overflow, and no browser page errors were observed.
