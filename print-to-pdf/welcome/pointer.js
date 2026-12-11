// The hand on the sample page that points up at the browser's toolbar, where the Print To PDF
// icon is. A page cannot see the toolbar, so the place is worked out the way Chrome lays it out:
// at the right end sit the ⋮ menu and the profile picture, left of them the puzzle piece that
// holds the extensions, and left of that the pinned icons, the newest next to the puzzle. The
// extension answers one question for this page — is the icon pinned? — and the hand points at
// the icon or at the puzzle accordingly, and moves over the moment it is pinned.
import { STRINGS } from './pointer-strings.js';

const params = new URLSearchParams(location.search);
const langs = Object.keys(STRINGS);
const pick = (want) => {
  const w = String(want || '').toLowerCase().replace('_', '-');
  const n = (c) => c.toLowerCase().replace('_', '-');
  return langs.find((c) => n(c) === w) ?? langs.find((c) => n(c).split('-')[0] === w.split('-')[0]) ?? 'en';
};
const lang = pick(params.get('lang') || navigator.language);
const s = { ...STRINGS.en, ...STRINGS[lang] };
const rtl = ['ar', 'he', 'fa'].includes(lang);
// The extension's id comes from the welcome page's address. Opened some other way, the page tries
// the ids it knows: the store's, once published, and the owner's two unpacked copies.
const KNOWN_IDS = ['dmkijljmmaobabehgagedpgfhjldemfi', 'bhbdliabcbbonadadpkjmfmkcefefcpa'];
const given = /^[a-p]{32}$/.test(params.get('ext') || '') ? params.get('ext') : null;
let extId = given;
// The address goes back to plain: it is what the sheet shows under the title once printed.
try { if (location.search) history.replaceState(null, '', location.pathname + location.hash); } catch { /* stays */ }

// Distances from the window's outer edge, in px, to the middle of each button (Chrome 2024+).
const PUZZLE = 98;
// The pinned icon's spot and how far left of it the hand walks looking for it: about 3 cm, from
// 1 cm right of where it used to start (owner's check, 11 Dec: the walk of 7.6 cm went too wide
// and stopped short of the icon on the right).
const PINNED = 94;
const SWEEP = 207;

const PUZZLE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7 1.49 0 2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11z"/></svg>';
const ICON = '<span class="ptp-icon"><img src="icon32.png" alt=""></span>';
// Drawn with the blue "!" the extension has just put on its own icon up in the toolbar.
const ICON_MARKED = '<span class="ptp-icon"><img src="icon32.png" alt=""><i>!</i></span>';
// A hand with the finger up. The emoji is drawn by the system, so nothing is fetched from elsewhere.
const HAND = '<span class="ptp-emoji">👆</span>';

const root = document.createElement('div');
root.className = 'ptp-pointer';
root.dir = rtl ? 'rtl' : 'ltr';
root.lang = lang.replace('_', '-');
root.innerHTML = `
  <div class="ptp-ring" aria-hidden="true"></div>
  <div class="ptp-hand">${HAND}</div>
  <div class="ptp-card" role="status">
    <button type="button" class="ptp-close" aria-label="${s.close}">×</button>
    <p class="ptp-main"></p>
    <p class="ptp-alt">${s.rightClick}</p>
  </div>`;
document.body.append(root);
const main = root.querySelector('.ptp-main');
root.querySelector('.ptp-close').addEventListener('click', () => root.remove());

let pinned = null;          // true, false, or null when the extension cannot be asked
function text() {
  const fill = (t) => t.replace('{icon}', pinned ? ICON_MARKED : ICON).replace('{puzzle}', `<span class="ptp-puzzle">${PUZZLE_SVG}</span>`);
  if (pinned === true) return fill(s.clickIcon);
  if (pinned === false) return fill(s.clickPuzzle);
  return fill(s.clickEither);
}

function place() {
  // A side panel or docked tools on the right make the page narrower than the window; the toolbar
  // still spans the whole window, so the page's own right edge is that much short of it.
  const extra = Math.max(0, outerWidth - innerWidth);
  const panel = extra > 40 ? extra : 0;
  // The puzzle sits at a fairly steady distance from the edge; the pinned icons start left of it
  // and run on further left, and a wide "Relaunch to update" button shifts them all. So for the
  // icon the hand walks slowly along that stretch instead of claiming one spot.
  const from = pinned === false ? PUZZLE : PINNED;
  const far = pinned === false ? PUZZLE : SWEEP;
  const at = (d) => Math.max(36, Math.min(innerWidth - 28, rtl ? d : innerWidth + panel - d));
  const x = at(from);
  root.style.setProperty('--x', `${x}px`);
  root.style.setProperty('--sweep', `${at(far) - x}px`);
  root.classList.toggle('ptp-sweep', far !== from);
  root.classList.toggle('ptp-near-left', x < 300);
  main.innerHTML = text();
}

const send = (id) => new Promise((resolve) => {
  try {
    chrome.runtime.sendMessage(id, { ask: 'pinned', mark: true }, (r) => { void chrome.runtime.lastError; resolve(r); });
  } catch { resolve(undefined); }
});

async function ask() {
  if (!globalThis.chrome?.runtime?.sendMessage) return;
  try {
    let answer;
    if (extId) answer = await send(extId);
    else {
      for (const id of KNOWN_IDS) { answer = await send(id); if (answer) { extId = id; break; } }
    }
    const now = typeof answer?.pinned === 'boolean' ? answer.pinned : null;
    if (now !== pinned) { pinned = now; place(); }
  } catch { /* not installed here, or an older version: both places are named */ }
}

place();
addEventListener('resize', place);
ask();
// Pinning happens up in the toolbar, out of this page's sight: ask again now and then, so the
// hand moves from the puzzle to the icon as soon as it appears there.
setInterval(() => { if (!document.hidden) ask(); }, 1500);
