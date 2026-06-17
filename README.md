# Mohamed Hassan — Code & AI Courses for Kids

A bilingual (English / Arabic) marketing website for live online coding, AI, and
robotics courses for kids aged 12–18. Dark, animated "build-lab" aesthetic.

Built with **Next.js 16 (App Router) · React 19 · Tailwind v4 · Framer Motion**.

---

## Run locally

```bash
npm install      # first time only
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

---

## Deploy to Vercel (recommended)

### Option A — GitHub (easiest, auto-deploys on every push)
1. Create a new repo on GitHub and push this `website/` folder to it.
2. Go to https://vercel.com/new → **Import** the repo.
3. Framework preset auto-detects **Next.js**. Leave defaults → **Deploy**.

### Option B — Vercel CLI
```bash
npm i -g vercel
vercel            # first run links/creates the project
vercel --prod     # deploy to production
```
> Tip: in this Claude Code session you can run the interactive login yourself by
> typing `! vercel login` in the prompt.

### Connect your domain (mohamed-hassan.work)
1. Vercel project → **Settings → Domains → Add** `mohamed-hassan.work`.
2. At your domain registrar, add the DNS records Vercel shows
   (usually an `A` record to `76.76.21.21`, or a `CNAME` to `cname.vercel-dns.com`).
3. HTTPS is issued automatically once DNS propagates.

---

## Customize

| What | Where |
|------|-------|
| **WhatsApp number** | `src/lib/content.ts` → `WHATSAPP` (currently `201010543623`) |
| **Pre-filled WhatsApp message** | `src/lib/content.ts` → `WHATSAPP_MSG_EN` / `WHATSAPP_MSG_AR` |
| **Email / GitHub / LinkedIn** | `src/lib/content.ts` → `EMAIL`, `GITHUB`, `LINKEDIN` |
| **Domain (SEO/sitemap)** | `src/lib/site.ts` → `SITE_URL` |
| **All page text (EN + AR)** | `src/lib/content.ts` → `en` and `ar` objects |
| **Default language** | `src/lib/i18n.tsx` → `useState<Lang>("en")` |
| **Colors / theme / fonts** | `src/app/globals.css` (`:root` tokens) + `src/app/layout.tsx` (fonts) |
| **Robot photos / videos** | `public/media/` |

The site defaults to **English**; visitors toggle to Arabic with the globe button
in the nav (the whole layout flips to RTL). The choice is saved in the browser.

---

## Media

The robot photos and clips in `public/media/` were edited from the originals
(brightened / denoised / color-corrected; videos trimmed, muted, web-compressed,
with poster frames) so they look clean on a dark background. To re-process from
new source files, see the scripts in the sibling `../media-tools/` folder
(`enhance-images.mjs`, `process-videos.mjs`).

## Nice-to-haves to add later
- An instructor photo (replace the "MH" monogram in `src/components/Instructor.tsx`).
- A social share image at `public/og.png` (referenced via `openGraph.images`).
- A real launch offer banner (free trial / early-bird) when you're ready.
