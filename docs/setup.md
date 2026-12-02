# Getting started

**Requirements:** Node.js `^20.19.0` or `>=22.12.0` (see `.nvmrc`) and npm.

```bash
npm ci          # install exactly what the lockfile specifies
npm run dev     # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server (port `3000`, override with `DEV_PORT`) |
| `npm run build` | Type-check, then produce the production build in `dist/` |
| `npm run preview` | Serve the production build locally on `4173` |
| `npm run typecheck` | `tsc -b --noEmit` |
| `npm run lint` | Oxlint |
| `npm test` | Unit and component tests (Vitest) |
| `npm run test:e2e` | End-to-end and accessibility tests (Playwright) |
| `npm run check:size` | Fail if a built chunk grew past its budget (run after `npm run build`) |
| `npm run report:content` | Count what each level holds and list the gaps (`--strict` exits 1 on any gap; `--json` for tools) |

Copy `.env.example` to `.env` to override local settings. The app needs **no environment variables** to build or run.

<details>
<summary><b>Troubleshooting: <code>listen EACCES: permission denied</code> on Windows</b></summary>

Windows can reserve ranges of ports (typically for Hyper-V / WSL), and Vite's default `5173` can fall inside one. Vite retries another port only when a port is *in use* (`EADDRINUSE`), not when it is forbidden (`EACCES`), so it fails outright. This project defaults to port `3000` and lets you change it:

```bash
# see which ranges Windows has reserved
netsh interface ipv4 show excludedportrange protocol=tcp

# pick any port outside them
DEV_PORT=4000 npm run dev            # macOS / Linux
$env:DEV_PORT=4000; npm run dev      # PowerShell
```

You can also put `DEV_PORT=4000` in `.env`.
</details>
