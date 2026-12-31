# J.P. Luther Co. homepage redesign concept

Independent concept by MossByte Agency. **Not the official J.P. Luther website** (that is https://jpluther.com/).

A single static page: React, TypeScript and the Tailwind CSS CDN, built with Vite. There is no backend, form submission or payment.

## Run it

```
npm install
npm run dev
```

`npm run build` type-checks and writes the static site to `dist/`.

## Publish on GitHub Pages

1. Push this folder to a GitHub repository with `main` as the default branch.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`, or run the "Deploy to GitHub Pages" workflow by hand.

Asset paths are relative, so any repository name works. Don't add a `CNAME` for jpluther.com.

## Where things are

- `src/data.ts`: contact details, sample products, prices, catalogue index
- `src/art.tsx`: original SVG illustrations (no J.P. Luther photography is used)
- `src/components/`: page sections, product dialog, request list
- `index.html`: Tailwind CDN script, theme colors and fonts

## Content sources

`public/jp-luther-logo.png` is the company's own logo from jpluther.com, with the empty margin trimmed and the white background made transparent. Get J.P. Luther's permission before publishing it.

Item numbers, prices and page references were transcribed from the 2026–2027 catalogue PDF as samples. Check them with J.P. Luther before any real use. Both PDFs are linked from the company's own host, so the links need updating if it replaces the files.

Points to confirm with J.P. Luther:

- **Fax number.** The website and the catalogue give different numbers, so this page shows none. Add it back once J.P. Luther confirms it.
- **Founding year.** The website, catalogue cover and order form say 1902. The logo on the catalogue's terms page says 1920. This page uses 1902.
- **Phone.** The website gives 920-361-1555 and the catalogue also gives 800-558-8292. This page shows both.

## Before a production launch

Tailwind's CDN build suits a demo and logs a console warning saying so. For production, switch to the compiled Tailwind build. Remove the `noindex` tag in `index.html` only for an official launch.
