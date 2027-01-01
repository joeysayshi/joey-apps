// LIFE DASHBOARD: Poll result, "A perfect tie". 9:16, EDM bed at 120 BPM, butler voice + captions.
// The single source of truth: every stamp, counter tick, landing and the drop is an event here.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const clock = makeClock({ bpm: 120, offset: 0.3 }); // 1 beat = 0.5 s, 1 bar = 2 s
  const { T, BEAT } = clock;
  const DURATION = T(14) + 0.2; // ~28.5 s

  const S = {
    hook: [0, T(2)],
    count: [T(2), T(5)],
    tie: [T(5), T(7)],
    reask: [T(7), T(10)],
    build: [T(10), T(11)],
    end: [T(11), DURATION],
  };

  const { chords, chordAt } = makeChords(clock, {
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' },
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F1' },
    C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    G: { notes: ['G3', 'B3', 'D4'], bass: 'G1' },
    Fmaj7: { notes: ['A3', 'C4', 'E4', 'F4'], bass: 'F1' },
  }, [
    [0, 0, 4, 'Am'], [1, 0, 4, 'F'], [2, 0, 4, 'C'], [3, 0, 4, 'G'],
    [4, 0, 4, 'Am'], [5, 0, 4, 'F'], [6, 0, 4, 'C'], [7, 0, 4, 'G'],
    [8, 0, 4, 'Am'], [9, 0, 4, 'F'], [10, 0, 4, 'G'], [11, 0, 4, 'C'], [12, 0, 4, 'G'], [13, 0, 4, 'Fmaj7'],
  ]);

  const W8 = (bar, beat) => T(bar, beat);
  const titles = [
    { scene: 'hook', words: [
      { w: 'The poll results', t: W8(0, 0), line: 0, n: 'E5' },
      { w: 'ARE IN', t: W8(0, 1), line: 1, big: true, n: 'C6' },
      { w: '(sort of)', t: W8(1, 0), line: 2, n: 'A5' },
    ] },
    { scene: 'count', words: [
      { w: 'You voted:', t: W8(2, 0), line: 0, n: 'E5' },
    ] },
    { scene: 'tie', words: [
      { w: 'A perfect', t: W8(5, 0), line: 0, n: 'E5' },
      { w: 'TIE', t: W8(5, 1), line: 1, big: true, n: 'C6' },
    ] },
    { scene: 'reask', words: [
      { w: 'ROUND TWO', t: W8(7, 0), line: 0, big: true, n: 'C6' },
    ] },
    { scene: 'build', words: [
      { w: 'Joey reads', t: W8(10, 0), line: 0, n: 'E5' },
      { w: 'every comment.', t: W8(10, 1), line: 1, n: 'G5' },
    ] },
  ];

  const options = [
    { n: '1', text: 'Read me bedtime stories' },
    { n: '2', text: 'Judge my outfit' },
  ];

  // the counters spin on 8ths, then both land on 0
  const ticks = [];
  for (let k = 0; k < 9; k++) ticks.push(T(2, 2) + k * BEAT / 2);
  const ev = {
    cards: [T(2, 1), T(2, 1.5)],
    ticks,
    land: T(3, 3),
    pfft: T(6, 2),
    reCards: [T(7, 2), T(7, 3)],
    comment: T(8, 1),
    tiles: [T(10, 2), T(10, 2.5), T(10, 3)],
    breath: T(10, 3.5),
    drop: T(11),
    pill: T(12, 0),
    follow: T(12, 2),
    end: T(13),
  };

  // The assistant ('joey', a calm British voice) and you ('you'). ~2.5 words a second, never over a hit.
  const VO = [
    { at: T(0, 2.4), who: 'joey', text: 'The results are in, sir.' },
    { at: T(2, 0) + 0.1, who: 'joey', text: 'Bedtime stories, or judging your outfit.' },
    { at: ev.land + 0.35, who: 'joey', text: 'Zero. And... zero.' },
    { at: T(5, 2) + 0.1, who: 'you', text: 'Nobody voted?' },
    { at: T(6, 0) + 0.1, who: 'joey', text: 'A perfect tie, sir. Democracy at its most peaceful.' },
    { at: T(8, 0) + 0.1, who: 'joey', text: 'Round two. Comment one or two.' },
    { at: T(9, 2) + 0.1, who: 'joey', text: "Joey's reading every comment, sir." },
    { at: T(11, 1), who: 'joey', text: 'Life Dashboard. Free for your Mac.' },
  ];

  const markers = {
    hookAI: { t: titles[0].words[1].t, sync: 'av' },
    land: { t: ev.land, sync: 'av' },
    tie: { t: titles[2].words[1].t, sync: 'av' },
    round: { t: titles[3].words[0].t, sync: 'v' },
    breath: ev.breath,
    drop: { t: ev.drop, sync: 'av' },
    end: ev.end,
  };

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, S, m, chords, chordAt, titles, options, ev, VO, markers };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
