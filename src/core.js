// The stage: airport, speech, buttons, and the big flappy board.
import { mk, el, poly, line, box, all, pen } from './pen.js'; import { cast, janet, PW, PH, DW, DH, CAST } from './people.js'; import { thing, size } from './things.js'; import { sfx } from './audio.js';
export const EB = window.EB = { speed: 1, act: '', S: {} }, S = EB.S;
export const $ = (s, r = document) => r.querySelector(s), sleep = ms => new Promise(r => setTimeout(r, ms / EB.speed)), phone = () => innerWidth < 700;
export const h = (t, c, html) => { const e = document.createElement(t); if (c) e.className = c; if (html != null) typeof html === 'string' ? e.innerHTML = html : e.append(html); return e; };
export const H = 112, air = $('#air'), g = air.getContext('2d'), xr = $('#xr'), x = xr.getContext('2d'); export let W = 400, scale = 3;
export const stage = { folk: [], hour: 2, dog: { g: { mood: 'ok' }, pitch: .55, dog: 1 }, bag: null, lost: 0, spin: true, mode: 'gate', splat: 0 }; EB.stage = stage; const dog = stage.dog;
let seen = '';
export function fit() {
  seen = innerWidth + 'x' + innerHeight;
  const p = phone(), hh = innerHeight; scale = p ? (hh < 690 ? 1.5 : 2) : Math.max(2, Math.min(4, Math.round(hh * .43 / H * 2) / 2)); W = Math.ceil(innerWidth / scale); air.width = W; air.height = H; air.style.width = W * scale + 'px'; air.style.height = H * scale + 'px'; $('#scene').style.height = H * scale + 4 + 'px';
  const left = hh - H * scale - 4, k = p ? Math.min((innerWidth - 32) / 240, (left - (hh < 690 ? 284 : 262)) / 130) : Math.min((innerWidth - 420) / 240, (left - 70) / 130); xr.style.width = 240 * k + 'px'; xr.style.height = 130 * k + 'px'; dog.x = W - (p ? 30 : 74); back = null;
  for (const q of stage.folk) if (q.spot) q.x = spot(q.spot);
}
export const spot = n => ({ one: phone() ? 34 : W * .36, a: phone() ? 32 : W * .32, b: phone() ? 88 : W * .32 + 78, in: W + 40, out: -50 })[n];

