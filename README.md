# badalbabubhattarai.com.np

Personal site of Badal Babu Bhattarai, built with [Astro](https://astro.build) and hosted on GitHub Pages.

**Begin · Build · Beyond**

## Writing

**In the browser (easiest):** go to [pagescms.org](https://pagescms.org), sign in with GitHub, open this repository, and use **Articles** or **Book Notes**. New posts start as drafts; untick **Draft** and save to publish. The site updates about a minute later.

**As files:** add a Markdown file to `src/content/articles/` or `src/content/books/`. Copy one of the existing draft templates to see every field:

- `src/content/articles/how-to-read-a-balance-sheet.md`
- `src/content/books/the-psychology-of-money.md`

Each article has a **level** (`Begin`, `Build` or `Beyond`) and a **topic** (`Accounting & Tax`, `Business & Finance`, `Life & Growth`). Posts with `draft: true` are never shown on the live site.

## Changing site details

Contact details, social links (including TikTok) and topics are in `src/consts.ts`.
Photos live in `public/images/`. Brand colours and styles are in `src/styles/global.css`.

## Running locally

```sh
npm install
npm run dev      # http://localhost:4321, drafts visible
npm run build    # production build into dist/
```

## Deploying

Every push to `main` builds and deploys the site with GitHub Actions (`.github/workflows/deploy.yml`).
One-time setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.
