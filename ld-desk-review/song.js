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

// Backing: stabs only for the hook, the groove from bar 2, everything on the drop.
const kicks = [];
Genre.play('edm', { clock, from: 0, to: 2, chordAt, buses: { drums, bass, pad, keys: pad }, bassline: false, kicks, gain: 0.7 });
Genre.play('edm', { clock, from: 2, to: 10, chordAt, buses: { drums, bass, pad, keys: pad }, kicks, gain: 0.8 });
Genre.play('edm', { clock, from: 10, to: 11, chordAt, buses: { drums, bass, pad, keys: pad }, bassline: false, kicks, gain: 0.7 });
Genre.play('edm', { clock, from: 11, to: 13, chordAt, buses: { drums, bass, pad, keys: pad }, kicks, gain: 0.95 });

// Soft pads underneath (open on the drop)
for (const c of sc.chords) {
  const drop = c.t0 >= ev.drop;
  for (const n of c.notes) { const { L, R } = I.padNote(n, c.t1 - c.t0, drop ? { cutoff: 2400, attack: 0.05 } : { cutoff: 900, attack: 0.3, release: 1.2 }); pad.addStereo(L, R, c.t0, 0.06); }
}
for (const n of ['F3', 'A3', 'C4', 'E4']) { const { L, R } = I.padNote(m(n), 2.2, { cutoff: 1800, attack: 0.02, release: 1.6 }); pad.addStereo(L, R, ev.end, 0.1); }

// ---------- one sound per event ----------
for (const card of sc.titles) for (const w of card.words) {
  const p = I.pluck(m(w.n), { decay: w.big ? 0.4 : 0.2 });
  keys.addMono(p, w.t, w.big ? 0.55 : 0.4); dly.addMono(p, w.t, 0.12);
  if (w.big) { fx.addMono(I.thud(70, 0.1), w.t, 0.5); }
}
// tabs piling in: a click each, climbing up the scale
ev.tabAdds.forEach((a, i) => { fx.addMono(I.tvClick(), a.t, 0.25, ((i % 2) - 0.5) * 0.5); keys.addMono(I.marimba(m('A4') + [0, 2, 3, 5, 7, 8, 10, 12][i], { thock: 0.1 }), a.t, 0.3, ((i % 2) - 0.5) * 0.5); });
// 3 a.m.: a soft low bell
{ const b = I.bell(392, 0.8); fx.addMono(b, ev.moon, 0.18); verb.addMono(b, ev.moon, 0.2); }
// the paused-timer reminder pops up
fx.addMono(I.pop(1400, 9), ev.bubble, 0.45); keys.addMono(I.marimba(m('E6'), { thock: 0 }), ev.bubble, 0.3);
// each fix switching on: a click and a rising blip
ev.toggles.forEach((t, i) => { fx.addMono(I.tvClick(), t, 0.35, (i - 1) * 0.3); keys.addMono(I.marimba(m('C6') + [0, 4, 7][i], { thock: 0.1 }), t, 0.45, (i - 1) * 0.3); });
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