// ---- The airport.
let back = null, backKey = ''; const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
function backdrop() {
  const c = mk(W, H), b = c.getContext('2d'), r = (f, ...a) => { b.fillStyle = f; b.fillRect(...a); }, t = Math.max(0, Math.min(1, (stage.hour - 3.5) / 2.3)), sky = [['#0d1130', '#4a66ac'], ['#151a42', '#8a7cb4'], ['#20224f', '#e08c96'], ['#2e2a5c', '#ffb27a'], ['#3a3266', '#ffd694']].map(([p, q]) => mix(p, q, t));
  sky.forEach((f, i) => { for (let yy = i * 12; yy < 62; yy++) for (let xx = 0; xx < W; xx++) if (!i || yy >= i * 12 + 4 || (xx + yy * 2) % 4 < (yy - i * 12)) r(f, xx, yy, 1, 1); });
  if (t < .6) for (let i = 0; i < W / 6; i++) { const q = Math.sin(i * 127.1) * 43758.5, v = Math.sin(i * 311.7) * 24634.6; r(i % 3 ? '#8f94c8' : '#ffffff', (q - Math.floor(q)) * W | 0, 4 + (v - Math.floor(v)) * 32 | 0, 1, 1); } if (t > .75) { b.fillStyle = '#fff0b8'; b.beginPath(); b.arc(W * .62, 50, 9, 0, 7); b.fill(); }
  const land = mix('#0a0d22', '#54406a', t); r(land, 0, 50, W, 12); for (let i = 0; i < W; i += 23) r(land, i, 47 - i * 7 % 5, 17, 6);
  const tx = Math.round(W * .84); r(land, tx, 24, 6, 28); r(land, tx - 5, 17, 16, 8); r('#ffd45c', tx - 3, 19, 12, 2);
  const px = Math.round(phone() ? W * .3 : W * .1); b.fillStyle = mix('#7d86b4', '#f4e8e0', t); b.beginPath(); b.ellipse(px + 40, 45, 40, 6, 0, 0, 7); b.fill(); b.beginPath(); b.moveTo(px + 4, 44); b.lineTo(px - 6, 26); b.lineTo(px + 6, 26); b.lineTo(px + 22, 42); b.fill(); r('#d8602c', px - 4, 28, 10, 4); b.fillStyle = mix('#59618e', '#cdbcc0', t); b.beginPath(); b.moveTo(px + 34, 46); b.lineTo(px + 18, 57); b.lineTo(px + 28, 57); b.lineTo(px + 52, 47); b.fill(); for (let i = 0; i < 9; i++) r(t < .6 ? '#ffe9a8' : '#7a88b0', px + 22 + i * 5, 42, 2, 2);
  const m = phone() ? 62 : 88; for (let i = m / 2; i < W; i += m) { r('#3a2620', i, 0, 4, 62); r('#6a4636', i, 0, 1, 62); } r('#3a2620', 0, 0, W, 4); r('#3a2620', 0, 60, W, 4); r('#8a5a40', 0, 60, W, 1);
  r('#efd9ae', 0, 64, W, 48); r('#d8602c', 0, 66, W, 3); r('#e8a838', 0, 69, W, 3); r('#2f6b70', 0, 72, W, 3); r('#3b3038', 0, 77, W, 11); r('#6a5a60', 0, 76, W, 1);
  const sx = phone() ? W * .5 : W * .57; r('#3a2620', sx - 30, 0, 2, 9); r('#3a2620', sx + 28, 0, 2, 9); r('#2b1822', sx - 41, 8, 82, 17); r('#ffd45c', sx - 40, 9, 80, 15); b.fillStyle = '#2b1822'; b.font = '11px Dep'; b.textAlign = 'center'; b.fillText('MAX 7 KG', sx, 20); return c;
}
const suit = (() => { let c; return () => { if (c) return c; const P = pen(40, 30); P.add(line(3, [14, 9], [14, 4], [26, 4], [26, 9]), '#5a3426'); P.add(box(3, 9, 34, 19), '#8a5a34', '#6a4226', box(3, 22, 34, 8)); P.add(all(box(9, 9, 3, 19), box(28, 9, 3, 19)), '#e0b070', null, null, false); P.add(all(box(18, 9, 4, 6)), '#e8a838', null, null, false); return c = P.done(); }; })();
const lostBag = (() => { let c; return () => { if (c) return c; const P = pen(24, 18); P.add(line(2, [9, 5], [9, 2], [15, 2], [15, 5]), '#2f3a5a'); P.add(box(2, 5, 20, 11), '#4a5f8a', '#38486c', box(2, 12, 20, 5)); P.add(all(poly([5, 5], [8, 5], [8, 10], [5, 10]), el(5, 5, 2), el(9, 5, 2)), '#d8344a', null, null, false); return c = P.done(); }; })();
let n = 0, sprites = new Map(); const memo = (k, f) => { if (!sprites.has(k)) { if (sprites.size > 260) sprites.clear(); sprites.set(k, f()); } return sprites.get(k); };
function gate(f) {
  const key = W + '|' + Math.round(stage.hour * 5); if (key !== backKey || !back) { back = backdrop(); backKey = key; } g.drawImage(back, 0, 0);
  if (n % 20 < 10) { g.fillStyle = '#ff5040'; g.fillRect(Math.round(W * .84) + 2, 15, 2, 2); } if (stage.spin) stage.lost = (stage.lost + (stage.spin === true ? .6 : stage.spin)) % (W + 60); g.fillStyle = '#5a4a52'; for (let i = -(Math.floor(stage.lost) % 9); i < W; i += 9) g.fillRect(W - i, 78, 1, 9); if (stage.lost >= 0) g.drawImage(lostBag(), Math.round(stage.lost - 30), 68);
  for (const p of stage.folk) { const s = p.g, b = (n + (p.who.length * 7)) % 34 === 0, k = [p.who, s.face, s.talk, f, b, s.tears, s.up].join(); g.drawImage(memo(k, () => cast(p.who, { ...s, f, blink: b })), Math.round(p.x - PW / 2), 12 + (p.walk ? n % 4 < 2 ? -2 : 0 : 0) + (CAST[p.who].kid ? 2 : 0)); }
  const r = (q, ...a) => { g.fillStyle = q; g.fillRect(...a); }; r('#2b1822', 0, 90, W, 22); r('#8a7a80', 0, 91, W, 2); r('#453a42', 0, 93, W, 10); const mv = stage.bag?.go ? n : 0; for (let i = mv * 2 % 12; i < W; i += 12) r('#5d5059', W - i, 93, 2, 10); r('#d8602c', 0, 104, W, 8); r('#b04a1e', 0, 109, W, 3);
  if (stage.bag) g.drawImage(stage.bag.lost ? memo('big', () => { const c = mk(48, 36), q = c.getContext('2d'); q.imageSmoothingEnabled = false; q.drawImage(lostBag(), 0, 0, 48, 36); return c; }) : suit(), Math.round(stage.bag.x), stage.bag.lost ? 68 : 74);
  if (stage.shoes && stage.folk[0]) for (let i = 0; i < stage.shoes; i++) { const X = Math.round(stage.folk[0].x + 26 + i * 13), Y = 86; r('#2b1822', X - 1, Y - 6, 7, 8); r('#2b1822', X - 1, Y - 2, 13, 7); r('#7a4630', X, Y - 5, 5, 8); r('#7a4630', X, Y - 1, 11, 4); r('#fff3d8', X, Y + 2, 11, 2); }
  const mw = phone() ? 20 : 56; r('#2b1822', 0, 38, mw + 2, 74); r('#e9cf9f', 0, 40, mw, 72); r('#c9a56a', 0, 100, mw, 12); r('#fff3d8', 0, 40, mw, 2); if (!phone()) { r('#d8602c', 6, 47, mw - 14, 15); g.fillStyle = '#fff3d8'; g.font = '11px Dep'; g.textAlign = 'center'; g.fillText('X-RAY', mw / 2 - .5, 58); } r('#2b1822', mw - 10, 68, 12, 35); for (let i = 0; i < 3; i++) r('#6a5a60', mw - 9 + i * 4, 69, 3, 30 + (mv + i) % 3); if (stage.scan) r(n % 6 < 3 ? '#ff5040' : '#8a2a20', mw - 18, 72, 4, 4);
  const d = dog.g, bl = n % 41 === 0, wf = d.mood === 'wag' ? n >> 1 & 1 : f; g.drawImage(memo(['dog', d.mood, d.talk, wf, bl, d.gravy].join(), () => janet({ ...d, f: d.talk ? f : wf, blink: bl })), Math.round(dog.x - DW / 2), 39);
  if (stage.splat) { g.fillStyle = '#7a4420'; for (let i = 0; i < 46; i++) { const X = i * 83 % W, Y = i * 47 % 90, R = 2 + i * 5 % 6; g.beginPath(); g.arc(X, Y, R, 0, 7); g.fill(); g.fillRect(X - 1, Y, 2, R + 4 + Math.min(16, (n - stage.splat) * .2)); } }
}
function cabin(f) {
  const r = (q, ...a) => { g.fillStyle = q; g.fillRect(...a); }; r('#f3e4c4', 0, 0, W, H); r('#e2cc9f', 0, 78, W, 34); r('#d8602c', 0, 72, W, 3); r('#e8a838', 0, 75, W, 3);
  for (let i = phone() ? 22 : W * .12; i < W; i += 74) { const oval = (a, b, q) => { g.beginPath(); g.ellipse(i, 38, a, b, 0, 0, 7); g.fillStyle = q; g.fill(); }; oval(24, 29, '#c9b08a'); g.save(); g.beginPath(); g.ellipse(i, 38, 20, 25, 0, 0, 7); g.clip(); ['#6a8ccc', '#a8a0cc', '#f0a8a0', '#ffc890', '#ffe0a0'].forEach((q, k) => r(q, i - 22, 12 + k * 11, 44, 12)); g.fillStyle = '#fff6dc'; g.beginPath(); g.arc(W * .5, 46, 9, 0, 7); g.fill(); for (let k = 0; k < 5; k++) { const X = ((k * 97 - n * .8) % (W + 80) + W + 80) % (W + 80) - 40, Y = 48 + k * 5 % 14; g.fillStyle = k % 2 ? '#ffffff' : '#ffe6d8'; g.beginPath(); g.ellipse(X, Y, 20, 5, 0, 0, 7); g.ellipse(X + 9, Y - 4, 10, 5, 0, 0, 7); g.fill(); } g.restore(); }
  for (const X of [dog.x - 2, dog.x - 78]) { r('#2b1822', X - 29, 48, 60, 64); r('#2f6b70', X - 27, 50, 56, 62); r('#24565a', X - 27, 94, 56, 18); r('#fff3d8', X - 17, 50, 36, 12); } g.drawImage(memo(['fly', dog.g.mood, dog.g.talk, f, n % 41 === 0].join(), () => janet({ ...dog.g, f, blink: n % 41 === 0 })), Math.round(dog.x - DW / 2), 41);
}
setInterval(() => { n++; if (seen !== innerWidth + 'x' + innerHeight) fit(); for (const p of stage.folk) if (p.to != null) { const d = p.to - p.x, v = 5 * Math.min(6, EB.speed); p.walk = true; if (Math.abs(d) <= v) { p.x = p.to; p.to = null; p.walk = false; p.done?.(); } else p.x += Math.sign(d) * v; } const b = stage.bag; if (b?.to != null) { const v = 5 * Math.min(6, EB.speed), d = b.to - b.x; b.go = 1; if (Math.abs(d) <= v) { b.x = b.to; b.to = null; b.go = 0; b.done?.(); } else b.x += Math.sign(d) * v; } (stage.mode === 'plane' ? cabin : gate)(n >> 2 & 1); petals(); EB.over?.(g, n); EB.draw?.(n); }, 50);
export const walk = (p, where) => new Promise(r => { p.spot = where; p.to = spot(where); p.done = r; });
export async function enter(who, where = 'one', face = 'ok') { const p = { who, x: spot('in'), g: { face }, pitch: CAST[who].pitch, name: CAST[who].name }; stage.folk.push(p); await walk(p, where); return p; }
export async function leave(...ps) { await Promise.all(ps.map(async (p, i) => { await sleep(i * 350); await walk(p, 'out'); })); stage.folk = stage.folk.filter(p => !ps.includes(p)); }
export const roll = (from, to, lost) => new Promise(r => { sfx('belt'); stage.bag = { x: from, to, lost, done: r }; });

