<div align="center">

<img src="./icons/favicon.svg" alt="de-reddit logo" width="68" height="68" />

# de-reddit

**Audit your Reddit Data Export, overwrite & delete your entire history past the 1,000-item cap, and walk away cleanly.**

100% client-side · Zero API keys · Zero subscriptions · Works in browser or offline

<br />

![Client-Side Only](https://img.shields.io/badge/Privacy-100%25%20Local-1f7a45?style=flat-square&labelColor=171A1F)
![Zero API Keys](https://img.shields.io/badge/Reddit%20API%20Keys-None%20Needed-E04A1F?style=flat-square&labelColor=171A1F)
![Browser & Offline Ready](https://img.shields.io/badge/Runs-Browser%20%7C%20Offline-262B33?style=flat-square&labelColor=171A1F)
![License: MIT](https://img.shields.io/badge/License-MIT-323844?style=flat-square&labelColor=171A1F)

<br />

[**Launch Live App**](https://drrkm.pages.dev/dereddit) &nbsp;·&nbsp; [**GitHub Pages Mirror**](https://rishabhkrmahato.github.io/de-reddit/) &nbsp;·&nbsp; [**Quick Script (<1,000 items)**](./quick-nuke.js) &nbsp;·&nbsp; [**Try Sample Export (.zip)**](https://github.com/rishabhkrmahato/de-reddit/releases/latest/download/export_demo_redditor_20261215.zip)

</div>

<br />

<table>
  <tr>
    <td align="center" width="50%">
      <img alt="Exposure Dossier — Act I" src="https://github.com/user-attachments/assets/a70388c4-dfc8-4502-86cd-578113968a5a" /><br />
      <sub><b>Full-Page Exposure Dossier (IPs, Ad Profiling &amp; Chat Warnings)</b></sub>
    </td>
    <td align="center" width="50%">
      <img alt="3 Exit Paths &amp; Syntax-Highlighted Script Preview" src="https://github.com/user-attachments/assets/98afc58c-cfed-4705-ab01-879309e533e6" /><br />
      <sub><b>3 Exit Paths &amp; Syntax-Highlighted Script Preview</b></sub>
    </td>
  </tr>
</table>

<p align="center">
  <em>Want to explore the Exposure Dossier before requesting your Reddit export?</em><br />
  <a href="https://github.com/rishabhkrmahato/de-reddit/releases/latest/download/export_demo_redditor_20261215.zip"><strong>Download the 175 KB synthetic demo export (.zip)</strong></a> and drop it straight into the app.
</p>

<details>
<summary><strong>More screenshots (Welcome, Time-Lost Charts, Subreddit Backup, Checklist &amp; Live HUD)</strong></summary>

<br />

<table>
  <tr>
    <td align="center" width="50%">
      <img alt="Easy Mode Welcome" src="https://github.com/user-attachments/assets/ecb23c9c-8ac1-4635-9aa7-973c5f8862b8" /><br />
      <sub><b>Guided 6-Step Wizard (Dark + Reddit Orange)</b></sub>
    </td>
    <td align="center" width="50%">
      <img alt="Time Lost &amp; Activity Charts" src="https://github.com/user-attachments/assets/78e8ecc1-c99c-421f-ad08-dc9806a3b92e" /><br />
      <sub><b>Time Lost, Pre-Delete Alerts &amp; Top Subreddits</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img alt="Offline Subreddit Categorizer &amp; Backup" src="https://github.com/user-attachments/assets/96a62fdd-8da4-4f59-9187-ef726d3300a5" /><br />
      <sub><b>Offline Subreddit Categorizer &amp; .md / .csv Backup</b></sub>
    </td>
    <td align="center" width="50%">
      <img alt="Weighted Exit Checklist" src="https://github.com/user-attachments/assets/84ded974-ac1f-41de-b9e2-ac96fa62d0a6" /><br />
      <sub><b>Impact-Weighted Exit Checklist &amp; Trace Cleanup</b></sub>
    </td>
  </tr>
</table>

<p align="center">
  <img width="880" alt="Live Reddit Console HUD" src="https://github.com/user-attachments/assets/00657609-2105-4bd0-a92d-c0bd131d33a4" /><br />
  <sub><b>Live Reddit Console HUD (Pause, Stop, Cooldowns &amp; Checkpoints)</b></sub>
</p>

</details>

<br />

---

## Why this exists

If you are reading this, you probably know the feeling: keeping a site open just to fill quiet hours, chasing a daily streak number, saving hundreds of posts you never revisit, and donating tens of thousands of clicks and comments to a platform that barely knows you exist.

After nearly two years, **55,000+ votes**, **2,000+ comments**, and a **600+ day streak**, a context-blind automated ban finally snapped the spell for me.

When I decided to leave, I ran into two frustrating walls:

1. **Deleting a Reddit account does not delete your words** — it only flips your username to `[deleted]` and leaves everything online forever.
2. Most free open-source scrubbers broke after Reddit locked down self-serve Developer API keys, pushing people toward paid monthly subscriptions just to wipe an account once.

So I built `de-reddit` — a zero-bloat, zero-tracking local tool and exit field guide so anyone in the same spot can drop their export `.zip`, see how much time they spent, scrub every single comment and post, and close the chapter cleanly.

<br />

---

## Quick Start (3 Steps)

> **Desktop required for the wipe:** You can inspect your audit stats and exit checklist on mobile, but running the wipe script requires a desktop browser DevTools console (Chrome, Edge, Firefox, Brave, Vivaldi, Safari, etc.).  
> **100% offline option:** Download this repo and double-click `index.html` directly — zero internet needed to audit or generate your script.

<br />

### 1. Request your Reddit Data Export

Go to **`https://www.reddit.com/settings/data-request`**, select **Other** + **Full date range**, and download the `.zip` once Reddit delivers it.

*(Under ~1,000 comments and don't want to wait? Switch to **Advanced Mode → Quick Mode** inside the app, or use [`quick-nuke.js`](./quick-nuke.js).)*

<br />

### 2. Drop the `.zip` straight into `de-reddit`

Open the [live app](https://drrkm.pages.dev/dereddit) (or local `index.html`) and drop Reddit's original `.zip` onto Step 2 — no manual unzipping needed. Folder and CSV drops work as fallback too, all inside a clean **dark** interface with a built-in syntax-highlighted script previewer.

* **Easy Mode (Default OOBE Wizard):** Clean 6-step setup flow (`1. Start` → `2. Export` → `3. Pass 1` → `4. Wait & Chats` → `5. Pass 2` → `6. Exit`) opening into a full-page **Exposure Dossier** (identity, IP/ad/sleep exposure, subreddit breakdown & `.md`/`.csv` backup export), plus 3 **Exit Paths** (**Two-Pass Recommended**, **Do It Now** single-pass, and **Protest Mode** overwrite-and-leave) and strict step gating saved locally across next-day returns.
* **Advanced Mode:** Unlocks the full 3-tab workbench with the same Exposure Dossier, one-click Exit Path presets, delay tuning, custom overwrite text, Quick Mode, live code inspection, `.js` download, and checkpoint controls.

<br />

### 3. Paste into `www.reddit.com` DevTools Console

Log into **`https://www.reddit.com`** *(or `old.reddit.com` if your account has access)* in your desktop browser → press **`F12`** *(Mac: `Cmd+Option+J` Chrome/Edge, `Cmd+Option+K` Firefox, or right-click → Inspect)* → open **Console** *(type `allow pasting` if prompted)* → paste the copied script and press Enter.

* **Running in the background:** For large histories (30–90 min), keep `www.reddit.com` in its **own separate, un-minimized window** and temporarily set PC sleep to **Never** so browser tab sleeping doesn't throttle timers.
* **Pause & resume anytime:** A floating HUD tracks progress, live ETA, and checkpoints every finished item locally in `localStorage`. You can stop, close the tab, and paste again later right where you left off.

<br />

---

## How It Works (Plain English)

* **Think of a polite robot finger** — Imagine opening your profile and clicking *Edit → type random words → Save → Delete* 2,000 times by hand. That is literally all the generated script does, pressing Reddit's own buttons at a slow human pace while you watch.

* **Zero servers, zero passwords** — Your `.zip` is unpacked inside your browser's temporary memory via the native `DecompressionStream` API. Nothing is ever uploaded, and this page never asks for your Reddit password.

* **Why browsers flash a paste warning** — Modern browsers warn everyone before pasting console code (`allow pasting`) to protect people from unreadable scam scripts. Every line generated here is plain, unminified JavaScript you can read yourself — or paste into any AI to audit — before running.

<br />

---

## What Happens to Each Content Type

| Content Type | Pass 1 (Overwrite) | Pass 2 (Delete) | Notes |
| :--- | :---: | :---: | :--- |
| **Comments** | Overwritten | Deleted | Works even on archived (>6 mo) threads. |
| **Text posts (with body)** | Body overwritten | Deleted | Post titles cannot be edited on Reddit. |
| **Image / Video / Gallery / Link / Crossposts** | Skipped automatically | Deleted | Reddit blocks editing media/links; Pass 2 removes them cleanly. |
| **Private / Banned / Quarantined subs** | Safely skipped | Safely skipped | Automatically detected so a single `403` never halts your run. |
| **Saved posts, Votes & Subreddits** | Not needed | Auto-destroyed | Reddit wipes private lists automatically when you delete your account. |
| **Reddit Chats & Legacy DMs** | Out of scope | Survives deletion | See Field Guide below if you need private chats redacted first. |

<br />

---

## Field Guide: Things Reddit Won't Tell You

<details>
<summary><strong>Click to expand key learnings before you pull the plug</strong></summary>

<br />

* **Wait out a temporary ban before deleting.** While temporarily suspended, your account is read-only — you cannot edit or delete comments. If you delete the account during a suspension, every comment stays online permanently and you lose the ability to remove it. Wait until the ban banner disappears, scrub first, *then* delete.

* **Deleting your account does NOT delete comments, posts, or DMs/Chats.**
  * **Survives deletion:** Public comments, public posts, legacy Private Messages, and Reddit Chat messages (they remain readable to others under `[deleted]`).
  * **Auto-destroyed on deletion:** Saved posts/comments lists, subreddit subscriptions, drafts, and private settings — so you do not need to waste requests unsaving hundreds of posts first.

* **What about Reddit Chat DMs?** Reddit's chat layer runs on Matrix with short-lived bearer tokens that change frequently. To keep `de-reddit` zero-maintenance, chat redaction is intentionally excluded — **there is NO bulk delete for Reddit Chats**. Hiding a chat does **not** delete it, and sent messages survive account deletion under `[deleted]`. Open `chat_history.csv` from your export and start manually deleting sent messages one by one inside Reddit Chat right away (even though it takes a long time); Modmail messages cannot be deleted at all.

* **What your Data Export does (and doesn't) include:** The ZIP includes `comments.csv`, `posts.csv`, `saved_posts.csv`, `subscribed_subreddits.csv`, `chat_history.csv`, votes, and IP logs. Note that `saved_posts.csv` stores **links only** (not cached media or other people's deleted text), and anything you already deleted in the past won't appear in the export.

* **Why normal scrubbers stop at ~1,000 items:** Reddit's public profile listings cap out around 1,000 entries. Only a Data Export `.zip` contains every historical comment and post ID.

* **Username availability traps (if you ever start fresh later):** Deleted or banned Reddit usernames are **permanently burned** and never recycled. Checking `https://www.reddit.com/user/<name>` in an incognito tab reveals three distinct states:
  * *"This user has deleted their account."* → **Permanently unavailable.**
  * **18+ Mature Content wall** → **Already taken** by an existing account marked NSFW.
  * *"Sorry, nobody on Reddit goes by that name."* → **Likely free** (confirmed at signup).

* **Privacy tip for custom overwrite text:** Avoid pasting an exact unique paragraph as your overwrite text and also publishing that same sentence under your real name elsewhere — search caches can link the two. When in doubt, stick to random gibberish or `[purged]`.

</details>

<br />

---

## General Exit Checklist

<details>
<summary><strong>Click to expand the full cleanup checklist (also interactive inside the app)</strong></summary>

<br />

### 1. Scrub & Delete Account
- [ ] Download your Reddit Data Export `.zip` (`reddit.com/settings/data-request`).
- [ ] Confirm no temporary suspension is active.
- [ ] Run **Pass 1 (`Overwrite Only`)** on `www.reddit.com`, wait 6–24 hours, then run **Pass 2 (`Delete Only`)**.
- [ ] Check `chat_history.csv` and manually delete sensitive messages in Reddit Chat (hiding a chat does not delete it—delete sent messages one by one; Modmail cannot be deleted).
- [ ] Unlink **Google / Apple Sign-In** and any **linked phone number** in Reddit Settings (set a standalone password if prompted).
- [ ] Turn off **2FA** inside Reddit Safety & Privacy settings (keep your authenticator code open until deletion completes).
- [ ] Permanently delete the account: **Settings → Account → Delete Account**.

### 2. Security, Recovery Keys & Inbox
- [ ] Remove the old Reddit entry from your **Authenticator app**.
- [ ] Delete any saved **Reddit 2FA recovery / backup codes** from Google Drive, local notes, or cloud storage (and empty Trash).
- [ ] Remove saved Reddit credentials from your **password managers** (browser password wallet, Google Password Manager, Bitwarden, etc.).
- [ ] **Bulk-delete Reddit emails in Gmail (Desktop):** Search `from:(reddit.com OR redditmail.com)` → switch sort from **Most relevant** to **Most recent** → tick **Select All** → click **"Select all conversations that match this search"** → Trash → **Empty Trash now**.

### 3. Wipe Browser & Mobile Traces
- [ ] **Desktop browser(s):** Clear site data/cookies and browsing history for both `reddit` and `redd.it`. *(Chromium — Chrome/Edge/Brave/Vivaldi: Site Data & History · Firefox/Zen: `Ctrl/Cmd+Shift+H` → Forget About This Site · Safari: Settings → Privacy → Manage Website Data).*
- [ ] **Mobile browser & Reddit app (if used):** Clear `reddit` & `redd.it` in your phone browser's site data settings; if the Reddit app is installed, clear app storage before uninstalling.

### 4. Optional Clean Restart Rules
- [ ] If you ever create a minimal read/tech account later, wait until any old suspension has ended, clear browser cookies first, avoid commercial VPN IPs during signup (they trigger shadowbans), sign up with **Email + Password** instead of Google Sign-In so you pick your own handle, and immediately turn off all email notifications under **Settings → Emails**.

</details>

<br />

---

## Zero-Maintenance Note

This repository is intentionally built with **zero dependencies, zero backend servers, and zero Developer API keys**, running directly on `www.reddit.com` (and `old.reddit.com`) against Reddit's long-standing legacy session endpoints (`/api/editusertext` and `/api/del`). The core Reddit API wipe engine (`quick-nuke.js` and the generated script builder) remains **locked and frozen** from live-tested `v4.0` (only HUD paint was refreshed in `v5.1`). It is published as a finished, self-contained tool — not an actively maintained SaaS product. If Reddit changes an endpoint down the road or you want to add new features, feel free to **fork it under the [MIT License](./LICENSE)** and make it yours.

<br />

---

<div align="center">

<a href="https://alternativeto.net/software/de-reddit/about/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://alternativeto.net/static/badges/badge-compact-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://alternativeto.net/static/badges/badge-compact-light.svg" />
    <img src="https://alternativeto.net/static/badges/badge-compact-light.svg" alt="Listed on AlternativeTo" height="44" />
  </picture>
</a>
<br /><br />

Built by [**rishabhkrm**](https://drrkm.pages.dev) &nbsp;·&nbsp; [**Inspect Source**](https://github.com/rishabhkrmahato/de-reddit) &nbsp;·&nbsp; [**MIT License**](./LICENSE)

</div>
