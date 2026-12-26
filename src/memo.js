// The rules. They're different every night, and they change twice before morning.
import { $, h, S, EB, sleep, stage, say, pa, pick, panel, idle, phone, air, scale } from './core.js'; import { CAST } from './people.js'; import { sfx } from './audio.js';
export const any = a => a[Math.random() * a.length | 0], shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const j = (...l) => say(stage.dog, ...l), cap = s => s[0].toUpperCase() + s.slice(1);

/** What passengers have to do at the counter. A night picks one topic, then can't make up its mind. */
const TOPICS = {
  shoes: [
    { memo: 'Shoes off', was: 'no shoes on', line: [['Off? Last week I got yelled at for off.', { face: 'worry' }]], act: () => { stage.shoes = 2; } },
    { memo: 'Shoes on', was: 'both shoes on', line: [['On? I took them off in the parking lot. To save time.', { face: 'worry' }]], act: () => { stage.shoes = 0; } },
    { memo: 'One shoe', was: 'the wrong number of shoes on', line: [['One. Okay. Does it matter which one?', { face: 'wide' }]], act: () => { stage.shoes = 1; } }],
  arms: [
    { memo: 'Arms up', was: 'both arms up', line: [['Up? Like this? For how long?', { face: 'worry' }]], act: p => { p.g.up = 1; } },
    { memo: 'Arms down', was: 'both arms down', line: [['Down. Got it. They were down. I’ll keep doing that.', { face: 'ok' }]], act: p => { p.g.up = 0; } },
    { memo: 'One arm up', was: 'the wrong number of arms up', line: [['I feel like I’m about to ask a question.', { face: 'worry' }]], act: p => { p.g.up = 2; } }],
  smile: [
    { memo: 'Smile', was: 'a big smile', line: [['Is this enough? I can do more teeth.', { face: 'happy' }]], act: p => { p.g.face = 'happy'; } },
    { memo: 'No smiling', was: 'no smile at all', line: [['That’s fine. I wasn’t going to.', { face: 'mad' }]], act: p => { p.g.face = 'mad'; } },
    { memo: 'Smile a little', was: 'the wrong amount of smile', line: [['Like I’ve heard a joke, but at work?', { face: 'ok' }]], act: p => { p.g.face = 'ok'; } }],
  voice: [
    { memo: 'Whisper', was: 'a very quiet voice', line: [['...is this quiet enough? I can go lower.', { face: 'wide' }]], act: p => { p.g.face = 'wide'; } },
    { memo: 'Speak up', was: 'a very loud voice', line: [['LIKE THIS? AM I DOING IT? I CAN’T HEAR ANYTHING ELSE!', { face: 'happy' }]], act: p => { p.g.face = 'happy'; } },
    { memo: 'Medium voice', was: 'the wrong amount of voice', line: [['Is this medium? I feel like I’m ordering soup.', { face: 'worry' }]], act: p => { p.g.face = 'worry'; } }],
};
/** What has to go in a gray tray. ids are the things in people's bags it covers. */
const TRAYS = [
  { text: 'anything with a plug', short: 'HAS A PLUG', ids: ['laptop', 'dryer'] }, { text: 'anything they packed more than two of', short: 'MORE THAN TWO OF', ids: ['shirts', 'dresses', 'rock', 'rock2', 'rock3'] }, { text: 'anything somebody said', short: 'SOMEBODY SAID IT', ids: ['dad', 'door'] },
  { text: 'anything you could wear', short: 'YOU CAN WEAR IT', ids: ['shirts', 'dresses', 'shoes'] }, { text: 'anything you could drink', short: 'YOU CAN DRINK IT', ids: ['tears', 'juice'] }, { text: 'anything prickly', short: 'IT’S PRICKLY', ids: ['groom'] }, { text: 'anything on paper', short: 'IT’S ON PAPER', ids: ['speech'] },
  { text: 'rocks. Rocks are liquids tonight', short: 'IT’S A ROCK', ids: ['rock', 'rock2', 'rock3'] }, { text: 'anything from before 1990', short: 'BEFORE 1990', ids: ['dad'] }, { text: 'anything from a kitchen', short: 'FROM A KITCHEN', ids: ['pan'] }, { text: 'toys', short: 'IT’S A TOY', ids: ['duck', 'teddy'] },
];
/** One small extra thing per bag, so no two nights pack the same. */
const EXTRA = {
  doug: [{ id: 'duck', art: 'duck', name: 'A rubber duck', w: .3, asks: [{ say: ['It was in the bag when I bought the bag.', ['I didn’t want to split them up.', { face: 'happy' }]] }] }, { id: 'umbrella', art: 'umbrella', name: 'An umbrella', w: .6, asks: [{ say: [['It’s for the weather.', { face: 'ok' }], ['I don’t trust the weather.', { face: 'worry' }]] }] }, { id: 'pan', art: 'pan', name: 'A frying pan', w: .8, asks: [{ say: [['Hotels don’t have one. I’ve asked. I’ve asked a lot of them.', { face: 'mad' }]] }] }],
  dee: [{ id: 'shoes', art: 'shoes', name: 'Shoes, dyed to match', w: .5, asks: [{ say: [['They were white. They were mine.', { face: 'sad' }], ['They’re “coral” now.', { face: 'mad' }]] }] }, { id: 'dryer', art: 'dryer', name: 'A hair dryer', w: .6, asks: [{ say: [['It’s for the hair. The hair’s a two-day job.', { face: 'ok' }]] }] }, { id: 'duck', art: 'duck', name: 'A rubber duck', w: .3, asks: [{ say: [['It’s from the bachelorette party.', { face: 'happy' }], ['Please don’t squeeze it.', { face: 'wide' }]] }] }],
  otis: [{ id: 'teddy', art: 'teddy', name: 'A bear', w: .4, asks: [{ say: [['He’s not mine. I’m just holding him.', { face: 'ok' }], ['For about four years.', { face: 'worry' }]] }] }, { id: 'umbrella', art: 'umbrella', name: 'A sword', w: .6, asks: [{ say: [['It’s a sword.', { face: 'ok' }], ['It turns into an umbrella if it rains.', { face: 'happy' }]] }] }, { id: 'duck', art: 'duck', name: 'A rubber duck', w: .3, asks: [{ say: [['That’s Captain Kevin.', { face: 'happy' }], ['He’s a duck, but he’s also a captain.', { face: 'ok' }]] }] }],
};
const OWN = { doug: ['laptop', 'shirts', 'dad'], dee: ['dresses', 'tears', 'groom', 'speech'], otis: ['rock', 'rock2', 'rock3', 'juice', 'door'] }, WHO = ['doug', 'dee', 'otis'];
const TAIL = ['It has always been this.', 'Please don’t mention the last memo.', 'This is final.', 'The last memo was a test. Everybody failed.', 'I hope that clears it up.'];
const EXTRAS = ['The carpet is staying. Stop asking.', 'Somebody is feeding the beagle. Stop. Or tell me what she likes.', 'Lane 2 is open. Do not tell anyone Lane 2 is open.', 'The word “cozy” is banned in the break room.', 'Whoever drew a face on the scanner: he’s called Martin now.', 'If a passenger claps, do not clap back.', 'Tuesday is canceled.', 'Belts are fine. I’ve got no problem with belts.', 'The dog is not to be petted. I know who’s doing it.', 'We’re out of pink paper. Please make fewer mistakes.', 'The lost and found is lost.', 'Snow globes are weather. Treat them as weather.'];
const TANNOY = ['Please keep your feelings with you at all times.', 'Unattended feelings will be removed.', 'Would the owner of a small grudge please come to Gate 12.', 'Lane 2 is now open. Lane 2 is now closed.', 'If you see something, say something nice.', 'Would whoever left a sigh at Gate 3 please come and finish it.', 'Your flight is on time. We’re as surprised as you are.', 'The line is now a circle. Please keep moving.', 'Would the person humming please finish the song.', 'Gate 9 has moved. It would not say why.', 'Smoking is not permitted. Sulking is permitted at Gate 6.'];

