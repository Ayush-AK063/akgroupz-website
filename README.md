# AKgroupz website

The source of **[www.akgroupz.in](https://www.akgroupz.in)**: the home of AKgroupz, a digital product company from India, and of our two Android apps.

- **[Clinko](https://www.akgroupz.in/products/clinko)**: a free rewards app with quick games like spin, scratch, a daily quiz and tic tac toe
- **[Arrow Puzzle](https://www.akgroupz.in/products/arrow-puzzle)**: a logic game with 100 picture boards, and a [level guide with a solution for every board](https://www.akgroupz.in/products/arrow-puzzle/levels)

## Worth reading

**[The blog](https://www.akgroupz.in/blog)** tells how we make things, with measured numbers ([RSS](https://www.akgroupz.in/blog/rss.xml)):

- [Google sign-in fails only in the version from the Play Store](https://www.akgroupz.in/blog/google-sign-in-fails-play-store-version)
- [12 testers for 14 days: how Google Play's closed test really works](https://www.akgroupz.in/blog/google-play-12-testers-14-days)
- [Android app icon cut off: adaptive icons](https://www.akgroupz.in/blog/android-app-icon-cut-off-adaptive-icon)
- [app-ads.txt explained](https://www.akgroupz.in/blog/app-ads-txt-explained)
- [A product page that loads four times faster on phones](https://www.akgroupz.in/blog/faster-product-page-on-phones)
- [A smooth mobile game on ordinary phones](https://www.akgroupz.in/blog/smooth-mobile-game-on-ordinary-phones)

**[The guides](https://www.akgroupz.in/guides)** answer questions about rewards apps and arrow puzzles, the same 26 in eight languages: [English](https://www.akgroupz.in/guides), [हिन्दी](https://www.akgroupz.in/hi/guides), [Español](https://www.akgroupz.in/es/guides), [Português](https://www.akgroupz.in/pt/guides), [Français](https://www.akgroupz.in/fr/guides), [Deutsch](https://www.akgroupz.in/de/guides), [العربية](https://www.akgroupz.in/ar/guides), [Bahasa Indonesia](https://www.akgroupz.in/id/guides).

## How it is made

Next.js (App Router), React and Tailwind CSS, on Vercel. Every page is made ahead of time.

| Where | What |
| --- | --- |
| `src/data/guides/short` | the guides, one text file for each language |
| `src/data/posts` | the blog, one file for each day |
| `src/lib/seo.tsx` | titles, share pictures and structured data |
| `scripts/make-page-images.mjs` | draws the share picture of every guide and post |
| `scripts/indexnow.mjs` | tells search engines about new pages after going live |

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Questions or a project in mind? [info@akgroupz.in](mailto:info@akgroupz.in)
