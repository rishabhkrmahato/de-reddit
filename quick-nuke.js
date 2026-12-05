/*
 * de-reddit v3.3 | quick-nuke.js (Standalone Mode — No Data Export Required)
 * ------------------------------------------------------------------------
 * Best for accounts with under ~1,000 comments and ~1,000 posts.
 * If you have MORE than 1,000 items, use index.html with your Reddit Data Export .zip
 * to bypass Reddit's 1,000-item profile listing cap.
 *
 * HOW TO USE:
 * 1. Log in at https://www.reddit.com (or old.reddit.com) in your desktop browser.
 * 2. Press F12 -> Console tab (type "allow pasting" if prompted).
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

  // Abort any prior in-progress run & clear existing HUD before preflight checks
  if (window.__deredditRun && typeof window.__deredditRun.abort === 'function') {
    window.__deredditRun.abort();
  }
  const prevHud = document.getElementById('dereddit-hud');
  if (prevHud) prevHud.remove();

  const showEarlyError = (title, detail, linkUrl, linkLabel) => {
    const prev = document.getElementById('dereddit-hud');
    if (prev) prev.remove();
    const box = document.createElement('div');
    box.id = 'dereddit-hud';
    Object.assign(box.style, {
      position: 'fixed', bottom: '18px', right: '18px', zIndex: '2147483647',
      width: '340px', maxWidth: 'calc(100vw - 24px)', padding: '14px 16px', borderRadius: '12px',
      background: '#14161e', color: '#f1f5f9', border: '1px solid #2d3142', borderTop: '3px solid #ef4444',
      boxShadow: '0 12px 32px rgba(0,0,0,0.48)',
      fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif', fontSize: '13px', lineHeight: '1.45'
    });
    const hdr = document.createElement('div');
    Object.assign(hdr.style, { fontWeight: '700', marginBottom: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', color: '#fca5a5' });
    const tEl = document.createElement('span');
    tEl.textContent = 'de-reddit · ' + title;
    const xBtn = document.createElement('button');
    xBtn.textContent = '×';
    xBtn.title = 'Close';
    Object.assign(xBtn.style, { background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '16px', lineHeight: '1', cursor: 'pointer', padding: '0 2px' });
    xBtn.onclick = () => box.remove();
    hdr.append(tEl, xBtn);
    const msg = document.createElement('div');
    Object.assign(msg.style, { color: '#cbd5e1', fontSize: '12px' });
    msg.textContent = detail;
    box.append(hdr, msg);
    if (linkUrl && linkLabel) {
      const a = document.createElement('a');
      a.href = linkUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = linkLabel;
      Object.assign(a.style, { display: 'inline-block', marginTop: '8px', color: '#ff5722', fontWeight: '600', fontSize: '12px', textDecoration: 'underline' });
      box.appendChild(a);
    }
    (document.body || document.documentElement).appendChild(box);
  };

  const ALLOWED_MODES = ['overwrite_only', 'delete_only', 'overwrite_and_delete'];
  if (!ALLOWED_MODES.includes(MODE)) {
    const msg = 'Invalid MODE: ' + MODE + '. Expected one of: ' + ALLOWED_MODES.join(', ');
    console.error('[de-reddit] ' + msg);
    showEarlyError('Invalid MODE', msg);
    return;
  }
  const ALLOWED_HOSTS = ['www.reddit.com', 'old.reddit.com'];
  if (!ALLOWED_HOSTS.includes(location.hostname)) {
    const msg = 'Open https://www.reddit.com while logged in before running this script (current host: ' + location.hostname + ').';
    console.error('[de-reddit] ' + msg);
    showEarlyError('Wrong domain', msg, 'https://www.reddit.com', 'Open www.reddit.com →');
    return;
  }

  let paused = false;
  let stopped = false;
  const sleepResolvers = new Set();

  const runToken = {
    abort() {
      stopped = true;
      paused = false;
      for (const resolve of sleepResolvers) resolve();
      sleepResolvers.clear();
    }
  };
  window.__deredditRun = runToken;

  const sleep = (ms) => {
    if (stopped || ms <= 0) return Promise.resolve();
    return new Promise((resolve) => {
      const done = () => {
        clearTimeout(timer);
        sleepResolvers.delete(done);
        resolve();
      };
      const timer = setTimeout(done, ms);
      sleepResolvers.add(done);
    });
  };

  const jitter = () => Math.max(800, DELAY_MS + Math.floor(Math.random() * 700 - 300));
  const gibberish = () =>
    Array.from({ length: 12 }, () => Math.random().toString(36).slice(2, 8)).join(' ');

  const safeGetJson = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };
  const safeSetJson = (key, val) => {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  };
  const safeRemove = (key) => {
    try { localStorage.removeItem(key); } catch {}
  };

  // 1. Fetch session info & modhash
  async function fetchMe() {
    try {
      const r = await fetch('/api/me.json', { credentials: 'include' });
      if (r.status !== 200) return { ok: false, status: r.status, networkError: false };
      const json = await r.json().catch(() => null);
      if (!json || typeof json !== 'object') return { ok: false, status: r.status, networkError: false };
      return { ok: true, data: json.data || null };
    } catch {
      return { ok: false, status: 0, networkError: true };
    }
  }

  const meRes = await fetchMe();
  const me = meRes.ok ? meRes.data : null;
  const domUserEl = document.querySelector('.user a:not(.login-required)');
  const domUser = domUserEl ? domUserEl.textContent.trim() : '';
  const safeDomUser = domUser && !/log\s*in|sign\s*up/i.test(domUser) ? domUser : '';
  const username = me?.name || safeDomUser;
  const uh =
    me?.modhash ||
    window.r?.config?.modhash ||
    document.querySelector('input[name="uh"]')?.value;

  if (!username || !uh) {
    const msg = 'Not logged in or modhash unavailable. Log in and refresh https://www.reddit.com, then try again.';
    console.error('[de-reddit] ' + msg);
    showEarlyError('Login required', msg);
    return;
  }
  if (me?.is_suspended) {
    let msg = 'Reddit blocks edits and deletes during a suspension. Wait until the suspension expires before running.';
    if (typeof me.suspension_expiration_utc === 'number' && me.suspension_expiration_utc > 0) {
      msg += ' Expires: ' + new Date(me.suspension_expiration_utc * 1000).toLocaleString();
    }
    console.error('[de-reddit] ' + msg);
    showEarlyError('Account suspended', msg);
    return;
  }

  // 2. Checkpoint storage (isolated per account, mode, and overwrite style)
  const STORE_KEY =
    'dereddit_quick_done_' + username + '_' + MODE + (MODE !== 'delete_only' ? '_' + OVERWRITE_STYLE : '');
  const savedList = safeGetJson(STORE_KEY, []);
  const doneSet = new Set(Array.isArray(savedList) ? savedList : []);
  const saveCheckpoint = () => safeSetJson(STORE_KEY, [...doneSet]);

  // 3. Inject floating HUD (pure DOM API)
  const existingHud = document.getElementById('dereddit-hud');
  if (existingHud) existingHud.remove();

  const hud = document.createElement('div');
  hud.id = 'dereddit-hud';
  Object.assign(hud.style, {
    position: 'fixed', bottom: '18px', right: '18px', zIndex: '2147483647',
    width: '340px', maxWidth: 'calc(100vw - 24px)', padding: '14px 16px', borderRadius: '12px',
    background: '#14161e', color: '#f1f5f9', border: '1px solid #2d3142',
    boxShadow: '0 12px 32px rgba(0,0,0,0.48)',
    fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif', fontSize: '13px', lineHeight: '1.45'
  });

  const hudTitle = document.createElement('div');
  Object.assign(hudTitle.style, { fontWeight: '700', marginBottom: '7px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' });
  const titleSpan = document.createElement('span');
  titleSpan.textContent = 'de-reddit · ' + (DRY_RUN ? 'DRY RUN' : MODE.toUpperCase());
  const rightMeta = document.createElement('span');
  Object.assign(rightMeta.style, { display: 'inline-flex', alignItems: 'center', gap: '8px' });
  const pctSpan = document.createElement('span');
  pctSpan.style.color = DRY_RUN ? '#f59e0b' : '#ff5722';
  pctSpan.textContent = '0%';
  const closeBtn = document.createElement('button');
  closeBtn.textContent = '×';
  closeBtn.title = 'Stop & close overlay';
  Object.assign(closeBtn.style, {
    background: 'transparent', border: 'none', color: '#94a3b8',
    fontSize: '16px', lineHeight: '1', cursor: 'pointer', padding: '0 2px'
  });
  closeBtn.onclick = () => {
    runToken.abort();
    hud.remove();
  };
  rightMeta.append(pctSpan, closeBtn);
  hudTitle.append(titleSpan, rightMeta);

  const barWrap = document.createElement('div');
  Object.assign(barWrap.style, { width: '100%', height: '6px', background: '#262938', borderRadius: '99px', overflow: 'hidden', marginBottom: '8px' });
  const barFill = document.createElement('div');
  Object.assign(barFill.style, { width: '0%', height: '100%', background: DRY_RUN ? '#f59e0b' : '#ff4500', transition: 'width 0.2s ease' });
  barWrap.appendChild(barFill);

  const hudStatus = document.createElement('div');
  Object.assign(hudStatus.style, {
    color: '#cbd5e1', fontSize: '12px', marginBottom: '5px',
    display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden'
  });
  const setStatus = (txt) => { hudStatus.textContent = txt; hudStatus.title = txt; };
  setStatus('Collecting profile listings for u/' + username + '...');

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
    setStatus(paused ? 'Paused — click Resume anytime.' : 'Resuming...');
  };
  stopBtn.onclick = () => {
    runToken.abort();
    setStatus('Stopping cleanly (progress saved)...');
  };
  btnRow.append(pauseBtn, stopBtn);
  const finishControls = () => { pauseBtn.disabled = true; stopBtn.disabled = true; btnRow.style.display = 'none'; };

  hud.append(hudTitle, barWrap, hudStatus, hudStats, btnRow);

  if (doneSet.size > 0 && !DRY_RUN) {
    const cpRow = document.createElement('div');
    Object.assign(cpRow.style, { marginTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: '#94a3b8' });
    const cpTxt = document.createElement('span');
    cpTxt.textContent = 'Saved checkpoint: ' + doneSet.size + ' item(s)';
    const cpClr = document.createElement('button');
    cpClr.textContent = 'Clear checkpoints';
    Object.assign(cpClr.style, { background: 'transparent', border: 'none', color: '#f59e0b', fontSize: '11px', cursor: 'pointer', textDecoration: 'underline', padding: '0' });
    cpClr.onclick = () => {
      doneSet.clear();
      safeRemove(STORE_KEY);
      cpRow.remove();
      setStatus('Checkpoints cleared — remaining items will run fresh.');
    };
    cpRow.append(cpTxt, cpClr);
    hud.appendChild(cpRow);
  }

  (document.body || document.documentElement).appendChild(hud);

  // 4. API helper with 403 private/banned sub detection, 429/RATELIMIT handling, and abort awareness
  let consec403 = 0;
  let consecBadJson = 0;

  async function apiPost(endpoint, params, attempt = 1) {
    if (stopped) return { ok: false, fatal: false, aborted: true, reason: 'stopped' };

    const body = new URLSearchParams({ ...params, uh, api_type: 'json' });
    let res;
    try {
      res = await fetch(endpoint, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Modhash': uh },
        body
      });
    } catch {
      if (attempt <= 3 && !stopped) {
        setStatus('Network hiccup — retrying in 10s...');
        await sleep(10000);
        return apiPost(endpoint, params, attempt + 1);
      }
      return { ok: false, fatal: false, transient: true, reason: 'network_error' };
    }

    if (res.status === 401) {
      return { ok: false, fatal: true, reason: 'HTTP 401 (session expired — log in again)' };
    }

    if (res.status === 403) {
      const checkMe = await fetchMe();
      if (checkMe.networkError) {
        return { ok: false, fatal: false, transient: true, reason: 'HTTP 403 + network hiccup during session check' };
      }
      if (checkMe.status === 401 || (checkMe.ok && !checkMe.data?.name)) {
        return { ok: false, fatal: true, reason: 'HTTP 403 (logged out — refresh & log in)' };
      }
      if (checkMe.ok && checkMe.data?.is_suspended) {
        return { ok: false, fatal: true, reason: 'HTTP 403 (account suspended)' };
      }
      if (!checkMe.ok) {
        if (checkMe.status === 403) {
          consec403++;
          if (consec403 >= 15) return { ok: false, fatal: true, reason: '15 consecutive HTTP 403 errors — stopping for safety' };
        }
        return { ok: false, fatal: false, transient: true, reason: 'HTTP 403 (session verify failed: HTTP ' + checkMe.status + ')' };
      }
      consec403++;
      if (consec403 >= 15) {
        return { ok: false, fatal: true, reason: '15 consecutive HTTP 403 errors — stopping for safety' };
      }
      if (endpoint === '/api/editusertext') {
        return { ok: false, fatal: false, permanentEditBlock: true, reason: 'HTTP 403 (sub ban / private / quarantined — edit blocked)' };
      }
      return { ok: false, fatal: false, alreadyGone: true, reason: 'HTTP 403 (private/banned/quarantined sub — skipped)' };
    }
    consec403 = 0;

    if (res.status === 429) {
      const retrySec = parseInt(res.headers.get('retry-after') || '60', 10);
      const waitMs = (isNaN(retrySec) ? 60 : Math.max(retrySec, 30)) * 1000 + 5000;
      if (attempt <= 5 && !stopped) {
        setStatus('Rate limited (429) — cooling down ' + Math.round(waitMs / 1000) + 's...');
        await sleep(waitMs);
        return apiPost(endpoint, params, attempt + 1);
      }
      return { ok: false, fatal: false, transient: true, reason: '429_exhausted' };
    }

    if (res.status >= 500 && attempt <= 3 && !stopped) {
      setStatus('Reddit 5xx (' + res.status + ') — retrying in 10s...');
      await sleep(10000);
      return apiPost(endpoint, params, attempt + 1);
    }

    const json = await res.json().catch(() => null);
    if (json !== null) {
      consecBadJson = 0;
    } else if (res.ok) {
      consecBadJson++;
      if (consecBadJson >= 5) {
        return { ok: false, fatal: true, reason: '5 consecutive non-JSON responses (session redirect or challenge page)' };
      }
      return { ok: false, fatal: false, transient: true, reason: 'Non-JSON HTTP ' + res.status + ' response' };
    }
    const errors = json?.json?.errors || [];
    if (errors.length > 0) {
      const flat = errors.map((e) => e.join(':')).join(' | ');
      if (/USER_REQUIRED|BAD_MODHASH|INVALID_MODHASH/i.test(flat)) {
        return { ok: false, fatal: true, reason: flat };
      }
      if (/RATELIMIT/i.test(flat) && attempt <= 5 && !stopped) {
        const rlSec = Number(json?.json?.ratelimit) || 60;
        const waitMs = Math.min(Math.ceil(rlSec) * 1000 + 5000, 660000);
        setStatus('Reddit RATELIMIT — waiting ' + Math.round(waitMs / 1000) + 's...');
        await sleep(waitMs);
        return apiPost(endpoint, params, attempt + 1);
      }
      if (/DELETED|NO_THING/i.test(flat)) {
        return { ok: false, fatal: false, alreadyGone: true, reason: flat };
      }
      if (/NOT_SELF|CANT_EDIT|THREAD_LOCKED|TOO_OLD|ARCHIVED/i.test(flat)) {
        return { ok: false, fatal: false, permanentEditBlock: true, reason: flat };
      }
      return { ok: false, fatal: false, transient: true, reason: flat };
    }

    if (res.status === 400 || res.status === 404) {
      return { ok: false, fatal: false, permanentEditBlock: true, reason: 'HTTP ' + res.status };
    }
    return { ok: res.ok, fatal: false, transient: !res.ok, reason: res.ok ? 'ok' : ('HTTP ' + res.status) };
  }

  // 5. Resilient profile collector (with retries, stop support & 1,000-item cap warning)
  let listingFailed = false;
  async function collectListing(type) {
    const list = [];
    let after = null;
    let truncated = false;

    while (!stopped) {
      const url =
        '/user/' + encodeURIComponent(username) + '/' + type + '.json?limit=100' +
        (after ? '&after=' + encodeURIComponent(after) : '');
      let res = null;
      for (let attempt = 1; attempt <= 4 && !stopped; attempt++) {
        try {
          res = await fetch(url, { credentials: 'include' });
        } catch {
          res = null;
        }
        if (res && res.ok) break;
        if (res && (res.status === 401 || res.status === 403)) {
          console.error('[de-reddit] Cannot read ' + type + ' listing: HTTP ' + res.status);
          truncated = true;
          break;
        }
        const waitMs = res && res.status === 429
          ? (Math.max(parseInt(res.headers.get('retry-after') || '45', 10) || 45, 25) * 1000)
          : 8000;
        setStatus('Listing fetch hiccup (' + (res ? res.status : 'net') + ') — retrying in ' + Math.round(waitMs / 1000) + 's...');
        await sleep(waitMs);
      }

      if (stopped || !res || !res.ok) {
        if (!stopped) truncated = true;
        break;
      }

      const data = await res.json().catch(() => null);
      if (!data || !data.data) {
        truncated = true;
        break;
      }
      const children = data.data.children || [];
      if (!children.length) break;

      for (const c of children) {
        if (!c?.data?.name) continue;
        const canEdit =
          type === 'comments' ||
          (Boolean(c.data.is_self) && Boolean(c.data.selftext && c.data.selftext.trim().length > 0));
        list.push({ id: c.data.name, canEdit });
      }
      after = data.data.after;
      setStatus('Collected ' + list.length + ' ' + type + '...');
      if (!after) break;
      await sleep(900);
    }

    if (truncated) {
      listingFailed = true;
      console.warn('[de-reddit] Listing pagination for ' + type + ' ended early due to a network/HTTP error.');
    }
    if (list.length >= 950) {
      console.warn('[de-reddit] Hit the ~1,000-item Reddit listing cap on ' + type + '. Use Data Export Mode in index.html to reach older items.');
    }
    return list;
  }

  let queue = [];
  if (TARGET_COMMENTS) queue.push(...(await collectListing('comments')));
  if (TARGET_POSTS && !stopped) queue.push(...(await collectListing('submitted')));

  let ignoredMedia = 0;
  if (MODE === 'overwrite_only') {
    const before = queue.length;
    queue = queue.filter((it) => it.canEdit);
    ignoredMedia = before - queue.length;
  }

  if (stopped) {
    finishControls();
    setStatus('Stopped before processing.');
    return;
  }
  if (!queue.length) {
    finishControls();
    setStatus(listingFailed
      ? 'Failed to fetch profile listings — check Console for details.'
      : (ignoredMedia > 0
        ? 'No editable items found (' + ignoredMedia + ' media/link posts left for Pass 2 Delete).'
        : 'No visible comments or posts found on profile.'));
    console.log('[de-reddit] Nothing to process.', { ignoredMedia, listingFailed });
    return;
  }

  let okCount = 0, skipCount = 0, resumedCount = 0, fatalReason = null;
  const actionsPerItem = MODE === 'overwrite_and_delete' ? 2 : 1;

  const updateHudMeta = (idx) => {
    const remaining = Math.max(0, queue.length - (idx + 1));
    const etaMin = DRY_RUN ? 0 : Math.ceil((remaining * actionsPerItem * (DELAY_MS + 400)) / 60000);
    const etaStr = DRY_RUN ? '' : (' · ~' + etaMin + 'm left');
    hudStats.textContent = 'OK: ' + okCount + ' · Skipped: ' + skipCount + ' · Resumed: ' + resumedCount + etaStr;
  };

  for (let i = 0; i < queue.length; i++) {
    while (paused && !stopped) await sleep(350);
    if (stopped) break;

    const item = queue[i];
    const pct = Math.round(((i + 1) / queue.length) * 100);
    barFill.style.width = pct + '%';
    pctSpan.textContent = pct + '%';

    if (!DRY_RUN && doneSet.has(item.id)) {
      resumedCount++;
      updateHudMeta(i);
      continue;
    }

    if (DRY_RUN) {
      okCount++;
      setStatus('[DRY RUN ' + (i + 1) + '/' + queue.length + '] ' + item.id + (item.canEdit ? ' (editable)' : ' (delete-only)'));
      updateHudMeta(i);
      if (i % 40 === 0) await sleep(5);
      continue;
    }

    let skipDelete = false;
    let markDone = true;
    let countedSkip = false;

    if ((MODE === 'overwrite_only' || MODE === 'overwrite_and_delete') && item.canEdit) {
      const text = OVERWRITE_STYLE === 'gibberish' ? gibberish() : CUSTOM_TEXT;
      setStatus('[' + (i + 1) + '/' + queue.length + '] Overwriting ' + item.id + '...');
      const r = await apiPost('/api/editusertext', { thing_id: item.id, text });
      if (r.aborted) break;
      if (r.fatal) {
        fatalReason = r.reason;
        console.error('[de-reddit] Fatal error:', r.reason);
        break;
      }
      if (!r.ok) {
        console.warn('[de-reddit] Edit skipped for ' + item.id + ':', r.reason);
        if (r.alreadyGone) {
          skipDelete = true;
          countedSkip = true;
        } else if (r.permanentEditBlock) {
          if (MODE === 'overwrite_only') countedSkip = true;
        } else {
          // Transient error: NEVER delete un-overwritten text & do NOT checkpoint
          skipDelete = true;
          markDone = false;
          countedSkip = true;
        }
      }
      await sleep(jitter());
    }

    if (stopped) break;

    if ((MODE === 'delete_only' || MODE === 'overwrite_and_delete') && !skipDelete) {
      setStatus('[' + (i + 1) + '/' + queue.length + '] Deleting ' + item.id + '...');
      const r = await apiPost('/api/del', { id: item.id });
      if (r.aborted) break;
      if (r.fatal) {
        fatalReason = r.reason;
        console.error('[de-reddit] Fatal error:', r.reason);
        break;
      }
      if (!r.ok) {
        console.warn('[de-reddit] Delete skipped for ' + item.id + ':', r.reason);
        countedSkip = true;
        if (!r.alreadyGone) markDone = false;
      }
      await sleep(jitter());
    }

    if (stopped) break;

    if (countedSkip) skipCount++;
    else okCount++;

    if (markDone) {
      doneSet.add(item.id);
      saveCheckpoint();
    }
    updateHudMeta(i);
  }

  finishControls();
  if (fatalReason) {
    barFill.style.background = '#ef4444';
    pctSpan.style.color = '#ef4444';
    setStatus('STOPPED: ' + fatalReason);
  } else {
    setStatus(stopped
      ? 'Stopped cleanly — progress saved. Paste again anytime to resume.'
      : (DRY_RUN ? 'Dry run complete! Set DRY_RUN = false to execute live.' : 'Finished! Refresh your profile to verify.'));
  }
  console.log('[de-reddit] Summary:', { mode: MODE, dryRun: DRY_RUN, total: queue.length, ignoredMedia, okCount, skipCount, resumedCount, fatalReason });
})();
