/*
 * de-reddit | quick-nuke.js (Standalone Mode — No Data Export Required)
 * ---------------------------------------------------------------------
 * Best for accounts with under ~1,000 comments and ~1,000 posts.
 * If you have MORE than 1,000 items, use index.html with your Reddit Data Export CSVs
 * to bypass Reddit's 1,000-item profile listing cap.
 *
 * HOW TO USE:
 * 1. Log in at https://old.reddit.com in Edge, Chrome, or Firefox.
 * 2. Press F12 -> Console tab (type "allow pasting" if your browser asks).
 * 3. Adjust SETTINGS below (DRY_RUN defaults to true for safety).
 * 4. Paste this entire file into Console and press Enter.
 */
(async () => {
  // ==================== SETTINGS ====================
  const MODE = 'overwrite_only';      // 'overwrite_only' | 'delete_only' | 'overwrite_and_delete'
  const OVERWRITE_STYLE = 'gibberish';// 'gibberish' | 'custom'
  const CUSTOM_TEXT = '[purged]';     // Used only when OVERWRITE_STYLE === 'custom'
  const TARGET_COMMENTS = true;
  const TARGET_POSTS = true;
  const DELAY_MS = 2200;              // Base pause between actions (ms) + random jitter
  const DRY_RUN = true;               // Change to false when ready to actually modify/delete
  // ==================================================

  if (location.hostname !== 'old.reddit.com') {
    console.error('[de-reddit] Open https://old.reddit.com while logged in before running this script.');
    return;
  }

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const jitter = () => DELAY_MS + Math.floor(Math.random() * 800 - 300);
  const gibberish = () =>
    Array.from({ length: 12 }, () => Math.random().toString(36).slice(2, 8)).join(' ');

  // 1. Fetch session info & modhash
  let me = null;
  try {
    const meRes = await fetch('/api/me.json', { credentials: 'include' });
    if (meRes.ok) me = (await meRes.json())?.data || null;
  } catch {}

  const username = me?.name || document.querySelector('.user a')?.textContent?.trim();
  const uh =
    window.r?.config?.modhash ||
    document.querySelector('input[name="uh"]')?.value ||
    me?.modhash;

  if (!username || !uh) {
    console.error('[de-reddit] Not logged in or modhash unavailable. Refresh https://old.reddit.com and try again.');
    return;
  }
  if (me?.is_suspended) {
    console.error('[de-reddit] This account is currently suspended. Reddit blocks edits/deletes until the suspension ends.');
    return;
  }

  // 2. Inject minimal floating HUD (pure DOM API)
  const existingHud = document.getElementById('dereddit-hud');
  if (existingHud) existingHud.remove();

  let paused = false;
  let stopped = false;

  const hud = document.createElement('div');
  hud.id = 'dereddit-hud';
  Object.assign(hud.style, {
    position: 'fixed', bottom: '18px', right: '18px', zIndex: '2147483647',
    width: '320px', padding: '14px 16px', borderRadius: '12px',
    background: '#14161e', color: '#f1f5f9', border: '1px solid #2d3142',
    boxShadow: '0 12px 32px rgba(0,0,0,0.45)',
    fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif', fontSize: '13px', lineHeight: '1.45'
  });

  const hudTitle = document.createElement('div');
  Object.assign(hudTitle.style, { fontWeight: '700', marginBottom: '6px', display: 'flex', justifyContent: 'space-between' });
  const titleSpan = document.createElement('span');
  titleSpan.textContent = 'de-reddit · ' + (DRY_RUN ? 'DRY RUN' : MODE.toUpperCase());
  const pctSpan = document.createElement('span');
  pctSpan.style.color = '#ff5722';
  pctSpan.textContent = '0%';
  hudTitle.append(titleSpan, pctSpan);

  const barWrap = document.createElement('div');
  Object.assign(barWrap.style, { width: '100%', height: '6px', background: '#262938', borderRadius: '99px', overflow: 'hidden', marginBottom: '8px' });
  const barFill = document.createElement('div');
  Object.assign(barFill.style, { width: '0%', height: '100%', background: '#ff4500', transition: 'width 0.2s ease' });
  barWrap.appendChild(barFill);

  const hudStatus = document.createElement('div');
  Object.assign(hudStatus.style, { color: '#cbd5e1', fontSize: '12px', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' });
  hudStatus.textContent = 'Collecting items for u/' + username + '...';

  const hudStats = document.createElement('div');
  Object.assign(hudStats.style, { color: '#94a3b8', fontSize: '11.5px', marginBottom: '10px' });
  hudStats.textContent = 'OK: 0 · Skipped: 0 · Resumed: 0';

  const btnRow = document.createElement('div');
  Object.assign(btnRow.style, { display: 'flex', gap: '8px' });
  const makeBtn = (label, bg) => {
    const b = document.createElement('button');
    b.textContent = label;
    Object.assign(b.style, {
      flex: '1', padding: '6px 10px', border: 'none', borderRadius: '7px',
      background: bg, color: '#fff', fontWeight: '600', fontSize: '12px', cursor: 'pointer'
    });
    return b;
  };
  const pauseBtn = makeBtn('Pause', '#334155');
  const stopBtn = makeBtn('Stop', '#b91c1c');
  pauseBtn.onclick = () => {
    paused = !paused;
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    hudStatus.textContent = paused ? 'Paused — click Resume to continue.' : 'Resuming...';
  };
  stopBtn.onclick = () => {
    stopped = true;
    hudStatus.textContent = 'Stopping cleanly (progress saved)...';
  };
  btnRow.append(pauseBtn, stopBtn);
  hud.append(hudTitle, barWrap, hudStatus, hudStats, btnRow);
  document.body.appendChild(hud);

  // 3. Checkpoint storage (isolated per mode so Pass 1 and Pass 2 never collide)
  const STORE_KEY = 'dereddit_quick_done_' + username + '_' + MODE;
  const doneSet = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]'));
  const saveCheckpoint = () => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify([...doneSet])); } catch {}
  };

  async function apiPost(endpoint, params, attempt = 1) {
    const body = new URLSearchParams({ ...params, uh, api_type: 'json' });
    let res;
    try {
      res = await fetch(endpoint, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body
      });
    } catch (err) {
      if (attempt <= 3) {
        hudStatus.textContent = 'Network hiccup — retrying in 10s...';
        await sleep(10000);
        return apiPost(endpoint, params, attempt + 1);
      }
      return { ok: false, fatal: false, reason: 'network_error' };
    }

    if (res.status === 401 || res.status === 403) {
      return { ok: false, fatal: true, reason: 'HTTP ' + res.status + ' (session expired or suspended)' };
    }
    if (res.status === 429) {
      const retrySec = parseInt(res.headers.get('retry-after') || '60', 10);
      const waitMs = (isNaN(retrySec) ? 60 : Math.max(retrySec, 30)) * 1000 + 5000;
      if (attempt <= 5) {
        hudStatus.textContent = 'Rate limited (429) — waiting ' + Math.round(waitMs / 1000) + 's...';
        await sleep(waitMs);
        return apiPost(endpoint, params, attempt + 1);
      }
      return { ok: false, fatal: false, reason: 'rate_limit_exhausted' };
    }
    if (res.status >= 500 && attempt <= 3) {
      hudStatus.textContent = 'Reddit 5xx error — retrying in 10s...';
      await sleep(10000);
      return apiPost(endpoint, params, attempt + 1);
    }

    const json = await res.json().catch(() => null);
    const errors = json?.json?.errors || [];
    if (errors.length > 0) {
      const flat = errors.map((e) => e.join(':')).join(' | ');
      if (/RATELIMIT/i.test(flat) && attempt <= 5) {
        hudStatus.textContent = 'Reddit RATELIMIT — cooling down 65s...';
        await sleep(65000);
        return apiPost(endpoint, params, attempt + 1);
      }
      return { ok: false, fatal: false, reason: flat };
    }
    return { ok: res.ok, fatal: false, reason: res.ok ? 'ok' : ('HTTP ' + res.status) };
  }

  async function collectListing(type) {
    const list = [];
    let after = null;
    while (true) {
      const url = '/user/' + encodeURIComponent(username) + '/' + type + '.json?limit=100' + (after ? '&after=' + encodeURIComponent(after) : '');
      const res = await fetch(url, { credentials: 'include' });
      if (!res.ok) break;
      const data = await res.json().catch(() => null);
      const children = data?.data?.children || [];
      if (!children.length) break;
      for (const c of children) {
        if (!c?.data?.name) continue;
        list.push({ id: c.data.name, canEdit: type === 'comments' || Boolean(c.data.is_self) });
      }
      after = data?.data?.after;
      hudStatus.textContent = 'Collected ' + list.length + ' ' + type + '...';
      if (!after) break;
      await sleep(600);
    }
    return list;
  }

  const queue = [];
  if (TARGET_COMMENTS) queue.push(...(await collectListing('comments')));
  if (TARGET_POSTS) queue.push(...(await collectListing('submitted')));

  if (!queue.length) {
    hudStatus.textContent = 'No visible comments or posts found on profile.';
    console.log('[de-reddit] Nothing to process.');
    return;
  }

  let okCount = 0, skipCount = 0, resumedCount = 0;
  for (let i = 0; i < queue.length; i++) {
    while (paused && !stopped) await sleep(400);
    if (stopped) break;

    const item = queue[i];
    const pct = Math.round(((i + 1) / queue.length) * 100);
    barFill.style.width = pct + '%';
    pctSpan.textContent = pct + '%';

    if (!DRY_RUN && doneSet.has(item.id)) {
      resumedCount++;
      hudStats.textContent = 'OK: ' + okCount + ' · Skipped: ' + skipCount + ' · Resumed: ' + resumedCount;
      continue;
    }

    if (DRY_RUN) {
      okCount++;
      hudStatus.textContent = '[DRY RUN ' + (i + 1) + '/' + queue.length + '] ' + item.id + (item.canEdit ? ' (editable)' : ' (delete-only)');
      hudStats.textContent = 'OK: ' + okCount + ' · Skipped: ' + skipCount + ' · Resumed: ' + resumedCount;
      if (i % 25 === 0) await sleep(10);
      continue;
    }

    let itemFailed = false;
    if ((MODE === 'overwrite_only' || MODE === 'overwrite_and_delete') && item.canEdit) {
      const text = OVERWRITE_STYLE === 'gibberish' ? gibberish() : CUSTOM_TEXT;
      hudStatus.textContent = '[' + (i + 1) + '/' + queue.length + '] Overwriting ' + item.id + '...';
      const r = await apiPost('/api/editusertext', { thing_id: item.id, text });
      if (r.fatal) {
        hudStatus.textContent = 'STOPPED: ' + r.reason;
        console.error('[de-reddit] Fatal error:', r.reason);
        break;
      }
      if (!r.ok) {
        itemFailed = true;
        console.warn('[de-reddit] Edit skipped for ' + item.id + ':', r.reason);
      }
      await sleep(jitter());
    }

    if (stopped) break;

    if (MODE === 'delete_only' || MODE === 'overwrite_and_delete') {
      hudStatus.textContent = '[' + (i + 1) + '/' + queue.length + '] Deleting ' + item.id + '...';
      const r = await apiPost('/api/del', { id: item.id });
      if (r.fatal) {
        hudStatus.textContent = 'STOPPED: ' + r.reason;
        console.error('[de-reddit] Fatal error:', r.reason);
        break;
      }
      if (!r.ok) {
        itemFailed = true;
        console.warn('[de-reddit] Delete skipped for ' + item.id + ':', r.reason);
      }
      await sleep(jitter());
    }

    if (itemFailed) {
      skipCount++;
    } else {
      okCount++;
      doneSet.add(item.id);
      saveCheckpoint();
    }
    hudStats.textContent = 'OK: ' + okCount + ' · Skipped: ' + skipCount + ' · Resumed: ' + resumedCount;
  }

  hudStatus.textContent = stopped
    ? 'Stopped by user. Paste again anytime to resume.'
    : (DRY_RUN ? 'Dry run complete! Set DRY_RUN = false to execute.' : 'Finished! Refresh profile to verify.');
  console.log('[de-reddit] Summary:', { mode: MODE, dryRun: DRY_RUN, total: queue.length, okCount, skipCount, resumedCount });
})();
