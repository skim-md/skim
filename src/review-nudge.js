// Review nudge: a quiet, one-line ask to rate Skim on its store (Chrome Web
// Store or addons.mozilla.org, whichever this browser installs from).
//
// Etiquette, so it never reads as nagging:
//   * Earned, not scheduled. Nothing shows until the reader has rendered a few
//     documents on more than one day: proof they actually use Skim.
//   * Asked at a good moment. Right after something worked (a PDF or HTML
//     export, a finished quiz, a copied code block / LaTeX / "Copy for AI": the
//     page fires 'skim:success'), or else after ~20 s of the tab being visible.
//     Never on arrival.
//   * Never modal, never focus-stealing. A corner card; reading continues.
//   * "Rate" marks done for good (synced across devices). "Later" or the close
//     mark snooze for two weeks AND 15 more renders. A card that folds away
//     unanswered was probably never seen, so it comes back after a couple of
//     days. At most 6 showings per install, ever.
//   * Auto-reload re-renders do not count as uses; one page load = one render.
import { STORE_REVIEW_URL, ISSUES_URL } from './store.js';

export const NUDGE = {
  minRenders: 4,                        // documents rendered before the first ask
  minAgeMs: 1 * 24 * 3600 * 1000,       // ... and at least a day since the first render
  delayMs: 20 * 1000,                   // visible reading time before the card appears
  successDelayMs: 1500,                 // ... or this long after a 'skim:success'
  autoHideMs: 60 * 1000,                // unanswered card folds itself away
  snoozeMs: 14 * 24 * 3600 * 1000,      // "Later" / close: no ask for 14 days ...
  snoozeRenders: 15,                    // ... and 15 more renders, whichever is later
  ignoredMs: 2 * 24 * 3600 * 1000,      // folded away unanswered: back after 2 days ...
  ignoredRenders: 3,                    // ... and 3 more renders
  maxShown: 6,                          // lifetime cap on showings
};

const KEY = 'reviewNudge';      // chrome.storage.local (per device: counters)
const DONE_KEY = 'reviewDone';  // chrome.storage.sync (across devices: never again)

export const EMPTY_STATE = Object.freeze({
  renders: 0, firstRender: 0, shown: 0, lastShown: 0,
  snoozeUntil: 0, snoozeRenders: 0, done: false, v: 2,
});

// 2.5.0 snoozed "Later" and unanswered cards for 45 days and 40 renders.
// Bring those readers onto the current, shorter snooze (counted from when
// they last saw the card). A permanent "done" is left alone.
export function migrate(state) {
  const s = { ...state };
  if (s.v === 2) return s;
  if (s.snoozeUntil && s.lastShown) s.snoozeUntil = Math.min(s.snoozeUntil, s.lastShown + NUDGE.snoozeMs);
  s.snoozeRenders = 0;
  s.v = 2;
  return s;
}

// --- pure logic (unit-tested) -------------------------------------------

export function recordRender(state, now) {
  const s = { ...EMPTY_STATE, ...state };
  return { ...s, renders: s.renders + 1, firstRender: s.firstRender || now };
}

// Should the card be offered on this page load? (Timing is the caller's job.)
export function shouldOffer(state, now) {
  const s = { ...EMPTY_STATE, ...state };
  if (s.done) return false;
  if (s.shown >= NUDGE.maxShown) return false;
  if (s.renders < NUDGE.minRenders) return false;
  if (!s.firstRender || now - s.firstRender < NUDGE.minAgeMs) return false;
  if (s.snoozeUntil && now < s.snoozeUntil) return false;
  if (s.snoozeRenders && s.renders < s.snoozeRenders) return false;
  return true;
}

export function markShown(state, now) {
  const s = { ...EMPTY_STATE, ...state };
  return { ...s, shown: s.shown + 1, lastShown: now };
}

export function markSnoozed(state, now) {
  const s = { ...EMPTY_STATE, ...state };
  return { ...s, snoozeUntil: now + NUDGE.snoozeMs, snoozeRenders: s.renders + NUDGE.snoozeRenders };
}

// The card folded away with no answer: most likely nobody looked at it.
export function markIgnored(state, now) {
  const s = { ...EMPTY_STATE, ...state };
  return { ...s, snoozeUntil: now + NUDGE.ignoredMs, snoozeRenders: s.renders + NUDGE.ignoredRenders };
}

// What each answer does to the stored state.
export function applyAnswer(state, kind, now) {
  if (kind === 'rate') return markDone(state);
  if (kind === 'ignored') return markIgnored(state, now);
  return markSnoozed(state, now);
}

export function markDone(state) {
  return { ...EMPTY_STATE, ...state, done: true };
}

// --- storage -------------------------------------------------------------

const hasLocal = () => typeof chrome !== 'undefined' && chrome.storage?.local;
const hasSync = () => typeof chrome !== 'undefined' && chrome.storage?.sync;

