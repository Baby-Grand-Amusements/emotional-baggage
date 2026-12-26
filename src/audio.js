// Airport lounge music and small noises, all made here. All tunes are original.
let ac, master, music, fx, noise, wave, song = null, want = null, t0 = 0, idx = 0;
export let muted = false; try { muted = localStorage.getItem('emotional-baggage-mute') === '1'; } catch {}
const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, hz = n => { const m = /^([A-G])(#|b)?(\d)$/.exec(n); return 440 * 2 ** ((SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] ? -1 : 0) + (m[3] - 4) * 12 - 9) / 12); };
const CH = { Am: 'A C E', Dm: 'D F A', E: 'E G# B', F: 'F A C', C: 'C E G', G: 'G B D', Em: 'E G B', Gm: 'G Bb D', A: 'A C# E', Cj: 'C E B', Aj: 'A G C', Dj: 'D F C', Gj: 'G F B', Ej: 'E G D' };
const SONGS = {
  lounge: { bpm: 116, bar: 4, lead: 'vibes', hat: 1, chords: 'Cj Aj Dj Gj Ej A Dj Gj', mel: 'E5:1.5 G5:.5 B5 A5 G5:1.5 E5:.5 C5:2 F5:1.5 A5:.5 G5 F5 D5:3 r G5:1.5 B5:.5 D6 B5 C#6:1.5 A5:.5 G5:2 F5 E5:.5 F5:.5 A5 G5 B4:3 r' },
  rush: { bpm: 172, bar: 4, lead: 'pulse', hat: 1, chords: 'Am G F E', mel: 'A4:.5 C5:.5 E5:.5 C5:.5 A5 E5 B4:.5 D5:.5 G5:.5 D5:.5 B5 G5 C5:.5 F5:.5 A5:.5 F5:.5 C6 A5 B4:.5 E5:.5 G#5:.5 E5:.5 B5:2' },
  dinner: { bpm: 120, bar: 4, lead: 'pluck', chords: 'Dm Dm Gm A', mel: 'D5:.5 r:.5 D5:.5 r:.5 F5 E5 D5:.5 r:.5 D5:.5 r:.5 A5 G#5 G5:.5 r:.5 Bb5:.5 r:.5 A5 G5 E5 C#5 A4:2' },
  soft: { bpm: 72, bar: 3, lead: 'bell', chords: 'C Em F C F C Dm G', mel: 'E4 G4 C5 B4:2 G4 A4 F4 C4 E4:3 F4 A4 C5 G4:2 E4 D4 F4 A4 G4:3' },
  dawn: { bpm: 100, bar: 4, lead: 'vibes', hat: 1, chords: 'C G Am F C G F C', mel: 'G4 C5 E5 G5 D5:3 B4 C5 E5 A5 G5 F5:3 A5 G5:1.5 E5:.5 C6:2 B5 A5 G5 D5 F5 A5 G5 E5 C5:4' },
};
for (const s of Object.values(SONGS)) {
  const ev = []; let t = 0;
  for (const tok of s.mel.split(' ')) { const [n, l] = tok.split(':'), len = l ? +l : 1; if (n !== 'r') ev.push({ t, f: hz(n), len, v: 'lead' }); t += len; }
  const ch = s.chords ? s.chords.split(' ') : []; ch.forEach((c, i) => { const n = CH[c].split(' '), at = i * s.bar; ev.push({ t: at, f: hz(n[0] + '2'), len: s.bar * .7, v: 'bass' }); for (let k = 1; k < s.bar; k++) ev.push({ t: at + k, f: hz(n[k % 2 + 1] + '3'), v: 'arp' }); if (s.hat) for (let k = 0; k < s.bar; k++) ev.push({ t: at + k + .5, v: 'hat' }); });
  s.len = t; s.ev = ev.sort((a, b) => a.t - b.t);
}
export function unlock() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = muted ? 0 : .5; master.connect(ac.destination);
    music = ac.createGain(); music.gain.value = .45; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3000; music.connect(lp); lp.connect(master); fx = ac.createGain(); fx.gain.value = .85; fx.connect(master);
    const re = new Float32Array(16), im = new Float32Array(16); for (let i = 1; i < 16; i++) re[i] = 2 / (i * Math.PI) * Math.sin(i * Math.PI * .25); wave = ac.createPeriodicWave(re, im);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    setInterval(tick, 60);
  } catch { ac = null; }
}
export function mute(m) { muted = m; try { localStorage.setItem('emotional-baggage-mute', m ? '1' : '0'); } catch {} if (ac) master.gain.setTargetAtTime(m ? 0 : .5, ac.currentTime, .03); }
export const play = n => { want = n; }, playing = () => want;
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
function tick() {
  if (!ac || ac.state !== 'running') return;
  if (want !== (song?.name ?? null)) { song = want ? { ...SONGS[want], name: want } : null; t0 = ac.currentTime + .15; idx = 0; }
  if (!song) return; const b = 60 / song.bpm;
  for (;;) {
    if (idx >= song.ev.length) { t0 += song.len * b; idx = 0; } const e = song.ev[idx], at = t0 + e.t * b; if (at > ac.currentTime + .18) break; idx++; if (at < ac.currentTime - .1) continue;
    if (e.v === 'hat') hiss(at, .03, .04, 7000, music); else if (e.v === 'bass') tone(e.f, at, e.len * b, 'triangle', .22, music); else if (e.v === 'arp') tone(e.f, at, .16, 'triangle', .09, music);
    else if (song.lead === 'pluck') tone(e.f, at, .22, 'triangle', .18, music); else if (song.lead === 'bell') tone(e.f * 2, at, 1.2, 'sine', .1, music); else if (song.lead === 'vibes') { tone(e.f, at, .7, 'sine', .15, music); tone(e.f * 4, at, .12, 'sine', .03, music); } else if (song.lead === 'hum') tone(e.f / 2, at, e.len * b * .95, 'sine', .3, music); else tone(e.f, at, e.len * b * .85, 'pulse', .07, music);
  }
}
function tone(f, at, len, type, g, bus = fx, f2) { const o = ac.createOscillator(), a = ac.createGain(); type === 'pulse' ? o.setPeriodicWave(wave) : o.type = type; o.frequency.setValueAtTime(f, at); if (f2) o.frequency.exponentialRampToValueAtTime(f2, at + len); a.gain.setValueAtTime(0, at); a.gain.linearRampToValueAtTime(g, at + .008); a.gain.exponentialRampToValueAtTime(.0008, at + len); o.connect(a); a.connect(bus); o.start(at); o.stop(at + len + .03); }
function hiss(at, len, g, freq, bus = fx, type = 'highpass') { const n = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain(); n.buffer = noise; f.type = type; f.frequency.value = freq; a.gain.setValueAtTime(g, at); a.gain.exponentialRampToValueAtTime(.0008, at + len); n.connect(f); f.connect(a); a.connect(bus); n.start(at, Math.random() * .5); n.stop(at + len + .02); }
export function sfx(n, x = 1) {
  if (!ac || ac.state !== 'running') return; const t = ac.currentTime, seq = (a, d, len, type, g) => a.forEach((f, i) => tone(f, t + i * d, len, type, g));
  ({
    click: () => { hiss(t, .012, .16, 3000); hiss(t + .05, .01, .08, 4500); }, blip: () => tone(210 * x * (.92 + Math.random() * .16), t, .04, 'pulse', .05), flap: () => hiss(t, .018, .1, 1800 + Math.random() * 2600, fx, 'bandpass'),
    bong: () => seq([659, 523, 784], .28, 1.1, 'sine', .16), beep: () => tone(1000 * x, t, .12, 'square', .05), scan: () => { tone(90, t, 1, 'sawtooth', .05, fx, 130); hiss(t, .9, .05, 500, fx, 'bandpass'); }, belt: () => { hiss(t, .7, .1, 240, fx, 'lowpass'); },
    down: () => seq([784, 659, 523, 440].map(f => f * x), .06, .14, 'triangle', .12), up: () => seq([330, 392, 494], .07, .16, 'pulse', .07), take: () => { hiss(t, .05, .25, 700, fx, 'lowpass'); tone(150, t, .1, 'square', .1, fx, 90); }, put: () => tone(420, t, .08, 'triangle', .15),
    print: () => { for (let i = 0; i < 9; i++) { hiss(t + i * .055, .035, .16, 1900 + i % 3 * 500, fx, 'bandpass'); tone(420 + i % 2 * 90, t + i * .055, .03, 'square', .02); } }, right: () => seq([523, 659, 784, 1047], .08, .25, 'triangle', .1), wrong: () => seq([330, 247], .14, .22, 'pulse', .09), stamp: () => { hiss(t, .06, .4, 500, fx, 'lowpass'); tone(120, t, .1, 'sine', .4, fx, 60); }, drip: () => tone(700 + Math.random() * 500, t, .07, 'sine', .1, fx, 1500), tick: () => { hiss(t, .012, .2, 2600, fx, 'bandpass'); tone(1400, t, .02, 'square', .04); },
    pat: () => { for (let i = 0; i < 3; i++) hiss(t + i * .11, .05, .22, 380, fx, 'lowpass'); }, snip: () => { hiss(t, .03, .25, 5000); hiss(t + .06, .03, .2, 6500); }, boom: () => { tone(110, t, .9, 'sine', .6, fx, 34); hiss(t, .8, .45, 600, fx, 'lowpass'); for (let i = 0; i < 8; i++) tone(500 - i * 40, t + .3 + i * .09, .08, 'sine', .08, fx, 200); }, woof: () => { tone(330, t, .13, 'sawtooth', .14, fx, 170); hiss(t, .09, .12, 900, fx, 'bandpass'); }, sniff: () => { for (let i = 0; i < 3; i++) hiss(t + i * .13, .07, .14, 2200, fx, 'bandpass'); }, grr: () => { for (let i = 0; i < 9; i++) tone(74 + (i % 2) * 9, t + i * .05, .05, 'sawtooth', .1); },
    plane: () => { hiss(t, 3.5, .22, 420, fx, 'lowpass'); tone(70, t, 3.2, 'sawtooth', .06, fx, 180); },
  })[n]?.();
}
