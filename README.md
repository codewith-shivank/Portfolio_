# CodeWithShivank portfolio

An editorial developer portfolio built with Next.js, TypeScript, and CSS. The visual direction uses a warm paper / ink palette with a signal-green accent, an interactive pointer-reactive hero code canvas, and an index-like project presentation.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Checks before sharing

Run the full verification suite before opening a pull request or deploying:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

For a client or recruiter to open the site outside your computer, deploy the branch to a hosting provider such as Vercel and share its preview URL.

## Personalize before launch

- Update your profile details, headline, and contact emails (`codewithshivank@outlook.com` / `codewithshivank@gmail.com`) in `lib/identity.ts`.
- Update featured projects and case-study copy in `lib/projects.ts`.
- Verify that each featured repository URL is public and matches its description.
- Experience details are omitted; education is limited to the supplied BCA-at-BBDU headline.

## Design notes

- The hero renders an interactive 2D `<canvas>` code-snippet animation (`components/hero/particle.tsx`) with pointer proximity highlighting and automatic snippet cycling.
- Project thumbnails are built from CSS primitives, and case-study pages are statically generated at `app/work/[slug]/page.tsx`.
- OpenGraph and Twitter preview images are generated as PNGs via `app/opengraph-image.tsx`.
- Motion is limited to the hero pointer response, project hover feedback, section reveals, and the mobile navigation. `prefers-reduced-motion` disables those effects.