let count = 1; try { count = +localStorage.getItem('eb.night') || 1; } catch {} export const nightNo = count; export const nextNight = () => { try { localStorage.setItem('eb.night', nightNo + 1); } catch {} }; if (nightNo > 1) EB.quick = 2.4;
export function night() {
  if (S.night) return S.night; const topic = any(Object.keys(TOPICS)), calls = shuffle([0, 1, 2]), extra = {}, trays = []; for (const w of WHO) extra[w] = any(EXTRA[w]);
  for (const w of WHO) trays.push(any(TRAYS.filter(t => !trays.includes(t) && t.ids.some(i => i === extra[w].id || OWN[w].includes(i))))); const says = shuffle(TANNOY);
  return S.night = { topic, calls, extra, trays, notes: shuffle(EXTRAS), tail: shuffle(TAIL), says, checked: shuffle(['doug', 'dee', 'ken', 'otis']).slice(0, 2), ban: any(['duck', 'teddy', 'pan', 'umbrella']) };
}
export const announce = i => pa(night().says[i]); export const extra = (who, at) => ({ nose: 'yawn', ...night().extra[who], ...at }); export const trayRule = who => night().trays[WHO.indexOf(who)];

// ---- Paper. Everything Linda has to say comes out of a printer.
const sheet = h('div'); sheet.id = 'paper'; sheet.hidden = true; document.body.append(sheet);
function paper(cls, html, button) { return new Promise(r => { sheet.className = cls; sheet.innerHTML = `<div class="sheet" role="dialog" aria-label="${cls === 'slip' ? 'Pink slip' : 'Memo'}">${html}<button></button></div>`; sheet.hidden = false; sfx('print'); const b = $('button', sheet); b.textContent = button; b.onclick = () => { sfx('click'); sheet.hidden = true; r(); }; b.focus({ preventScroll: true }); }); }
export async function memo(who) {
  const n = night(), i = WHO.indexOf(who), call = k => TOPICS[n.topic][n.calls[k]].memo, was = (k, f) => k ? `<s>${f(k - 1)}.</s> ` : '';
  await paper('memo', `<h2>MEMO ${i + 1}<small>${['Tonight’s rules', 'Rules, corrected', 'Rules, corrected again'][i]}</small></h2><ol><li>${was(i, call)}<b>${call(i)}.</b>${i ? ' ' + n.tail[i] : ''}</li><li>${was(i, k => cap(n.trays[k].text))}Gray tray: <b>${n.trays[i].text}.</b></li><li>${n.notes[i]}</li></ol><p>Linda, Regional</p>`, ['Got it', 'Right', 'Of course'][i]);
}
export async function slip(text) { S.slips = (S.slips || 0) + 1; await paper('slip', `<h2>PINK SLIP<small>Number ${S.slips}</small></h2><p class="why"></p><p>Weighs 0.3 kg. You have to carry it.<br>Linda, Regional</p>`.replace('<p class="why"></p>', `<p class="why">${text}</p>`), any(['Fine', 'Fair enough', 'Sorry, Linda'])); }

