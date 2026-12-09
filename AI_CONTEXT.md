# Project: de-reddit

**Goal:** 100% client-side Reddit Data Export auditor and full-history overwrite/delete script generator that bypasses Reddit's 1,000-item listing cap with zero API keys. Runs offline from `index.html`, as an installable PWA, on GitHub Pages (`rishabhkrmahato.github.io/de-reddit/`), or via `drrkm.pages.dev/dereddit`.

**Stack & Build:** Zero-build single-file vanilla HTML/CSS/JS (`index.html`), native `DecompressionStream` ZIP unpacker, standalone DevTools console script (`quick-nuke.js`), Service Worker (`sw.js`), Web App Manifest (`manifest.webmanifest`). No GitHub Actions workflows.

## Key Files

- `index.html` — Main app: `file.slice()` ZIP/folder/CSV parser, AMOLED Material 3 Expressive UI, `Easy` 6-screen OOBE wizard (`dereddit_oobe_step`) & `Advanced` 3-tab workbench (`dereddit_ui_mode`, normalizing legacy `'guided'`/`'nerd'`), script generator with polished HUD, interactive exit checklist (`dereddit_checklist_v2`), and SW registration.
- `quick-nuke.js` — Standalone console script for accounts under ~1,000 items (`DRY_RUN = true` default, `localStorage` checkpoints, 1:1 HUD/retry/ETA parity with `buildPayloadScript()`).
- `sw.js` — Service worker (`CACHE_NAME = 'de-reddit-v4.0'`); network-first navigations and stale-while-revalidate local asset caching with top-level `waitUntil`.
- `manifest.webmanifest` — PWA configuration (`#000000` AMOLED dark theme/background) referencing `./icons/*`.
- `icons/` — App SVG favicon and PNG/maskable PWA icons (`192`, `512`).
- `README.md` / `LICENSE` — Plain-English field guide, exit checklist, and MIT license.

## Env / Secrets (Names Only)

None

## Current State & Quirks

- **HEAD / Version:** `v4.0` on `main`.
- **Deploy Trigger:** Static hosting (no CI/build step); pushing to `main` updates static Pages output directly.
- **PWA Cache:** Must bump `CACHE_NAME` in `sw.js` (`de-reddit-v4.0`) whenever `index.html`, `quick-nuke.js`, `manifest.webmanifest`, or `icons/` change.
- **Runtime Scope:** Generated scripts & `quick-nuke.js` run in a desktop browser DevTools Console on `www.reddit.com` (and `old.reddit.com`) using legacy session endpoints (`/api/editusertext`, `/api/del`) with `X-Modhash`, `403`/`429`/non-JSON guards, CSS-proof AMOLED HUD with 1s `sleepCountdown()` cooldowns, dynamic ETA + elapsed timer, and preserved `dereddit_done_*` / `dereddit_quick_done_*` checkpoint keys; Reddit Chat (Matrix) & Modmail redaction is out of scope.
- **SW Registration:** `sw.js` only registers on `https:`, `localhost`, or `127.0.0.1`; `file://` offline usage still works without SW.

## Next Up (Queue)

- None queued — published as a zero-maintenance finished tool.
