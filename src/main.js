// Runs the night in order, and remembers where you were if you leave halfway.
import { $, S, EB, idle } from './core.js'; import { unlock, mute, muted, play } from './audio.js'; import { nightNo } from './memo.js'; import { title, doug, dee, rush, split, ken, otis } from './shift.js'; import { yours, last } from './ending.js';
const m = $('#mute'), label = () => { m.textContent = muted ? 'Sound off' : 'Sound on'; };
m.onclick = () => { unlock(); mute(!muted); label(); }; label();
for (const e of ['pointerdown', 'keydown']) addEventListener(e, unlock);

const ACTS = { title, doug, dee, rush, split, ken, otis, yours, last }, names = Object.keys(ACTS), KEY = 'eb.shift';
// The shift is saved each time a new passenger comes up. The first one isn't worth saving.
const save = at => { try { localStorage.setItem(KEY, JSON.stringify({ at, night: nightNo, spent: Date.now() - S.start, S })); } catch {} };
const forget = () => { try { localStorage.removeItem(KEY); } catch {} };
const saved = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return v?.night === nightNo && names.indexOf(v.at) > 1 && v.S?.night ? v : null; } catch { return null; } };

(async () => {
  await document.fonts.load('16px Dep'); idle();
  // ?at=ken and friends jump straight to a scene, and leave any saved shift alone.
  const jump = names.indexOf(new URLSearchParams(location.search).get('at')); let i = Math.max(1, jump);
  if (jump > 0) { play('lounge'); if (names[i] === 'last') S.end = 'fly'; }
  else { const v = saved(); EB.act = 'title'; if (await title(v?.at)) { Object.assign(S, v.S, { start: Date.now() - v.spent }); i = names.indexOf(v.at); } else forget(); }
  S.start ||= Date.now();
  for (const n of names.slice(i)) { EB.act = n; if (jump < 1 && n !== 'doug') save(n); await ACTS[n](); }
  if (jump < 1) forget();
})();
