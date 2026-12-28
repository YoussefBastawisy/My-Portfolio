# Handoff

Written 2026-12-28 for the next session. Read this first. This repository is public, so keep secrets and private details out of this file.

## Where things stand

- Live site: https://youssef-bastawisy.vercel.app. Vercel publishes every push to `main` and builds a preview for every other branch.
- PR #4 is merged and live. It brought the 2027 roadmap, six project pages, a safer contact form, less JavaScript and Next.js 15.5.31.
- No work is half finished. The next steps below are optional.
- Youssef plans to share `/roadmap` on LinkedIn. It isn't known whether that has happened yet.

## What this is

Youssef Bastawisy's portfolio, not a blog, although it began as a blog template. It presents Youssef as an AI engineer who builds production agents.

Next.js 15.5 (App Router), React 19, Tailwind CSS 4, TypeScript.

| Path                                         | What it holds                                                                |
| -------------------------------------------- | ---------------------------------------------------------------------------- |
| `app/Main.tsx`                               | Home page                                                                    |
| `app/<page>/page.tsx`                        | Metadata and structured data. The page itself is in `*Content.tsx` beside it |
| `app/projects/[slug]/`                       | One page per project, plus its social preview image                          |
| `data/projectsData.ts`                       | Projects. Adding one here creates its page, card and sitemap entry           |
| `data/roadmap.ts`                            | Roadmap phases, projects, links, tips, and the `edition` year and date       |
| `data/experience.ts`, `data/skills.ts`       | Roles and skills                                                             |
| `data/siteMetadata.js`                       | Name, public email, links, site address                                      |
| `css/tailwind.css`                           | Colours, fonts and all animation                                             |
| `components/BrandLogo.tsx`                   | The YOU logo as drawn paths. Don't edit the paths                            |
| `public/static/Youssef-Bastawisy-Resume.pdf` | The source of truth for every fact on the site                               |

## Youssef's rules

These are decisions Youssef has made. Follow them without asking again.

- **Look:** modern, minimal and premium. One blue accent, taken from the portrait, on dark brown and ivory. No gradients, particles or flashy motion.
- **Real content only:** no invented testimonials, numbers or endorsements. Every project fact must be in the resume.
- **No project cards on the home page.** They belong on `/projects`. Links to that page are fine.
- **Brand in English only:** no Arabic lettering in the logo or name, no "YB" monogram, and no portrait used as a logo. The logo is YOU.
- **No sources or method note on the roadmap page.** Youssef had one removed.
- **Copy:** plain and direct. No emoji in headings.

## Working on it

```bash
npm ci            # peer dependency warnings are normal
npm run dev       # http://localhost:3000
npm run build     # must pass before pushing
npx eslint app components data
npx tsc --noEmit --tsBuildInfoFile /tmp/check.tsbuildinfo   # run a build first
```

- Use npm. The Yarn files are left over from the template.
- The build downloads its fonts from Google Fonts, so it needs access to `fonts.googleapis.com` and `fonts.gstatic.com`.
- Don't run a build while the dev server is running. They share `.next` and break each other.
- Don't add an `app/icon.svg`. The config turns every SVG into a component and the build fails.
- Social preview images (`opengraph-image.tsx`) accept only strings as text, so write ``{`${number}`}``. Any `div` with several children needs `display: flex`.
- Commits run ESLint and Prettier through a hook. Fix what it reports instead of skipping it.
- Use a branch and a pull request, and ask Youssef before merging, because a merge publishes the site.

## How it was checked

On 2026-12-26 the live site passed all of these. The scripts were temporary and are not in the repository, so rebuild the ones you need with Playwright and axe-core.

- Contact form: errors, focus, message kept after sending, copied text
- Project cards, "Next project" through all six, back button
- Roadmap menu: jumps, the marked phase, and instant jumps with reduced motion
- Mobile menu, no sideways scroll, all content visible without JavaScript
- Every sitemap address loads, and an unknown project is a 404
- axe-core on every page, light and dark, desktop and phone: no violations (all pages checked locally, the roadmap also on the live site)
- All 73 outside links on the roadmap load

When testing, load a few pages at a time. Many at once causes timeouts that aren't real.

## Next steps

Waiting for Youssef's decision:

1. **Visitor statistics.** Nothing counts visits today. Vercel Analytics was offered: Youssef turns it on in the Vercel dashboard, then add `@vercel/analytics` to `app/layout.tsx`. Best done before the LinkedIn post. The Umami code already there does nothing without `NEXT_UMAMI_ID`.
2. **Sending from the contact form.** It opens the visitor's email app. Sending directly needs an account with a service such as Resend, and its key stored in Vercel, never in this repository.

Cleanup, when wanted:

- `.github/workflows/pages.yml` fails on every push to `main`, because it looks for a `yarn.lock` that doesn't exist. It has no effect on the live site and can be removed or turned off.
- Nothing uses `AnimatedElement`, `LayoutWrapper`, `PageTitle`, `MDXComponents` or `TableWrapper` in `components/`. With `AnimatedElement` gone, `framer-motion` can be uninstalled.
- No page reads anything from Contentlayer. Removing it would also clear the one critical `npm audit` advisory, `protobufjs`, which is only used while building.
- `scripts/rss.mjs` still writes an empty `/feed.xml` that nothing links to.

The roadmap is dated. Recheck its links and tools before changing `edition` to a later year.

## Not in this repository

The full brand kit (logos, banners, templates, guide) is on Youssef's computer. Ask for a file if you need one.
