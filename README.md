# Ravi Gaud — Portfolio

The personal portfolio of Ravi Gaud, Full Stack Developer & Team Lead. It is a
single page: a profile sidebar beside a reading column with About, Experience,
Projects, Education, Skills and Contact.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript, strict mode
- Plain CSS, no UI or styling libraries. Every icon and illustration is inline SVG.
- ESLint for code problems, Prettier for formatting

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
| `npm run build`        | Builds the site for production                               |
| `npm start`            | Serves the production build                                  |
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
    page.tsx                Home page: renders the portfolio with the resume data
    not-found.tsx           404 page
    globals.css             Page background and 404 styles
    icon.svg                Favicon
  components/portfolio/     The page, one piece per file
    portfolio.tsx           The shell: layout and the state the pieces share
    portfolio.css           Styles and colour palette for all of it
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
    signature.ts            The handwritten signature, as pen strokes
  hooks/                    Scroll spy, reveal on scroll, in view, reduced
                            motion, the clock, toasts and timeouts
  lib/                      Plain functions: date spans and skill matching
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
  the top of `src/components/portfolio/portfolio.css`. The page background in
  `globals.css` and the theme colours in `layout.tsx` repeat the two paper
  colours, so change them together.

## Features

- Follows the visitor's light or dark system theme, and remembers their choice
  when they use the toggle
- Navigation that tracks the section being read
- Key-skill chips that highlight the roles where each technology was used
- A contact sheet that opens a pre-filled email draft, and one-click copy of
  the email address
- Responsive from phone to desktop, with reduced-motion support

## Credits

The page is adapted from
[sidebar-portfolio-template](https://kedhar-components.pages.dev/#sidebar-portfolio-template)
by [Kedhareswer Naidu](https://kedhar.pages.dev), used under the MIT license.
