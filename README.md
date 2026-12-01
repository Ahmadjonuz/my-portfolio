# Ahmadjon Karimov: Portfolio (CARBON)

Next.js 15 + React 19 + TypeScript. Dark and light modes (CARBON palette), English / Uzbek / Russian, conversational navigation.
Build was verified with `npm run build`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

## Update your existing site (same GitHub repo, same Vercel project, same domain)

The domain `akhmadjon.uz` is already connected to your Vercel project, so you do **not** need to create a new project or touch DNS. Replace the code in the existing repository:

1. Clone your repo (`git clone https://github.com/Ahmadjonuz/my-portfolio.git`) and create a safe branch: `git checkout -b redesign`
2. Delete everything in the folder **except** the hidden `.git` folder.
3. Copy the contents of this project into it (`package.json`, `src`, `public`, ...).
4. `git add -A`, `git commit -m "Redesign: CARBON portfolio"`, `git push -u origin redesign`
5. Vercel builds a **Preview** link for the `redesign` branch automatically. Check it on phone and desktop.
6. When happy, merge `redesign` into `main` (GitHub: Pull request → Merge). Vercel deploys it to `akhmadjon.uz`.

The old version stays in git history. To go back: Vercel → Deployments → pick the old one → **Instant Rollback**.

## Deploy to Vercel (brand-new project instead)

**Option A (recommended): GitHub**
1. Create a GitHub repository and upload this folder (without `node_modules` and `.next`, `.gitignore` already excludes them).
2. On vercel.com choose **Add New → Project**, import the repository.
3. Framework is detected as Next.js. No environment variables needed. Press **Deploy**.
4. Custom domain: Project → **Settings → Domains** → add `akhmadjon.uz` and follow the DNS instructions.

**Option B: CLI**
```bash
npm i -g vercel
vercel          # first deploy (preview)
vercel --prod   # production
```

## Where to put your images

All files go in `public/images/`. Paths below are served from the site root (`public/images/me.jpg` → `/images/me.jpg`).

| What | Put the file here | Size |
|---|---|---|
| Your portrait (hero card + link preview) | `public/images/me.jpg` | 4:5, e.g. 900×1125, under 300 KB. **A temporary crop is included: replace it with your original photo** |
| Weather App screenshot | `public/images/projects/weather-app.png` | 16:10 (already copied from your old repo) |
| GreenMark screenshot | `public/images/projects/greenmark.png` | 16:10 (already copied) |
| UZB AI screenshot | `public/images/projects/uzb-ai.png` | 16:10 (already copied) |
| Network lab screenshots | `public/images/labs/network/` | any |
| Linux lab terminal screenshots | `public/images/labs/linux/` | any |
| DevOps workflow screenshots | `public/images/labs/devops/` | any |

- Portrait and project screenshots: just add the file with that exact name. Until it exists, the site shows your initials / a neutral frame, so nothing breaks.
- Link preview card (Telegram, LinkedIn, WhatsApp): generated automatically at build time by `src/lib/og.tsx` (name, roles and your `me.jpg`). Edit the texts/colors in that file. Telegram caches old previews: after deploying, send the link to **@WebpageBot** to refresh it.
- Lab screenshots: add the file, then list its path in `src/lib/content.ts` in that lab's `shots: []`, for example
  `shots: ['/images/labs/network/01-topology.png']`. Use real screenshots only. Nothing is shown until you add paths.

## What to edit (and where)

| Change | File |
|---|---|
| Email, GitHub, LinkedIn, Telegram | `src/lib/content.ts` (`SITE`). Empty LinkedIn/Telegram are hidden; fill them with verified links |
| Project links, technology tags | `src/lib/content.ts` (`PROJECTS`) |
| Skill levels (Primary / Practical / Learning) | `src/lib/content.ts` (`SKILLS`) |
| Lab and workflow tags | `src/lib/content.ts` |
| All texts (English) | `src/lib/messages/en.ts` |
| Uzbek / Russian texts | `src/lib/messages/uz.ts`, `ru.ts` (TypeScript errors if a key is missing) |
| Colors | `src/app/globals.css` (`:root` = dark, `[data-theme=light]` = light) |
| Page title, description, social preview | `src/app/layout.tsx` |
| Domain in sitemap/robots | `src/app/sitemap.ts`, `src/app/robots.ts` |

## Content rules built in
- Labs are marked **In progress** until you verify them. Change the status text in the message files only when a lab is really done.
- No invented experience, certificates, percentages or screenshots.

## Structure
```
src/
  app/            layout, page, globals.css, icon, robots, sitemap
  components/     Portfolio (thread + dock), Hero, Answers (all sections), GemCanvas (3D),
                  CursorFollower, SiteHeader, PhotoCard, Shot, Words
  lib/            content.ts (neutral data), messages/ (en, uz, ru), app-context.tsx (language + theme), pointer.ts
public/images/    your photos and screenshots
```
