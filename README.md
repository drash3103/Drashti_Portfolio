# Drashti Bhaveshkumar Joshi — Personal Portfolio

A clean, warm, static-exported Next.js portfolio website built with TypeScript, Tailwind CSS, and Framer Motion.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Updating Content

All site copy and structured data live under `content/`:
- `content/profile.ts` — Name, headline, intro, social links, languages, and skills
- `content/about.ts` — Story, how I work, beyond work, and quick facts
- `content/experience.ts` — Work, internships, teaching, and leadership timeline
- `content/education.ts` — Degrees and coursework
- `content/publications.ts` — Papers, technical reports, and ongoing research
- `content/awards.ts` — Hackathon wins, GATE score, and certifications
- `content/projects.ts` — Featured case studies (`/work/[slug]`)
- `content/repo-overrides.ts` — Visibility (`featured` / `show` / `hide`), themes, and one-line descriptions for GitHub repos
- `content/now.ts` — Current focus and `lastUpdated` date
- `public/cv.pdf` — Downloadable CV

## Refreshing GitHub Data

To pull the latest public repositories for `drash3103` and merge them with `content/repo-overrides.ts` into `content/github.json`:

```bash
npm run fetch-github
```

## Production Build & Deployment

This site uses Next.js static export (`output: "export"` in `next.config.ts`):

```bash
npm run build
```

The static site is generated in `out/` and can be deployed directly to **Vercel**, **GitHub Pages**, **Cloudflare Pages**, or **Netlify**.