/** Tell them what the memo said. It's fine if you can't remember. It's funnier. */
export async function call(p) {
  const n = night(), opts = TOPICS[n.topic], right = n.calls[WHO.indexOf(p.who)], face = p.g.face; EB.right = right; const a = await pick(`${p.name} is waiting to be told. What did the memo say?`, ...opts.map(o => o.memo)); idle(); opts[a].act(p); await say(p, ...opts[a].line); if (a !== right) { sfx('wrong'); await slip(`${p.name} had ${opts[a].was}. The memo said: ${opts[right].memo.toLowerCase()}.`); } return () => { p.g.up = 0; p.g.face = face; stage.shoes = 0; };
}
export async function judge(items, rule) { const left = items.filter(i => !i.gone), miss = left.find(i => rule.ids.includes(i.id) && !i.tray), odd = left.find(i => !rule.ids.includes(i.id) && i.tray); if (miss) await slip(`${miss.name0}. This was not in a gray tray.`); else if (odd) await slip(`${odd.name0}. This was in a gray tray. Nobody asked for that.`); }

// ---- Random checks. Hot, cold, and somebody's ear.
const FINDS = {
  doug: [['A very small level', ['It’s for emergencies.', { face: 'happy' }]], ['A lawn coupon from 1994', ['They might still take it.', { face: 'worry' }]], ['Grass. Every pocket', ['That’s sample grass.', { face: 'ok' }]]],
  dee: [['Rice, from four different weddings', ['I keep finding it. There was some in my tea.', { face: 'worry' }]], ['Half a bouquet', ['I caught it. I told everybody I didn’t.', { face: 'wide' }]], ['Eleven safety pins and a ham sandwich', ['You can’t have a wedding without both.', { face: 'happy' }]]],
  ken: [['A second Christmas sweater, under the first', ['That’s my backup.', { face: 'ok' }]], ['A list of safe things to talk about. It’s blank', ['I’ve got the whole flight.', { face: 'worry' }]], ['One bread roll', ['It’s for practice.', { face: 'ok' }]]],
  otis: [['Another rock', ['That’s my carry-on rock.', { face: 'happy' }]], ['A worm', ['He’s flying alone too.', { face: 'ok' }]], ['A note from Grandma. “Be nice to the dog”', ['I was going to anyway.', { face: 'happy' }]]],
}, OH = { doug: ['Me? Random? I never win anything!', { face: 'happy' }], dee: ['It’s the sleeves, isn’t it. It’s always the sleeves.', { face: 'mad' }], ken: ['It’s the ticking, isn’t it.', { face: 'worry' }], otis: ['YES.', { face: 'happy' }] };
const PLACES = [[-14, 31], [13, 33], [0, 17], [-10, 60], [10, 62], [0, 50], [-15, 70], [16, 69]], MISS = { head: ['That’s my ear.', 'That’s just my face.', 'That’s hair. It’s mine.'], body: ['That’s a rib.', 'That’s lunch.', 'That’s a button. It’s only a button.'], dog: ['That’s Janet.', 'That’s the dog. She’s cleared.'], off: ['That’s the airport.', 'That’s nobody.', 'You’re wanding the air.'] };
export async function check(p) {
  if (!night().checked.includes(p.who)) return; const first = !S.checks; S.checks = (S.checks || 0) + 1; await pa('You have been selected at random.'); await say(p, OH[p.who]); await j([first ? 'It’s completely random. One year it only picked the plant.' : 'Random again. What are the odds?', { mood: 'ok' }]);
  const [what, line] = any(FINDS[p.who]), [dx, sy] = any(PLACES), kid = CAST[p.who].kid, tx = p.x + dx, ty = 12 + Math.min(76, sy + (kid ? 13 : 0)), near = phone() ? 11 : 8, at = EB.wand = { x: p.x + 36, y: 72, tx, ty }, scene = $('#scene'); let heat = 0, last = 0, end, note = phone() ? 'Drag the wand over them. Let go where it goes wild.' : 'Wave the wand over them. Click where it goes wild.';
  panel.replaceChildren(h('div', 'what', '<b></b><small></small>'), h('div', 'meter', '<i></i>'), h('p', 'warm')); $('.what b', panel).textContent = `Random check: ${p.name}`; const small = $('.what small', panel), bar = $('.meter i', panel), warm = $('.warm', panel); small.textContent = note; const skip = h('button', 'alt', 'Skip it. Nobody’s looking'); skip.dataset.do = 'skip'; panel.append(skip);
  const move = e => { const r = air.getBoundingClientRect(); at.x = (e.clientX - r.left) / scale; at.y = (e.clientY - r.top) / scale; }, dist = () => Math.hypot(at.x - tx, at.y - ty); const done = new Promise(r => { end = r; });
  const try_ = e => { move(e); if (dist() < near) return end(true); sfx('wrong'); const off = Math.abs(at.x - p.x) > 24 || at.y < 24; small.textContent = `${p.name}: “${any(Math.abs(at.x - stage.dog.x) < 28 && at.y > 38 ? MISS.dog : off ? MISS.off : at.y < 58 + (kid ? 11 : 0) ? MISS.head : MISS.body)}”`; };
  scene.classList.add('wand'); scene.onpointermove = move; scene.onpointerdown = e => { move(e); try { scene.setPointerCapture(e.pointerId); } catch {} }; scene.onpointerup = try_; skip.onclick = () => end(false);
  EB.over = (g, n) => { const d = dist(); heat = Math.max(0, 1 - d / 58); const hot = d < near; if (n - last >= (hot ? 2 : 3 + (1 - heat) * 15)) { last = n; if (heat > .05) sfx('beep', .7 + heat * .8); } bar.style.width = heat * 100 + '%'; bar.style.background = hot ? '#d8344a' : heat > .6 ? '#f08a5a' : '#7ba4e0'; warm.textContent = hot ? 'THERE!' : heat > .75 ? 'Very warm' : heat > .5 ? 'Warm' : heat > .25 ? 'Cool' : 'Cold'; const X = Math.round(at.x), Y = Math.round(at.y), r = (q, ...a) => { g.fillStyle = q; g.fillRect(...a); }; r('#2b1822', X - 3, Y + 6, 6, 20); r('#4a3a48', X - 2, Y + 7, 4, 18); r('#2b1822', X - 7, Y - 7, 14, 14); r(hot && n % 4 < 2 ? '#ffffff' : hot ? '#ff3040' : heat > .6 ? '#ff9040' : '#ffd45c', X - 6, Y - 6, 12, 12); r('#2b1822', X - 4, Y - 4, 8, 8); r(hot ? '#ff8080' : '#6a5a66', X - 3, Y - 3, 6, 6); };
  const ok = await done; EB.over = null; scene.classList.remove('wand'); scene.onpointermove = scene.onpointerdown = scene.onpointerup = null;
  if (ok) { sfx('right'); (S.found ||= []).push(what); panel.replaceChildren(h('div', 'what', '<b></b><small>Found it.</small>')); $('b', panel).textContent = what + '.'; await sleep(500); await say(p, line); } else await j(['I’m looking.', { mood: 'stare' }], ['I’m not going to tell anyone. I’m a dog.', { mood: 'ok' }]); idle();
}
