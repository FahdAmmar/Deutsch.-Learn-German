# Deployment

The build output is a static single-page app (`dist/`), so any static host works. Because routing is client-side (`createBrowserRouter`), the host must serve `index.html` for unknown paths — otherwise a refresh on `/levels/a1` returns 404.

| Platform | Setup |
| --- | --- |
| **Vercel** | Import the repository. `vercel.json` provides the SPA rewrite, cache headers and security headers. |
| **Netlify** | Import the repository. `netlify.toml` provides the build settings, SPA redirect and headers. |
| **Cloudflare Pages** | Build command `npm run build`, output directory `dist`. A project without a top-level `404.html` is treated as a single-page app, so no extra file is needed. |
| **Any other static host** | Upload `dist/` and add an “all paths → `/index.html`” rewrite. |

Notes:

- Deploy at the **root of a domain**. The PWA manifest uses absolute paths (`start_url: /dashboard`); hosting under a sub-path needs Vite's `base` option and manifest changes.
- Hashed files in `/assets` are cached for a year; `sw.js` and the manifest are always revalidated so users receive updates.
- `vercel.json` sets a strict Content-Security-Policy (no external hosts, no `unsafe-eval`). The inline theme bootstrap script in `index.html` is allowed by its SHA-256 hash; if you edit that script, `src/test/deployConfig.test.ts` fails and prints the new hash to copy into `vercel.json`. Any external service you add later (analytics, remote fonts) must be added to the policy.
- Zod runs with `jitless` (`src/lib/zodConfig.ts`) so the policy never needs `unsafe-eval`.
- `package.json` pins `engines.node` to `22.x`. Vercel maps open-ended ranges such as `>=20` to the newest Node major, so a single major keeps builds on the version the project is tested on.
