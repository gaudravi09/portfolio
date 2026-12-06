# Ravi Gaud — Portfolio

The personal portfolio of Ravi Gaud, Full Stack Developer & Team Lead. It is a
single page: a profile sidebar beside a reading column with About, Experience,
Projects, Education, Skills and Contact.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript, strict mode
- Plain CSS, no UI or styling libraries. Every icon and illustration is inline SVG.
- ESLint for code problems, Prettier for formatting
- A static export (`output: 'export'`), hosted on Firebase Hosting

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command                | What it does                                                 |
| ---------------------- | ------------------------------------------------------------ |
| `npm run dev`          | Starts the development server                                |
| `npm run build`        | Builds the static site into `out/`                           |
| `npm run lint`         | Runs ESLint                                                  |
| `npm run format`       | Formats every file with Prettier                             |
| `npm run format:check` | Lists the files Prettier would change, without changing them |
| `npm run typecheck`    | Runs the TypeScript compiler without emitting files          |

## Project structure

```
public/
  Ravi_Gaud_Resume.pdf      The file behind "Download CV"
  ravi-gaud.jpg             The photo in the sidebar
  logos/                    Company and client logos
src/
  app/                      Routes and the document
    layout.tsx              Page metadata and the theme script
    robots.ts, sitemap.ts   /robots.txt and /sitemap.xml
    llms.txt/route.ts       /llms.txt, the content as Markdown for AI assistants
    opengraph-image.jpg     The picture shown when the link is shared
    page.tsx                Home page: renders the portfolio with the resume data
    not-found.tsx           404 page
    globals.css             Page background and 404 styles
    icon.svg                Favicon
  components/portfolio/     The page, one piece per file
    portfolio.tsx           The shell: layout and the state the pieces share
    portfolio.css           Lists the files in styles/, in the order they apply
    styles/                 The styles, one file per area: base (colour
                            palette), sidebar, nav, hero, timeline, dialog
                            and so on, with responsive last
    sidebar.tsx             Profile card
    section-nav.tsx         Sticky section links
    theme-toggle.tsx        Light and dark switch
    contact-dialog.tsx      "Contact Me" compose sheet
    toast.tsx               Confirmation messages
    sections/               Hero, About, Experience, Projects, Education,
                            Skills and Contact, plus the Section wrapper
                            and the date range they share
    graphics/               Inline SVG drawings: logo tiles, the portrait,
                            the hero illustration and the signature
  components/icons/         One file per icon, and `<Icon name="…" />` to
                            use one
  data/
    resume.ts               All of the site's content
    site.ts                 The site's address
    signature.ts            The handwritten signature, as pen strokes
  hooks/                    Scroll spy, reveal on scroll, in view, reduced
                            motion, the clock, toasts and timeouts
  lib/                      Plain functions: date spans, skill matching,
                            structured data and the llms.txt text
  types/
    resume.ts               The shape of the content
```

Only `portfolio.tsx` is marked `"use client"`. Everything it imports runs on
the client with it.

## Updating the content

Everything the page says lives in [`src/data/resume.ts`](src/data/resume.ts).
Edit that file to change the text, roles, projects, skills or links.

- **Resume PDF:** replace `public/Ravi_Gaud_Resume.pdf`, keeping the file name.
- **Photo:** replace `public/ravi-gaud.jpg`, or point `avatarSrc` in `resume.ts`
  at another file in `public/`. Without `avatarSrc`, a drawn portrait is shown.
- **Logos:** put the image in `public/logos/` and set `src` on the `logo` of a
  company, a role's client, a project or a school in `resume.ts`. Without
  `src`, the tile shows a glyph or letters.
- **Signature:** the strokes in `src/data/signature.ts` were redrawn from a photo
  of the handwritten signature. Each one is an SVG path with a pen width and
  the time it takes to write. Remove `signature` from `resume.ts` to hide it.
- **Key skills:** each chip under About highlights the roles whose `skills`
  list contains the same label, so keep the two spellings identical.
- **Colours:** the accent, paper and ink colours are the custom properties at
  the top of `src/components/portfolio/styles/base.css`. The page background in
  `globals.css` and the theme colours in `layout.tsx` repeat the two paper
  colours, so change them together.

## Deployment

The site is a static export, so `npm run build` writes plain files to `out/`
and Firebase Hosting serves them (project `gaudravi-dev`, see `firebase.json`
and `.firebaserc`).

- **Pushes to `main`** run `.github/workflows/firebase-hosting-merge.yml`:
  lint, type check, format check, build, then deploy to the live site. It can
  also be started by hand from the Actions tab.
- **Pull requests and other branches** run `.github/workflows/ci.yml`, which
  does the same checks without deploying.
- The deploy needs two repository secrets: `FIREBASE_PROJECT_ID` and
  `FIREBASE_SERVICE_ACCOUNT_GAUDRAVI_DEV`.
- The old Angular version of the site lives on the `angular` branch.
- Because the site is static, `cacheComponents`, `partialPrefetching` and
  server features such as redirects in `next.config.ts` can't be used. Put
  redirects in `firebase.json` instead.

## Search engines and sharing

- The site's address is set once, in `src/data/site.ts` (`https://gaudravi-dev.web.app`).
  The canonical link, sitemap, share preview and structured data all use it,
  so change it there if the site is hosted somewhere else.
- `/robots.txt` and `/sitemap.xml` are generated at build time.
- The page carries schema.org structured data (a profile page about a person),
  built from `resume.ts`.
- `/llms.txt` is the resume as Markdown for AI assistants, also built from
  `resume.ts`, so it never goes out of date.
- `src/app/opengraph-image.jpg` is the 1200 by 630 picture shown when the link
  is shared. Replace the file to change it.

## Features

- Follows the visitor's light or dark system theme, and remembers their choice
  when they use the toggle
- Navigation that tracks the section being read
- A link to each section: `/#about`, `/#experience`, `/#projects`,
  `/#education`, `/#skills` and `/#contact` open the page at that section
- Key-skill chips that highlight the roles where each technology was used
- A contact sheet that opens a pre-filled email draft, and one-click copy of
  the email address
- Responsive from phone to desktop, with reduced-motion support

## Credits

The page is adapted from
[sidebar-portfolio-template](https://kedhar-components.pages.dev/#sidebar-portfolio-template)
by [Kedhareswer Naidu](https://kedhar.pages.dev), used under the MIT license.
