# de-reddit

**Audit your Reddit Data Export, overwrite & delete your entire history past the 1,000-item cap, and walk away cleanly.**  
100% client-side · Zero API keys · Zero subscriptions · Works live, offline, or as a PWA.

![Client-Side Only](https://img.shields.io/badge/Privacy-100%25%20Local-16a34a?style=flat-square)
![Zero API Keys](https://img.shields.io/badge/Reddit%20API%20Keys-None%20Needed-ff4500?style=flat-square)
![PWA & Offline Ready](https://img.shields.io/badge/Runs-Pages%20%7C%20PWA%20%7C%20Offline-2563eb?style=flat-square)
![License: MIT](https://img.shields.io/badge/License-MIT-64748b?style=flat-square)

---

## Why this exists

If you are reading this, you probably know the feeling: keeping a site open just to fill quiet hours, chasing a daily streak number, saving hundreds of posts you never revisit, and donating tens of thousands of clicks and comments to a platform that barely knows you exist.

After nearly two years, **55,000+ votes**, **2,000+ comments**, and a **600+ day streak**, a context-blind automated ban finally snapped the spell for me. When I decided to leave, I realized two frustrating things:

1. **Deleting a Reddit account does not delete your words**—it just replaces your username with `[deleted]` and leaves everything online forever.
2. Most free open-source scrubbers broke after Reddit locked down self-serve Developer API keys, pushing people toward paid monthly subscriptions just to wipe an account once.

So I built `de-reddit`—a zero-bloat, zero-tracking local web tool + field guide so anyone in the same spot can drop their export `.zip`, see how much time they spent, scrub every single comment and post, and close the chapter cleanly.

---

## Quick Start (3 Steps)

> **Run live (PWA ready):** [`https://drrkm.pages.dev/io/de-reddit`](https://drrkm.pages.dev/io/de-reddit) *(also at [`rishabhkrmahato.github.io/de-reddit`](https://rishabhkrmahato.github.io/de-reddit/))*  
> **Or run 100% offline:** Download this repo and double-click `index.html` in Edge, Chrome, or Firefox.  
> **Desktop recommended:** You can check your stats and checklist on mobile, but the actual wipe script requires a desktop browser console (Edge, Chrome, or Firefox on PC/Mac/Linux).

1. **Request your Reddit Data Export**  
   Go to `https://www.reddit.com/settings/data-request` → select **Other** + **Full date range** → download the `.zip` archive once Reddit delivers it.  
   *(Have fewer than 1,000 comments and don't want to wait? Switch to **Nerd Mode → Quick Mode** inside the app, or use [`quick-nuke.js`](./quick-nuke.js).)*

2. **Drop the `.zip` straight into `de-reddit`**  
   No manual unzipping needed—drop Reddit's original `.zip` directly onto Step 1 (folder and individual CSV drops also work as fallback).
   * **Guided Mode (Default):** Clean Next → Next → Next flow using the safest recommended defaults (Two-Pass: **Pass 1 Overwrite with random gibberish**, wait 6–24h, **Pass 2 Delete**).
   * **Nerd Mode:** Unlocks full charts, delay tuning, custom overwrite text, Single-Pass / Quick Mode, live code inspection, `.js` download, and checkpoint controls.

3. **Paste into `old.reddit.com` DevTools Console**  
   Log into **`https://old.reddit.com`** in Edge, Chrome, or Firefox → press **`F12`** → **Console** *(type `allow pasting` if prompted)* → paste the copied script and press Enter.  
   A small floating HUD appears in the bottom-right corner with **Pause / Resume**, **Stop**, automatic `429` rate-limit cooldowns, and `localStorage` checkpoints so you can safely close the tab and resume later.

---

## How It Works (Plain English)

* **The Robot Finger Analogy:** Imagine opening your profile and clicking *Edit → type random words → Save → Delete* 2,000 times by hand. That is literally all the generated script does—it acts like a polite auto-clicker pressing Reddit's own Edit and Delete buttons for you at a slow human pace while you watch.
* **Zero Servers, Zero Passwords:** Your `.zip` is unpacked inside your browser's temporary memory using the browser's built-in `DecompressionStream` API. Nothing is ever uploaded, and this page never asks for your Reddit password.
* **Why Browsers Show a Paste Warning:** Modern browsers warn everyone before pasting code into DevTools (`allow pasting`) to protect people from unreadable scam scripts. Every line generated here is plain, unminified JavaScript you can inspect yourself—or paste into any AI to audit—before running.

---

## Field Guide: Things Reddit Won't Tell You

<details>
<summary><strong>Click to expand key learnings before you pull the plug</strong></summary>

* **Wait out a temporary ban before deleting.** While temporarily suspended, your account is read-only—you cannot edit or delete comments. If you delete the account during a suspension, every comment stays online permanently and you lose the ability to remove it. Wait until the ban banner disappears, scrub first, *then* delete.
* **Deleting your account does NOT delete comments, posts, or DMs/Chats.**
  * **Survives deletion:** Public comments, public posts, legacy Private Messages, and Reddit Chat messages (they stay readable to others under `[deleted]`).
  * **Auto-destroyed on deletion:** Saved posts/comments lists, subreddit subscriptions, drafts, and private settings—so you do not need to waste requests unsaving hundreds of posts first.
* **What about Reddit Chat DMs?** Reddit's chat layer runs on Matrix with short-lived bearer tokens that break easily. To keep `de-reddit` zero-maintenance, chat redaction is intentionally excluded—if you have private chats you want removed before deleting your account, check out [`Alig1493/redact-reddit`](https://github.com/Alig1493/redact-reddit).
* **What your Data Export does (and doesn't) include:** The ZIP includes your full `comments.csv`, `posts.csv`, `saved_posts.csv`, `subscribed_subreddits.csv`, `chat_history.csv`, votes, and IP logs. Note that `saved_posts.csv` stores **links only**—not cached media or other people's post text—and anything you already deleted in the past won't appear in the export.
* **Why normal scrubbers stop at ~1,000 items:** Reddit's public profile listings cap out around 1,000 entries. Only a Data Export ZIP contains every historical comment and post ID.
* **Username availability traps (if you ever start fresh later):** Deleted or banned Reddit usernames are **permanently burned** and never recycled. Checking `https://www.reddit.com/user/<name>` in an incognito tab reveals three distinct states:
  * *"This user has deleted their account."* → **Permanently unavailable.**
  * **18+ Mature Content wall** → **Already taken** by an existing account marked NSFW.
  * *"Sorry, nobody on Reddit goes by that name."* → **Likely free** (confirmed at signup).
* **Privacy tip for custom overwrite text:** Do not paste an exact unique paragraph as your overwrite text and then publish that same sentence under your real name elsewhere—search caches can link the two. When in doubt, use random gibberish or a generic string like `[purged]`.

</details>

---

## General Exit Checklist

<details>
<summary><strong>Click to expand the full cleanup checklist (also interactive inside the app)</strong></summary>

### 1. Scrub & Delete Account
- [ ] Download your Reddit Data Export `.zip` (`reddit.com/settings/data-request`).
- [ ] Confirm no temporary suspension is active.
- [ ] Run **Pass 1 (`Overwrite Only`)** on `old.reddit.com`, wait 6–24 hours, then run **Pass 2 (`Delete Only`)**.
- [ ] Check `chat_history.csv` and redact any sensitive DMs before deleting.
- [ ] Unlink **Google / Apple Sign-In** and any **linked phone number** in Reddit Settings (set a standalone password if prompted).
- [ ] Turn off **2FA** inside Reddit Safety & Privacy settings (keep your authenticator code handy until deletion completes).
- [ ] Permanently delete the account: **Settings → Account → Delete Account**.

### 2. Security, Recovery Keys & Inbox
- [ ] Remove the old Reddit entry from your **Authenticator app**.
- [ ] Delete any saved **Reddit 2FA recovery / backup codes** from Google Drive, local notes, or cloud storage (and empty Trash).
- [ ] Remove saved Reddit credentials from your **password managers** (Edge Wallet, Google Password Manager, Firefox `about:logins`, Bitwarden, etc.).
- [ ] **Bulk-delete Reddit emails in Gmail (Desktop):** Search `from:(reddit.com OR redditmail.com)` → switch sort from **Most relevant** to **Most recent** → tick **Select All** → click **"Select all conversations that match this search"** → Trash → **Empty Trash now**.

### 3. Wipe Browser & Mobile Traces
*(Search for both `reddit` and `redd.it`.)*
- [ ] **Microsoft Edge (PC):** Clear site data at `edge://settings/siteData`; search `reddit` in `edge://history` → Page Down to load all → `Ctrl+A` → Delete.
- [ ] **Google Chrome (PC):** Clear site data at `chrome://settings/content/all`; search and delete `reddit` in `chrome://history`.
- [ ] **Mozilla Firefox (PC):** Press `Ctrl+Shift+H` → search `reddit.com` → right-click → **Forget About This Site** (repeat for `redd.it`).
- [ ] **Chrome (Android):** `⋮ → Settings → Site settings → All sites / Data stored` → clear `reddit` and `redd.it`; confirm history cleared.
- [ ] **Reddit Mobile App (if installed):** App Info → Storage → **Clear storage**, then uninstall.

### 4. Optional Clean Restart Rules
- [ ] If you ever create a minimal read/tech account later, wait until any old suspension has ended, clear browser cookies first, avoid commercial VPN IPs during signup (they trigger shadowbans), sign up with **Email + Password** instead of Google Sign-In so you pick your own handle, and immediately turn off all email notifications under **Settings → Emails**.

</details>

---

## Zero-Maintenance Note

This repository is intentionally built with **zero dependencies, zero backend servers, and zero Developer API keys**, talking directly to Reddit's long-standing legacy session endpoints (`/api/editusertext` and `/api/del`). It is published as a finished, self-contained tool—not an actively maintained SaaS product. If Reddit changes an endpoint down the road or you want to add new features, feel free to **fork it under the MIT License** and make it yours.

---

Built by [rishabhkrm](https://drrkm.pages.dev) · [Inspect Source](https://github.com/rishabhkrmahato/de-reddit)
