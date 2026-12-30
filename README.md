# Shared CSS across dynamic imports in Turbopack development

This Next.js App Router example uses three sibling dynamic imports.
Each module imports the same global stylesheet, then its own stylesheet.
Only `app/shared.css` defines `.shared3574`.

## Reproduce

1. Run `npm install` and `npm run dev`. Tested with Node.js 22.23.1.
2. Open the local URL printed by Next.js. Click **Load three modules**.
3. Check `sharedCopies` and the stylesheet paths shown on the page.
4. Stop the server, run `npm run dev:graph`, then repeat in a fresh tab.
   The second command sets `experimental.cssChunking` to `"graph"`.

## Observed on Next.js 16.6.0-canary.40

Both runs load three distinct CSS files containing `.shared3574`.
Each also contains a different module-specific rule. The page reads
the browser's CSSOM, so the count excludes files that exist only on disk.
Sharing the common stylesheet once would give a count of one.

Related report [utooland/utoo#3574](https://github.com/utooland/utoo/issues/3574).