async function loadState() {
  if (!hasLocal()) return { ...EMPTY_STATE };
  const [{ [KEY]: local }, sync] = await Promise.all([
    chrome.storage.local.get(KEY),
    hasSync() ? chrome.storage.sync.get(DONE_KEY).catch(() => ({})) : {},
  ]);
  const s = { ...EMPTY_STATE, ...migrate({ v: 1, ...(local || {}) }) };
  if (sync?.[DONE_KEY]) s.done = true;
  return s;
}

async function saveState(s) {
  if (!hasLocal()) return;
  await chrome.storage.local.set({ [KEY]: s });
  if (s.done && hasSync()) chrome.storage.sync.set({ [DONE_KEY]: true }).catch(() => {});
}

// --- UI ------------------------------------------------------------------

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.assign(node, props);
  for (const c of [].concat(children)) node.append(c instanceof Node ? c : document.createTextNode(c));
  return node;
}

// Build the card. `onAnswer(kind)` is called once with 'rate' | 'later' | 'ignored'.
// The close mark is "not now", not "never": people close cards to get them out
// of the way, and the lifetime cap already bounds how often this can appear.
// "Something wrong?" opens a new GitHub issue and counts as 'later': the reader
// may well want to rate once it is fixed. It sits beside Rate, never instead of
// it, so nobody is steered away from the store.
export function buildReviewCard(renders, onAnswer) {
  const card = el('aside', { className: 'skim-review', role: 'status' });
  card.setAttribute('aria-label', 'Rate Skim');
  let answered = false;
  const answer = (kind) => {
    if (answered) return;
    answered = true;
    card.classList.remove('show');
    setTimeout(() => card.remove(), 400);
    onAnswer(kind);
  };

  const close = el('button', { className: 'skim-review-close', type: 'button', title: 'Not now', textContent: '×' });
  close.setAttribute('aria-label', 'Not now');
  close.addEventListener('click', () => answer('later'));

  const text = el('p', { className: 'skim-review-text' }, [
    el('strong', { textContent: `${renders} documents` }),
    ' read with Skim. It is free and ad-free, so ratings are how others find it. Would you leave one? It takes ten seconds.',
  ]);

  const rate = el('a', {
    className: 'skim-review-rate', href: STORE_REVIEW_URL, target: '_blank', rel: 'noopener noreferrer',
  }, [el('span', { className: 'skim-review-star', textContent: '★' }), 'Rate Skim']);
  rate.addEventListener('click', () => answer('rate'));

  const later = el('button', { className: 'skim-review-later', type: 'button', textContent: 'Later' });
  later.addEventListener('click', () => answer('later'));

  const issue = el('a', {
    className: 'skim-review-issue', href: ISSUES_URL, target: '_blank', rel: 'noopener noreferrer',
    textContent: 'Something wrong?',
  });
  issue.addEventListener('click', () => answer('later'));

  card.append(close, text, el('div', { className: 'skim-review-actions' }, [rate, later, issue]));
  card.skimAnswer = answer;
  return card;
}

// Wait until the tab has accumulated `ms` of *visible* time, then resolve.
// A backgrounded tab pauses the clock, so a document opened and parked never
// pops the card into an empty room.
function afterVisible(ms) {
  return new Promise((resolve) => {
    let remaining = ms;
    let startedAt = 0;
    let timer = null;
    const stop = () => { if (timer) { clearTimeout(timer); timer = null; remaining -= Date.now() - startedAt; } };
    const start = () => {
      if (document.visibilityState !== 'visible' || timer) return;
      startedAt = Date.now();
      timer = setTimeout(() => { document.removeEventListener('visibilitychange', onVis); resolve(); }, Math.max(0, remaining));
    };
    const onVis = () => (document.visibilityState === 'visible' ? start() : stop());
    document.addEventListener('visibilitychange', onVis);
    start();
  });
}

// Resolve after 'skim:success' fires on this page, plus a beat so the card
// never lands on top of the thing that just finished.
function afterSuccess(ms) {
  return new Promise((resolve) => {
    document.addEventListener('skim:success', () => setTimeout(resolve, ms), { once: true });
  });
}

// Entry point, called once per page load after the document has rendered.
// Never throws: a storage hiccup must never affect the reader.
export async function setupReviewNudge() {
  try {
    let state = recordRender(await loadState(), Date.now());
    await saveState(state);
    if (!shouldOffer(state, Date.now())) return;

    await Promise.race([afterVisible(NUDGE.delayMs), afterSuccess(NUDGE.successDelayMs)]);
    // Re-read: another tab may have answered while we waited.
    state = await loadState();
    if (!shouldOffer(state, Date.now())) return;

    state = markShown(state, Date.now());
    await saveState(state);

    const card = buildReviewCard(state.renders, async (kind) => {
      clearTimeout(autoHide);
      const fresh = await loadState();
      await saveState(applyAnswer(fresh, kind, Date.now()));
    });
    document.body.append(card);
    requestAnimationFrame(() => card.classList.add('show'));
    const autoHide = setTimeout(() => card.skimAnswer('ignored'), NUDGE.autoHideMs);
  } catch (e) {
    console.warn('Skim: review nudge skipped', e);
  }
}
