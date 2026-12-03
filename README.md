# de-reddit

**Audit your Reddit Data Export, overwrite & delete your entire history past the 1,000-item cap, and walk away cleanly.**  
100% client-side · Zero API keys · Zero subscriptions · Works offline or as a PWA.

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

So I built `de-reddit`—a zero-bloat, zero-tracking local web tool + field guide so anyone in the same spot can see how much time they spent, scrub every single comment and post, and close the chapter cleanly.

---

## Quick Start (3 Steps)

> **Run live (GitHub Pages / PWA):** `https://rishabhkrmahato.github.io/de-reddit/` *(enable GitHub Pages on `main`)*  
> **Or run 100% offline:** Download this repo and double-click `index.html` in Edge, Chrome, or Firefox.

1. **Request your Reddit Data Export**  
   Go to `https://www.reddit.com/settings/data-request` → select **Other** + **Full date range** → download and unzip the archive once Reddit delivers it.  
   *(Have fewer than 1,000 comments and don't want to wait? Use [`quick-nuke.js`](./quick-nuke.js) or the built-in Quick Mode inside `index.html`.)*

2. **Open `index.html` → Audit & Generate**  
   Drop your unzipped export folder (or just `comments.csv` and `posts.csv`) into the **Audit** tab for an offline reality check, then switch to **Nuke Generator** to build your personalized console script.
   * **Recommended:** Run **Pass 1 (`Overwrite Only`)**, wait **6–24 hours** so Reddit's caches settle, then run **Pass 2 (`Delete Only`)**.

3. **Paste into `old.reddit.com` DevTools Console**  
   Log into **`https://old.reddit.com`** in Edge, Chrome, or Firefox → press **`F12`** → **Console** *(type `allow pasting` if prompted)* → paste the generated script and press Enter.  
   A small floating HUD appears in the bottom-right corner with **Pause / Resume**, **Stop**, automatic `429` rate-limit cooldowns, and `localStorage` checkpoints so you can safely resume if you close the tab.

---

## What It Includes

| Component | What it does |
| :--- | :--- |
| **Audit ("Reality Check")** | Parses your export CSVs locally in the browser—shows total votes, upvote ratio, words donated, late-night ("vampire") hours, saved-post count, monthly activity spikes, and flags linked phone/Google logins. |
| **Nuke Generator** | Extracts every comment (`t1_`) and post (`t3_`) ID from `comments.csv` and `posts.csv` to bypass Reddit's 1,000-item profile listing cap. Supports random gibberish, `[purged]`, or your own custom text, with Dry Run mode on by default. |
| **Exit Checklist** | Interactive local checklist saved in `localStorage` for unlinking logins, removing 2FA & cloud recovery codes, bulk-deleting Gmail alerts, and clearing browser/app traces. |
| **`quick-nuke.js`** | Standalone copy-paste console script for smaller accounts (<1,000 items) without waiting for a Data Export ZIP. |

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
- [ ] Download and unzip your Reddit Data Export (`reddit.com/settings/data-request`).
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
