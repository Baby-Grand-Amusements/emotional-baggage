// Passengers, and Janet.
import { pen, el, poly, line, box, all, ring } from './pen.js';
export const PW = 68, PH = 100;
const FACES = { ok: [0, 0], happy: [-1, 1], sad: [2, -1], mad: [-3, -1], worry: [2, 0], wide: [-2, 2], shut: [2, 0] };
/** Everyone is the same person underneath. It's the hair that does it. */
function person(o, { face = 'ok', talk, f = 0, blink, tears, up }) {
  const P = pen(PW, PH), a = (...x) => P.add(...x), y = f, [brow, mood] = FACES[face], k = o.kid ? 11 : 0, X = 34;
  o.back?.(a, y + k);
  const sh = o.kid ? 11 : 17; a(poly([X - sh, 53 + y + k], [X + sh, 53 + y + k], [X + sh + 3, PH + 4], [X - sh - 3, PH + 4]), o.top, o.shade, box(X + 6, 40, 40, 70));
  for (const d of [-1, 1]) { const lift = up === 2 ? d > 0 : up, hx = X + d * (lift ? sh + 9 : sh - 2), hy = lift ? 40 + k : 86 + k * .5; a(line(o.kid ? 7 : 9, [X + d * (sh - 1), 57 + y + k], [X + d * (sh + 4), 70 + y + k * .8], [hx, hy + y]), o.sleeve || o.top, d > 0 ? o.shade : null, d > 0 ? box(X + sh + 1, 40, 30, 70) : null); a(el(hx, hy + y, 4.5), o.skin); }
  o.body?.(a, y + k);
  a(box(X - 4, 44 + y + k, 8, 10), o.skin2, null, null, false); a(all(el(X - 13, 33 + y + k, 3, 4), el(X + 13, 33 + y + k, 3, 4)), o.skin, null, null); a(el(X, 31 + y + k, 13, 15), o.skin, o.skin2, el(X + 16, 32 + y + k, 9, 17));
  const e = 31 + y + k;
  if (blink || face === 'shut') a(all(line(1.8, [X - 8, e], [X - 3, e]), line(1.8, [X + 3, e], [X + 8, e])), '#2b1822', null, null, false);
  else { a(all(el(X - 5.5, e, 3.4, 4), el(X + 5.5, e, 3.4, 4)), '#ffffff', null, null, false); const s = face === 'worry' || face === 'sad' ? 1 : 0; a(all(box(X - 6.5, e - 1 + s, 3, 3), box(X + 4.5, e - 1 + s, 3, 3)), '#2b1822', null, null, false); }
  a(all(line(2, [X - 9, e - 7 + (brow > 0 ? brow : 0)], [X - 3, e - 7 - brow]), line(2, [X + 9, e - 7 + (brow > 0 ? brow : 0)], [X + 3, e - 7 - brow])), o.brow || '#2b1822', null, null, false);
  a(el(X, e + 4, 2, 1.6), o.skin2, null, null, false);
  const m = e + 9; if (talk && f) a(el(X, m, 3.6, 2.8), '#5e1f2a', null, null, false); else if (mood > 1) a(el(X, m, 2.4), '#5e1f2a', null, null, false); else a(line(1.7, [X - 4, m - mood], [X, m + mood], [X + 4, m - mood]), '#5e1f2a', null, null, false);
  o.front?.(a, y + k);
  if (tears) a(all(box(X - 8, e + 3 + f * 2, 3, 14), box(X + 6, e + 3 + f * 2, 3, 14)), '#8fd0f0', null, null, false);
  return P.done();
}
export const CAST = {
  doug: { name: 'Doug', pitch: .72, skin: '#f0bd94', skin2: '#d99b72', top: '#c9a56a', shade: '#a8844c', brow: '#8a7a6a',
    body: (a, y) => { a(poly([29, 52 + y], [39, 52 + y], [34, 70 + y]), '#fff8e8'); a(poly([32, 53 + y], [36, 53 + y], [37, 72 + y], [34, 77 + y], [31, 72 + y]), '#b8402c'); }, front: (a, y) => { a(all(el(21, 27 + y, 3.5, 7), el(47, 27 + y, 3.5, 7)), '#8a7a6a'); a(line(4, [28, 38 + y], [34, 36 + y], [40, 38 + y]), '#8a7a6a', null, null, false); } },
  dee: { name: 'Dee', pitch: 1.25, skin: '#a8683f', skin2: '#8a5030', top: '#ff9d86', shade: '#e87a68', brow: '#2b1822',
    back: (a, y) => a(all(el(34, 12 + y, 13, 11), el(23, 22 + y, 7, 9), el(45, 22 + y, 7, 9)), '#3a2028', '#54303a', el(28, 7 + y, 5, 3)), body: (a, y) => { a(all(el(14, 58 + y, 10, 9), el(54, 58 + y, 10, 9)), '#ffb6a2', '#ff9d86', el(56, 62 + y, 9, 6)); a(poly([24, 53 + y], [44, 53 + y], [34, 62 + y]), '#a8683f'); a(all(el(22, 78 + y, 6), el(34, 80 + y, 6), el(46, 78 + y, 6)), '#ffb6a2'); a(el(45, 64 + y, 4), '#fff3d0'); a(el(45, 64 + y, 1.6), '#e0a030', null, null, false); }, front: (a, y) => { a(poly([22, 24 + y], [27, 16 + y], [41, 16 + y], [46, 24 + y], [40, 21 + y], [28, 21 + y]), '#3a2028'); a(all(el(44, 12 + y, 4), el(49, 15 + y, 3)), '#ff9d86'); } },
  phil: { name: 'Phil', pitch: .85, skin: '#f3c9a5', skin2: '#dba27c', top: '#4f7f5c', shade: '#3a6248', brow: '#6a3f28',
    body: (a, y) => a(poly([26, 52 + y], [42, 52 + y], [34, 59 + y]), '#e9dcc0'), front: (a, y) => { a(all(el(27, 40 + y, 6, 7), el(41, 40 + y, 6, 7), el(34, 45 + y, 8, 5)), '#8a5434', null, null, false); a(line(1.8, [30, 40 + y], [38, 40 + y]), '#5e1f2a', null, null, false); a(poly([20, 28 + y], [22, 15 + y], [34, 11 + y], [46, 15 + y], [48, 28 + y], [43, 21 + y], [26, 21 + y]), '#8a5434'); a(all(ring(28.5, 31 + y, 5, 1.3), ring(39.5, 31 + y, 5, 1.3)), '#2b1822', null, null, false); } },
  jo: { name: 'Jo', pitch: 1.15, skin: '#f0bd94', skin2: '#d99b72', top: '#e0a030', shade: '#bf8020', brow: '#a87838',
    back: (a, y) => a(poly([18, 22 + y], [50, 22 + y], [53, 48 + y], [15, 48 + y]), '#e8c878', '#c9a452', box(42, 10, 20, 50)), body: (a, y) => { a(poly([24, 52 + y], [44, 52 + y], [38, 62 + y], [30, 62 + y]), '#4a5f8a'); a(all(el(34, 70 + y, 1.6), el(34, 80 + y, 1.6)), '#6a4018', null, null, false); }, front: (a, y) => a(poly([19, 34 + y], [19, 20 + y], [28, 13 + y], [42, 13 + y], [50, 22 + y], [49, 34 + y], [45, 24 + y], [24, 23 + y]), '#e8c878', '#c9a452', box(42, 10, 20, 50)) },
  ken: { name: 'Ken', pitch: .95, skin: '#e8b98a', skin2: '#cf9a68', top: '#b8402c', shade: '#93301f', brow: '#1e1a22',
    body: (a, y) => { a(all(...[0, 1, 2, 3, 4].map(i => el(20 + i * 7, 66 + y, 2))), '#fff3d0', null, null, false); a(all(...[0, 1, 2, 3].map(i => poly([21 + i * 7, 76 + y], [24 + i * 7, 71 + y], [27 + i * 7, 76 + y]))), '#7fc08a', null, null, false); a(line(4, [27, 53 + y], [34, 55 + y], [41, 53 + y]), '#93301f'); }, front: (a, y) => a(poly([20, 29 + y], [19, 17 + y], [27, 10 + y], [44, 11 + y], [49, 19 + y], [48, 29 + y], [45, 21 + y], [36, 19 + y], [31, 22 + y], [26, 19 + y]), '#1e1a22', '#3a3444', poly([26, 12 + y], [38, 12 + y], [34, 16 + y], [25, 17 + y])) },
  otis: { name: 'Otis', pitch: 1.75, kid: true, skin: '#f3c9a5', skin2: '#dba27c', top: '#5aa0a8', shade: '#40808a', brow: '#a87838',
    body: (a, y) => { a(all(box(22, 60 + y, 24, 4), box(21, 69 + y, 26, 4)), '#fff3d0', null, null, false); a(all(line(1.5, [28, 53 + y], [34, 63 + y]), line(1.5, [40, 53 + y], [34, 63 + y])), '#d8602c', null, null, false); a(box(26, 62 + y, 16, 11), '#ffd45c'); a(all(box(28, 65 + y, 12, 1.4), box(28, 68 + y, 8, 1.4)), '#2b1822', null, null, false); }, front: (a, y) => { a(all(poly([19, 30 + y], [20, 17 + y], [30, 11 + y], [43, 13 + y], [49, 21 + y], [48, 30 + y], [44, 22 + y], [35, 23 + y], [27, 20 + y]), poly([31, 13 + y], [28, 5 + y], [37, 11 + y])), '#c99a52'); a(all(el(27, 37 + y, 1), el(41, 37 + y, 1), el(30, 38 + y, 1), el(38, 38 + y, 1)), '#dba27c', null, null, false); } },
};
export const cast = (who, s) => person(CAST[who], s);
export const DW = 62, DH = 66;
/** Janet, sitting, looking at the passenger. s.mood: ok, wag, growl, stare, yawn, sad */
export function janet({ mood = 'ok', talk, f = 0, blink, gravy }) {
  const P = pen(DW, DH), a = (...x) => P.add(...x), w = mood === 'wag' ? (f ? -9 : 5) : mood === 'growl' ? -6 : 0, y = f && mood !== 'growl' ? 1 : 0, W = '#fbf3e4', T = '#b8703a', K = '#4a2c26';
  a(line(5, [46, 57], [55, 50], [57 + w * .5, 38 + Math.abs(w) * .3]), T); a(line(4, [57 + w * .5, 40], [57 + w * .5, 36 + Math.abs(w) * .3]), W, null, null, false);
  a(poly([24, 32 + y], [38, 30 + y], [48, 46], [50, 64], [22, 64]), W, K, poly([34, 28], [50, 40], [52, 56], [42, 50], [36, 38])); a(el(43, 56, 9, 9), T, '#96562a', el(48, 60, 6, 6)); a(all(box(20, 44, 7, 18), box(28, 46, 7, 16)), W, '#ddd0bc', box(32, 44, 6, 20)); a(all(el(21, 63, 5, 3), el(30, 63, 5, 3), el(43, 64, 6, 2.5)), W);
  a(poly([22, 35 + y], [40, 34 + y], [44, 50], [22, 51]), '#ff8a2a', '#d8602c', box(37, 30, 10, 24)); a(all(box(24, 41 + y, 13, 2), box(24, 45 + y, 9, 2)), '#fff3d0', null, null, false);
  a(el(26, 20 + y, 14, 13), T, '#96562a', el(37, 22 + y, 6, 14)); a(poly([19, 8 + y], [25, 8 + y], [24, 20 + y], [16, 26 + y], [14, 16 + y]), W, null, null, false); a(el(13, 25 + y, 10, 7), W, '#ddd0bc', el(14, 31 + y, 9, 3)); a(el(5, 22 + y, 4, 3), '#2b1822');
  if (mood === 'yawn' || (talk && f)) { a(poly([6, 28 + y], [20, 29 + y], [16, mood === 'yawn' ? 38 + y : 34 + y], [8, 34 + y]), '#5e1f2a'); a(el(12, (mood === 'yawn' ? 35 : 32) + y, 3.5, 2), '#f08a90', null, null, false); } else if (mood === 'growl') a(all(poly([7, 29 + y], [10, 29 + y], [8.5, 33 + y]), poly([13, 30 + y], [16, 30 + y], [14.5, 34 + y])), '#ffffff'); else a(line(1.6, [6, 29 + y], [13, 31 + y], [20, 28 + y]), '#2b1822', null, null, false);
  const e = 16 + y; if (blink || mood === 'yawn') a(line(1.8, [17, e], [23, e + 1]), '#2b1822', null, null, false); else { const big = mood === 'stare' ? 1.4 : 0; a(el(20, e, 3 + big, 3.5 + big), '#ffffff', null, null, false); a(box(17.5, e - 1, 3, 3), '#2b1822', null, null, false); } a(mood === 'growl' ? line(2, [15, e - 4], [24, e - 7]) : mood === 'sad' ? line(2, [15, e - 4], [23, e - 7]) : line(2, [16, e - 6], [23, e - 6]), K, null, null, false);
  const up = mood === 'wag' || mood === 'stare' ? -2 : 0; a(poly([30, 9 + y + up], [39, 12 + y + up], [43, 30 + y], [36, 35 + y], [30, 27 + y]), K, '#6a4236', poly([31, 11 + y], [35, 12 + y], [36, 28 + y], [32, 26 + y]));
  if (gravy) a(all(el(24, 8, 9, 4), box(18, 8, 3, 12), box(27, 8, 4, 19), el(40, 40, 7, 4), box(38, 40, 3, 13)), '#7a4420', null, null, false);
  return P.done();
}
