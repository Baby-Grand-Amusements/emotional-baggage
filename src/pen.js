// Flat shapes on a tiny canvas, snapped to hard pixels. People get a dark outline. X-rays get stained glass.
export const mk = (w, h) => Object.assign(document.createElement('canvas'), { width: Math.ceil(w), height: Math.ceil(h) });
const INK = [43, 24, 34], tmp = mk(256, 160).getContext('2d', { willReadFrequently: true }); export const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function mask(draw, w, h, s = 1) { const g = tmp; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.setTransform(s, 0, 0, s, 0, 0); g.fillStyle = g.strokeStyle = '#000'; g.lineCap = g.lineJoin = 'round'; draw(g); const a = g.getImageData(0, 0, w, h).data, m = new Uint8Array(w * h); for (let i = 0; i < m.length; i++) m[i] = a[i * 4 + 3] > 127 ? 1 : 0; return m; }
export function pen(w, h) {
  const c = mk(w, h), out = new ImageData(w, h), d = out.data, put = (i, q) => { d[i * 4] = q[0]; d[i * 4 + 1] = q[1]; d[i * 4 + 2] = q[2]; d[i * 4 + 3] = 255; };
  return {
    /** Fill colour, optional shade colour and where it falls, outline unless told not to. */
    add(draw, col, shade, where, outline = true) {
      const m = mask(draw, w, h), s = where && mask(where, w, h), a = rgb(col), k = shade && rgb(shade);
      if (outline) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!m[i] && ((x && m[i - 1]) || (x < w - 1 && m[i + 1]) || (y && m[i - w]) || (y < h - 1 && m[i + w]))) put(i, INK); }
      for (let i = 0; i < m.length; i++) if (m[i]) put(i, s && s[i] ? k : a);
    },
    done() { c.getContext('2d').putImageData(out, 0, 0); return c; },
  };
}
export const el = (x, y, rx, ry = rx, r = 0) => g => { g.beginPath(); g.ellipse(x, y, rx, ry, r, 0, 7); g.fill(); };
export const poly = (...p) => g => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
export const line = (w, ...p) => g => { g.lineWidth = w; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
export const box = (x, y, w, h) => g => g.fillRect(x, y, w, h);
export const ring = (x, y, r, w) => g => { g.lineWidth = w; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); };
export const all = (...f) => g => f.forEach(x => x(g));
/** Layers multiply like stacked coloured glass, with a darker rim, so overlaps glow the way a real scanner's do. */
export function glass(w, h, s, layers) {
  const W = Math.max(1, Math.ceil(w * s)), H = Math.max(1, Math.ceil(h * s)), c = mk(W, H), out = new ImageData(W, H), d = out.data, f = new Float32Array(W * H * 3).fill(1);
  for (const [col, draw] of layers) { const m = mask(draw, W, H, s), q = rgb(col).map(v => v / 255); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (!m[i]) continue; const rim = !x || !y || x === W - 1 || y === H - 1 || !m[i - 1] || !m[i + 1] || !m[i - W] || !m[i + W] ? .68 : 1; for (let k = 0; k < 3; k++) f[i * 3 + k] *= q[k] * rim; } }
  for (let i = 0; i < W * H; i++) { for (let k = 0; k < 3; k++) d[i * 4 + k] = f[i * 3 + k] * 255; d[i * 4 + 3] = 255; } c.getContext('2d').putImageData(out, 0, 0); return c;
}