// ---- Talking. Tap to finish a line, tap again for the next.
const bal = $('#bal'), shield = $('#shield');
function put(who, text) {
  bal.className = who === 'pa' ? 'pa' : who.dog || who.right ? 'r' : 'l'; bal.innerHTML = '<p></p><u></u><i>▼</i>'; bal.hidden = false; bal.style.width = ''; const p = bal.firstChild; p.textContent = text; bal.style.left = '0'; bal.style.top = '0'; const w = Math.ceil(bal.getBoundingClientRect().width) + 1; bal.style.width = w + 'px'; const hh = bal.offsetHeight; let X, Y;
  if (who === 'pa') { X = (innerWidth - w) / 2; Y = 44; } else if (who.dog) { X = (dog.x - DW / 2 - 3) * scale - w; Y = 56 * scale - hh + 30; } else { X = (who.x + 20) * scale; Y = (CAST[who.who].kid ? 61 : 50) * scale - hh + 30; }
  // Two people at the counter, or a small screen: talk from underneath, so nobody's face is covered.
  if (who !== 'pa' && (phone() || stage.folk.length > 1)) { const at = (who.dog ? dog.x - 14 : who.x) * scale; bal.className = 'up'; X = Math.max(6, Math.min(innerWidth - w - 6, at - w / 2)); Y = H * scale - 24; bal.querySelector('u').style.left = Math.max(12, Math.min(w - 32, at - X - 8)) + 'px'; }
  bal.style.left = Math.max(6, Math.min(innerWidth - w - 6, X)) + 'px'; bal.style.top = Math.max(6, Y) + 'px'; return p;
}
/** Each line is text, or [text, {face, mood...}]. */
export async function say(who, ...lines) {
  for (const l of lines) {
    const [text, look] = Array.isArray(l) ? l : [l]; if (look && who.g) Object.assign(who.g, look); const p = put(who, text); shield.hidden = false; p.textContent = ''; const cs = [...text]; let i = 0, skip = false, next; const tap = () => { if (i < cs.length) skip = true; else next?.(); }; shield.onclick = tap; const key = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) tap(); } }; addEventListener('keydown', key);
    if (who.g) who.g.talk = 1; for (; i < cs.length; i++) { p.textContent = text.slice(0, cs.slice(0, i + 1).join('').length); if (skip) { p.textContent = text; i = cs.length; break; } if (i % 3 === 0 && cs[i] !== ' ') sfx('blip', who.pitch || 1); await sleep((1 / (EB.quick || 1)) * ('.?!'.includes(cs[i]) && cs[i + 1] === ' ' ? 170 : ',:'.includes(cs[i]) ? 90 : 24)); }
    if (who.g) who.g.talk = 0; bal.classList.add('ready'); await new Promise(r => { next = r; }); removeEventListener('keydown', key); bal.classList.remove('ready'); sfx('click');
  }
  bal.hidden = true; shield.hidden = true;
}
export const pa = async (...l) => { sfx('bong'); await sleep(700); await say('pa', ...l); };

