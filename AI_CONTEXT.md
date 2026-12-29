# Project: de-reddit

**Goal:** 100% client-side Reddit Data Export auditor and full-history overwrite/delete script generator that bypasses Reddit's 1,000-item listing cap with zero API keys. Runs offline from `index.html`, on GitHub Pages (`rishabhkrmahato.github.io/de-reddit/`), or via `drrkm.pages.dev/dereddit`.

**Stack & Build:** Zero-build single-file vanilla HTML/CSS/JS (`index.html`), native `DecompressionStream` ZIP unpacker, standalone DevTools console script (`quick-nuke.js`), Service Worker (`sw.js`), Web App Manifest (`manifest.webmanifest`). No GitHub Actions workflows.

## Key Files

- `index.html` — Main app: `file.slice()` ZIP/folder/CSV parser, single Dark + Reddit Orange UI (`color-scheme: dark`, light mode, theme switch, View Transitions & `Install App` header button removed) with clean top-horizon ambient depth, non-sticky rounded `.oobe-stepper`, slim `6px` scrollbars, DOM-safe syntax-highlighted script viewer (`#codeWrap` / `#scriptPre` / `#scriptCode`), unified `#auditWidget` Exposure Dossier (identity, IP/ad/sleep exposure, subreddit categorizer & `.md`/`.csv` backup), `Easy` 6-screen gated OOBE wizard (`dereddit_oobe_step`, `dereddit_oobe_unlocked`, `dereddit_exit_path`) & `Advanced` 3-tab workbench (`dereddit_ui_mode`, normalizing legacy `'guided'`/`'nerd'`), decoupled presets, weighted checklist (`dereddit_checklist_v2`), header `Reset`, and silent SW registration.
- `quick-nuke.js` — Standalone console script for accounts under ~1,000 items (`DRY_RUN = true` default, `localStorage` checkpoints, 1:1 Dark HUD paint/retry/ETA parity with `buildPayloadScript()`).
- `sw.js` — Service worker (`CACHE_NAME = 'de-reddit-v5.5'`, scoped `de-reddit-*` cache cleanup & lookups); network-first navigations and stale-while-revalidate local asset caching with top-level `waitUntil`.
- `manifest.webmanifest` — PWA configuration (`"id": "/de-reddit/"`, `#090A0C` Dark theme/background) referencing `./icons/*`.
- `icons/` — App SVG favicon and PNG/maskable PWA icons (`192`, `512`).
- `README.md` / `LICENSE` / `.gitignore` — Plain-English field guide, exit checklist, `v5.1` Release-hosted screenshots + sample demo `.zip`, MIT license, and local `DEMO_de-reddit-alternativeto/` ignore.

## Env / Secrets (Names Only)

None

## Core Engine Lock — Do Not Modify

Permanently frozen from `v4.0` (battle-tested on a live purge; no live Reddit test account remains). All future edits must remain strictly additive UI/audit/UX wrappers (in `v5.1`, only the `v4.0` header comment and inline HUD hex paint values were updated to Dark parity; in the SPDX pass, only 2 comment-only SPDX header lines were prepended to `index.html` and `quick-nuke.js` — zero runtime/API/logic changes):
- `quick-nuke.js` (entire file)
- `index.html`: `buildPayloadScript(cfg)`, `extractIds()`, `cleanId()`, `extractRelevantCsvsFromZip()`, `parseCSV()`

## Current State & Quirks

- **HEAD / Version:** `v5.1` on `main` (Dark + Reddit Orange only; light mode, theme switch, and `Install App` header button removed; silent `sw.js` `de-reddit-v5.5` kept for cache updates).
- **Deploy Trigger:** Static hosting (no CI/build step); pushing to `main` updates static Pages output directly.
- **PWA Cache:** Must bump `CACHE_NAME` in `sw.js` (`de-reddit-v5.5`) whenever `index.html`, `quick-nuke.js`, `manifest.webmanifest`, or `icons/` change.
- **Runtime Scope:** Generated scripts & `quick-nuke.js` run in a desktop browser DevTools Console on `www.reddit.com` (and `old.reddit.com`) using legacy session endpoints (`/api/editusertext`, `/api/del`) with `X-Modhash`, `403`/`429`/non-JSON guards, CSS-proof Dark HUD with 1s `sleepCountdown()` cooldowns, dynamic ETA + elapsed timer, and preserved `dereddit_done_*` / `dereddit_quick_done_*` checkpoint keys; Reddit Chat (Matrix) & Modmail redaction is out of scope (manual deletion warnings prominently surfaced).
- **SW Registration:** `sw.js` only registers on `https:`, `localhost`, or `127.0.0.1`; `file://` offline usage still works without SW.

## Next Up (Queue)

- None queued — published as a zero-maintenance finished tool.

## Licensing & Headers

- **License:** MIT (`LICENSE` at root, `Copyright (c) 2026 Rishabh Kumar Mahato`). No vendored/font carve-outs.
- **Headers:** Every new first-party source file (`.js`, `.html`) must carry the 7-bit ASCII 2-line `SPDX-License-Identifier: MIT` + `Copyright (c) 2026 Rishabh Kumar Mahato (rishabhkrm) | https://github.com/rishabhkrmahato/de-reddit` header (lines 2–3 after `<!DOCTYPE html>` for HTML).
