# Golf Instruction Hub

A fast, SEO & AEO-optimized static website built with **Astro** and **Tailwind CSS** that curates the Top 25 YouTube golf instruction videos across five categories (**Driver**, **Irons**, **Wedges**, **Putting**, and **Training Aids**) ranked by a transparent Blended Score, alongside an original 4-minute Master Lesson.

## Key Features

- **125 Verified YouTube Lessons** (`src/data/curated-videos.json`): Ranked 1–25 per category by Blended Score (`50% log-scaled views + 25% log-scaled likes + 25% like-to-view ratio`).
- **Click-to-Load Lite YouTube Embeds**: Renders fast thumbnails with `youtube-nocookie.com` iframes loaded only on click.
- **Interactive Category Controls**: Sort by Blended Score, Most Views, Most Likes, Highest Engagement Ratio, or Newest; search by title/coach/topic/training aid; toggle Top 5 vs. All 25.
- **Master Lesson Hero**: Automatically displays `public/master-lesson.mp4` when present, and falls back to an editorial preview with the 6 core takeaways and full timestamped script.
- **SEO, AEO & Display Ads Ready**: Full JSON-LD (`WebSite`, `ItemList`, `VideoObject`, `FAQPage`, `BreadcrumbList`), XML sitemap (`@astrojs/sitemap`), `robots.txt`, `ads.txt`, and a clean `AdSlot` component wired to `PUBLIC_ADSENSE_CLIENT`.

## Deploying on Vercel

1. Import `wgarbpivot/golf-instruction-hub` in [Vercel](https://vercel.com/new) (Astro is detected automatically).
2. *(Optional)* Set `PUBLIC_SITE_URL` in Vercel Environment Variables once you attach a custom domain.
3. *(Optional)* Once approved for Google AdSense, set `PUBLIC_ADSENSE_CLIENT` (e.g. `ca-pub-...`) in Vercel Environment Variables and update `public/ads.txt`.

## Weekly Autonomous Updates

To refresh rankings, replace `src/data/curated-videos.json` and push to `main`—Vercel automatically rebuilds and publishes the updated static site.

## Local Development

```bash
npm install
npm run dev
npm run build
```