// ---- You can pet the dog. There's a vest that says you can't.
const PETS = ['I’m working.', 'There’s a vest. It says not to.', '...Left a little.', 'Okay. Don’t tell Linda.'], MORE = ['That’s the spot.', 'Still working.', 'I’m going to call this a search.', 'You missed an ear.'];
const note = h('div'), scene = $('#scene'), hearts = []; note.id = 'pet'; note.hidden = true; document.body.append(note); let petted = 0, before = 'ok';
const onDog = e => { const r = air.getBoundingClientRect(); return !EB.over && Math.abs((e.clientX - r.left) / scale - dog.x) < 26 && (e.clientY - r.top) / scale > 40; };
scene.addEventListener('pointermove', e => scene.classList.toggle('dog', onDog(e)));
scene.addEventListener('pointerdown', e => {
  if (!onDog(e)) return;
  const n = S.pets = (S.pets || 0) + 1; if (petted) clearTimeout(petted); else before = dog.g.mood;
  dog.g.mood = 'wag'; sfx('pat'); hearts.push({ x: dog.x - 12 + Math.random() * 20, y: 40 });
  note.textContent = PETS[n - 1] || MORE[(n - 1) % MORE.length]; note.hidden = false;
  const low = phone() || stage.folk.length > 1; note.style.right = (low ? 6 : innerWidth - (dog.x - DW / 2 - 3) * scale) + 'px'; note.style.top = (low ? H * scale - 24 : 56 * scale - 20) + 'px';
  petted = setTimeout(() => { petted = 0; note.hidden = true; if (dog.g.mood === 'wag') dog.g.mood = before; }, 1500);
});
function petals() { for (const q of hearts) { q.y -= .7; g.fillStyle = '#ff5a6a'; const X = Math.round(q.x), Y = Math.round(q.y); g.fillRect(X, Y, 3, 3); g.fillRect(X + 4, Y, 3, 3); g.fillRect(X, Y + 2, 7, 2); g.fillRect(X + 1, Y + 4, 5, 1); g.fillRect(X + 2, Y + 5, 3, 1); g.fillRect(X + 3, Y + 6, 1, 1); } while (hearts[0]?.y < 14) hearts.shift(); }

