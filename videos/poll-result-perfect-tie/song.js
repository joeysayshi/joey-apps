// THE SONG: an EDM bed at 120 BPM, plus one sound for every event in score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const Genre = require('./engine/audio/genres');
const Voice = require('./engine/audio/voice');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock, chordAt } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), pad = bus(), keys = bus(), fx = bus(), verb = bus(), dly = bus();

// Backing: stabs for the hook, groove from bar 2, a thinner bar for the tie joke, full on the drop.
const kicks = [];
Genre.play('edm', { clock, from: 0, to: 2, chordAt, buses: { drums, bass, pad, keys: pad }, bassline: false, kicks, gain: 0.7 });
Genre.play('edm', { clock, from: 2, to: 5, chordAt, buses: { drums, bass, pad, keys: pad }, kicks, gain: 0.8 });
Genre.play('edm', { clock, from: 5, to: 7, chordAt, buses: { drums, bass, pad, keys: pad }, bassline: false, kicks, gain: 0.6 });
Genre.play('edm', { clock, from: 7, to: 10, chordAt, buses: { drums, bass, pad, keys: pad }, kicks, gain: 0.8 });
Genre.play('edm', { clock, from: 11, to: 13, chordAt, buses: { drums, bass, pad, keys: pad }, kicks, gain: 0.95 });

for (const c of sc.chords) {
  const drop = c.t0 >= ev.drop;
  for (const n of c.notes) { const { L, R } = I.padNote(n, c.t1 - c.t0, drop ? { cutoff: 2400, attack: 0.05 } : { cutoff: 900, attack: 0.3, release: 1.2 }); pad.addStereo(L, R, c.t0, 0.06); }
}
for (const n of ['F3', 'A3', 'C4', 'E4']) { const { L, R } = I.padNote(m(n), 2.2, { cutoff: 1800, attack: 0.02, release: 1.6 }); pad.addStereo(L, R, ev.end, 0.1); }

// ---------- one sound per event ----------
for (const card of sc.titles) for (const w of card.words) {
  const p = I.pluck(m(w.n), { decay: w.big ? 0.4 : 0.2 });
  keys.addMono(p, w.t, w.big ? 0.55 : 0.4); dly.addMono(p, w.t, 0.12);
  if (w.big) fx.addMono(I.thud(70, 0.1), w.t, 0.5);
}
// option cards slide in
ev.cards.forEach((t, i) => fx.addMono(I.pop(1500 + i * 300, 4 + i), t, 0.35, i ? 0.3 : -0.3));
// the counters spin: a wood tick each 8th, rising
ev.ticks.forEach((t, i) => fx.addMono(I.woodTick(1 + i * 0.06), t, 0.35, i % 2 ? 0.25 : -0.25));
// both land on zero: a thud and a sad little bwomp
fx.addMono(I.thud(90, 0.12, 40), ev.land, 0.7);
fx.addMono(I.bwomp(), ev.land + 0.05, 0.45);
// one lonely confetti popper
fx.addMono(I.pop(700, 11), ev.pfft, 0.4);
keys.addMono(I.marimba(m('C5'), { thock: 0.05 }), ev.pfft + 0.12, 0.25);
// round two cards + the comment prompt
ev.reCards.forEach((t, i) => { fx.addMono(I.pop(1600, 12 + i), t, 0.35, i ? 0.3 : -0.3); keys.addMono(I.marimba(m(i ? 'G5' : 'E5')), t, 0.4); });
keys.addMono(I.pluck(m('C6'), { decay: 0.3 }), ev.comment, 0.35);
// the logo's tiles drop in
ev.tiles.forEach((t, i) => fx.addMono(I.thud(110 - i * 12, 0.08, 30 + i), t, 0.6));
// riser into the held breath, then the drop
fx.addMono(I.noiseSweep(ev.breath - T(10), 300, 9000, { q: 0.9, shape: (x) => x * x, pink: true }), T(10), 0.3);
fx.addMono(I.crash(18), ev.drop, 0.45, -0.1);
fx.addMono(I.subBoom(2), ev.drop, 0.7);
const glow = I.bell(2093, 1.2); fx.addMono(glow, ev.drop, 0.25); verb.addMono(glow, ev.drop, 0.25);
fx.addMono(I.pop(1600, 3), ev.pill, 0.3);
keys.addMono(I.pluck(m('G5')), ev.pill, 0.35);
keys.addMono(I.pluck(m('C6'), { decay: 0.3 }), ev.follow, 0.3);

// ---------- voices ----------
const vo = Voice.speak(sc.VO.map((l) => ({ at: l.at, text: l.text, who: l.who, voice: l.who === 'you' ? process.env.VOICE_YOU : process.env.VOICE_JOEY, gain: l.who === 'you' ? 0.9 : 1 })), { out: path.join(__dirname, 'out'), length: DURATION });

// ---------- mix ----------
MIX.sidechain([pad, bass], kicks, { depth: 0.45 });
const stems = { drums, bass, pad, keys, fx, verb: reverb(verb, { room: 0.82, damp: 0.35 }), dly: pingpong(dly, BEAT * 0.75, 0.32, 4000) };
MIX.duck(Object.values(stems), vo.bus, { depth: 0.55 });
stems.voice = vo.bus;
const GAIN = { voice: 1.7, drums: 0.7, bass: 0.7, pad: 1.6, keys: 1.0, fx: 0.9, verb: 1, dly: 1 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 24);
MIX.gate(mix, ev.breath, ev.drop);
MIX.fadeOut(mix, DURATION - 1.4, DURATION);
const M = MIX.master(mix, 0.8, undefined, { lufs: parseFloat(process.env.LUFS || '-14') });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s, ${M.lufs !== undefined ? M.lufs.toFixed(1) + ' LUFS' : ''})`);
