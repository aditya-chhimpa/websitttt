# Adi — Portfolio

Personal portfolio site: home, about, projects, writing, and a hidden-by-default
gallery. Built on [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio)
by [Once UI](https://once-ui.com) — Next.js + TypeScript, MDX-based content.

## Getting started

**1. Install dependencies**
```
npm install
```

**2. Run the dev server**
```
npm run dev
```
Then open http://localhost:3000 in a browser.

**3. Build for production**
```
npm run build
```

Requires Node.js v18.17 or newer.

## Where to edit things

| What you want to change | File |
|---|---|
| Your name, role, bio, work experience, skills, social links | `src/resources/content.tsx` |
| Site-wide theme (colors, fonts, which pages are enabled) | `src/resources/once-ui.config.ts` |
| Add a new write-up | new `.mdx` file in `src/app/blog/posts/` |
| Add a new project | new `.mdx` file in `src/app/work/projects/` |
| Your avatar photo | replace `public/images/avatar.jpg` (currently a placeholder) |

`content.tsx` is the one file most edits start from — it drives the nav labels,
page titles, and the entire About page.

### Things still set to placeholders

- `person.email` and the GitHub/LinkedIn links in `src/resources/content.tsx`
- `public/images/avatar.jpg` — a generated placeholder, swap in a real photo
- The work experience, education, and skills entries on the About page
- The 3 example projects and 1 example write-up (each has its own `.mdx` file with instructions inside)
- `baseURL` in `src/resources/once-ui.config.ts`, once you have a real domain

The gallery page is built but hidden from navigation (`routes["/gallery"]` in
`once-ui.config.ts`) since there are no real photos in it yet — flip it to `true`
and add images if you want to use it.

## Deploying

This is a full Next.js app (not static HTML), so it needs a host that runs
Node.js — [Vercel](https://vercel.com) is the simplest option and is what this
template is built for: connect the GitHub repo and it deploys automatically on
every push, no extra config needed. Plain GitHub Pages won't work as-is since
it only serves static files.

## License

Built on the Magic Portfolio template, distributed under CC BY-NC 4.0:
- Attribution to Once UI / Magic Portfolio is required (see `LICENSE`).
- Commercial usage is not allowed under this license.

See `LICENSE` for the full text.