// ---- The desk.
export const panel = $('#panel'), spots = $('#spots'), osd = $('#osd');
export const idle = (t = 'Waiting for a bag...') => { panel.replaceChildren(h('p', 'idle', t)); spots.replaceChildren(); osd.textContent = ''; EB.draw = null; blank(); };
export function blank(bag) {
  x.globalCompositeOperation = 'source-over'; x.fillStyle = '#e6efe6'; x.fillRect(0, 0, 240, 130); x.fillStyle = '#d8e4da'; for (let i = 0; i < 130; i += 4) x.fillRect(0, i, 240, 1);
  if (bag) { x.globalCompositeOperation = 'multiply'; x.fillStyle = '#eaf2ea'; x.beginPath(); x.roundRect(8, 16, 224, 108, 9); x.fill(); x.strokeStyle = '#a9c4c4'; x.lineWidth = 3; x.stroke(); x.strokeStyle = '#d3e2dc'; x.lineWidth = 2; x.beginPath(); x.roundRect(13, 21, 214, 98, 6); x.stroke(); x.fillStyle = '#7ba4e0'; x.fillRect(95, 9, 3, 8); x.fillRect(142, 9, 3, 8); x.fillRect(95, 7, 50, 3); for (const X of [38, 199]) x.fillRect(X, 15, 7, 5); }
}
export function draw(id, X, Y, s, wob = 0) { const t = thing(id, s); x.globalCompositeOperation = 'multiply'; x.drawImage(t, Math.round(X - t.width / 2), Math.round(Y - t.height / 2 + wob)); x.globalCompositeOperation = 'source-over'; }
export function hot(b, id, X, Y, s) { const [w, hh] = size(id), a = Math.max(20, w * s), c = Math.max(18, hh * s); b.style.cssText = `left:${(X - a / 2) / 2.4}%;top:${(Y - c / 2) / 1.3}%;width:${a / 2.4}%;height:${c / 1.3}%`; }
export function pick(text, ...labels) { return new Promise(r => { panel.replaceChildren(h('p', 'what', text ? `<b></b>` : '')); if (text) $('b', panel).textContent = text; const w = h('div', 'wires'); labels.forEach((l, i) => { const b = h('button'); b.textContent = l; b.onclick = () => { sfx('click'); panel.replaceChildren(); r(i); }; w.append(b); }); panel.append(w); EB.pick = 1; }); }
export const boom = () => { document.body.firstElementChild.classList.add('shake'); setTimeout(() => document.body.firstElementChild.classList.remove('shake'), 900); };
const fadeEl = h('div'); fadeEl.id = 'fade'; document.body.append(fadeEl); export const fade = async on => { fadeEl.style.opacity = on ? 1 : 0; await sleep(750); };

