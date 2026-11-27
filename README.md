# PawSolve

**PawSolve** is a problem‑solver website for dog and cat owners in the US and UK. Visitors type a pet problem and receive a complete, medically‑reviewed solution on a single page. The site is built with **Astro**, **Tailwind CSS**, and **TypeScript**, and uses **Pagefind** for client‑side search.

## Quick start
```
# Clone (if you already have a repo) or navigate to the folder
cd PawSolve

# Install dependencies
npm install

# Run a local dev server
npm run dev
```

## Adding articles
Articles live in `src/content/articles/` as Markdown files with front‑matter:
```yaml
---
title: "My dog keeps scratching"
pet: "dog"
category: "Behavior"
severity: "moderate"
updatedAt: "2026-11-28"
region: "US"
---
```
Write the content using the **Article Template** (see `src/content/collections/articles.ts`). After adding a file, run `npm run dev` to see it instantly.

## Environment variables (AdSense)
| Variable | Description |
|---|---|
| `PUBLIC_ADSENSE_CLIENT` | Your AdSense client ID (e.g., `ca-pub-1234567890`). |
| `PUBLIC_ADSENSE_SLOT_1` | Slot ID for the first ad placement. |
| `PUBLIC_ADSENSE_SLOT_2` | Slot ID for the second placement. |
| `PUBLIC_ADSENSE_SLOT_3` | Slot ID for the sticky sidebar. |
| `PUBLIC_ADSENSE_SLOT_4` | Slot ID for the end‑of‑article placement. |

When any variable is empty, `<AdSlot />` renders a fixed‑height placeholder so layout does not shift.

## Building for production
```
npm run build
npm run preview
```

## Deployment
The project includes a `vercel.json` (Vercel) and `netlify.toml` (Netlify). To deploy with Vercel:
```
vercel login   # one‑time auth
vercel --prod
```
For Netlify:
```
netlify login
netlify deploy --prod --dir=dist
```

## Next steps (see `docs/next-steps.md`)
- Add the remaining 10 articles (6 dog, 6 cat).
- Populate the food list for the "Can my dog/cat eat X?" checker.
- Set the AdSense environment variables.
- Optionally attach a custom domain.
- Submit the sitemap to Google Search Console.
- Apply for Google AdSense.

## License
MIT © PawSolve Team