// ---- The board. Every sign in the airport is this sign.
const AB = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.:?!’-'; const board = $('#board');
const still = matchMedia('(prefers-reduced-motion: reduce)');
/** Shows a sign. With an alt button, returns 1 if that was the one they pressed. */
export async function flip(rows, { button, alt, note, hot: hi = [], hold = 1500 } = {}) {
  const N = 20; board.hidden = false; board.replaceChildren(); const cells = []; rows.forEach((r, j) => { const e = h('div', 'row' + (hi.includes(j) ? ' hot' : '')); e.setAttribute('aria-label', r); const t = r.length < N ? ' '.repeat(Math.floor((N - r.length) / 2)) + r : r; for (let i = 0; i < N; i++) { const c = h('span'); c.setAttribute('aria-hidden', 'true'); e.append(c); cells.push({ c, want: (t[i] || ' ').toUpperCase(), left: t[i] && t[i] !== ' ' && !still.matches ? 3 + i * .5 + j * 3 + Math.random() * 5 | 0 : 0 }); } board.append(e); });
  let done; const over = new Promise(r => { done = r; }); let live = true; board.onclick = () => { if (live) for (const q of cells) q.left = 0; else if (!button) done(0); };
  while (cells.some(q => q.left > 0)) { let k = 0; for (const q of cells) if (q.left > 0) { q.left--; k++; q.c.textContent = q.left ? AB[Math.random() * AB.length | 0] : q.want; } if (k) sfx('flap'); await sleep(45); } for (const q of cells) q.c.textContent = q.want; live = false;
  if (note) { const p = h('p'); p.textContent = note; board.append(p); } if (button) { const b = h('button'); b.textContent = button; b.onclick = () => done(0); board.append(b); if (alt) { const c = h('button', 'alt'); c.textContent = alt; c.onclick = () => done(1); board.append(c); } } else setTimeout(() => done(0), hold / EB.speed); const a = await over; sfx('click'); board.hidden = true; return a;
}
addEventListener('resize', fit); fit(); idle();
