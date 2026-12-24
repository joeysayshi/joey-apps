// LIFE DASHBOARD: "My AI roasted my desk" (format: the assistant reviews my desk). 9:16, ~26.5 s.
// The single source of truth: every word stamp, tab, toggle and the drop is an event here,
// and song.js plays a sound on the very same times.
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
  const DURATION = T(13) + 0.5; // ~26.8 s

  const S = {
    hook: [0, T(2)],
    tabs: [T(2), T(4)],
    late: [T(4), T(6)],
    timer: [T(6), T(8)],
    fix: [T(8), T(10)],
    build: [T(10), T(11)],
    end: [T(11), DURATION],
  };

  const { chords, chordAt } = makeChords(clock, {
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' },
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F1' },
    C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    G: { notes: ['G3', 'B3', 'D4'], bass: 'G1' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Fmaj7: { notes: ['A3', 'C4', 'E4', 'F4'], bass: 'F1' },
  }, [
    [0, 0, 4, 'Am'], [1, 0, 4, 'F'], [2, 0, 4, 'C'], [3, 0, 4, 'G'],
    [4, 0, 4, 'Am'], [5, 0, 4, 'F'], [6, 0, 4, 'Dm'], [7, 0, 4, 'G'],
    [8, 0, 4, 'C'], [9, 0, 4, 'G'], [10, 0, 4, 'G'], [11, 0, 4, 'C'], [12, 0, 4, 'Fmaj7'],
  ]);

  const W8 = (bar, beat) => T(bar, beat);
  const titles = [
    { scene: 'hook', words: [
      { w: 'My AI', t: W8(0, 0), line: 0, n: 'E5' },
      { w: 'ROASTED', t: W8(0, 1), line: 1, big: true, n: 'C6' },
      { w: 'my desk.', t: W8(1, 0), line: 2, n: 'A5' },
    ] },
    { scene: 'tabs', words: [
      { w: 'Exhibit A:', t: W8(2, 0), line: 0, n: 'E5' },
      { w: '47 TABS', t: W8(2, 1), line: 1, big: true, n: 'G5' },
    ] },
    { scene: 'late', words: [
      { w: 'Exhibit B:', t: W8(4, 0), line: 0, n: 'E5' },
      { w: '3:07 AM', t: W8(4, 1), line: 1, big: true, n: 'A5' },
    ] },
    { scene: 'timer', words: [
      { w: 'Exhibit C:', t: W8(6, 0), line: 0, n: 'F5' },
      { w: 'PAUSED', t: W8(6, 1), line: 1, big: true, n: 'D6' },
    ] },
    { scene: 'fix', words: [
      { w: 'The fix:', t: W8(8, 0), line: 0, n: 'E5' },
    ] },
    { scene: 'build', words: [
      { w: 'Desk:', t: W8(10, 0), line: 0, n: 'E5' },
      { w: 'sorted.', t: W8(10, 1), line: 1, n: 'G5' },
    ] },
  ];

  // tabs pile in on 8th notes; each add opens a few more, until 47
  const tabAdds = [];
  const tabSteps = [3, 4, 5, 5, 6, 6, 7, 11];
  { let n = 0; tabSteps.forEach((k, i) => { n += k; tabAdds.push({ t: T(2, 1.5 + i * 0.5), n }); }); }

  const ev = {
    tabAdds,
    moon: T(4, 2),
    bubble: T(7, 0),
    toggles: [T(8, 2), T(8, 3), T(9, 0)],
    tiles: [T(10, 2), T(10, 2.5), T(10, 3)],
    breath: T(10, 3.5),
    drop: T(11),
    pill: T(12, 0),
    follow: T(12, 2),
    end: T(13),
  };

  // The assistant ('joey', a calm British voice) and you ('you'). ~2.5 words a second, never over a hit.
  const VO = [
    { at: T(0, 2.4), who: 'you', text: 'Joey, rate my desk.' },
    { at: T(1, 1.6), who: 'joey', text: 'Honestly, sir?' },
    { at: T(2, 2.0), who: 'joey', text: 'Forty-seven tabs, sir. Ambitious.' },
    { at: T(4, 2.2), who: 'joey', text: 'Coding at three a.m. again, sir.' },
    { at: T(6, 2.2), who: 'joey', text: 'And a focus timer, paused since lunch.' },
    { at: T(8, 1), who: 'joey', text: 'Focus block on. Do Not Disturb, too.' },
    { at: T(10, 0.6), who: 'you', text: 'Thanks, Joey.' },
    { at: T(11, 0.5), who: 'joey', text: 'Life Dashboard. Free for your Mac.' },
  ];

  const fixes = [
    { name: 'Focus block', on: '25 min · started', off: 'Off', kind: 'timer' },
    { name: 'Do Not Disturb', on: 'On', off: 'Off', kind: 'moon' },
    { name: 'Habit: in bed by 11', on: 'Streak saved', off: 'Not yet', kind: 'check' },
  ];

  const markers = {
    hookAI: { t: titles[0].words[1].t, sync: 'av' },
    tabs: { t: titles[1].words[1].t, sync: 'v' },
    bubble: { t: ev.bubble, sync: 'v' },
    toggle1: { t: ev.toggles[0], sync: 'v' },
    breath: ev.breath,
    drop: { t: ev.drop, sync: 'av' },
    end: ev.end,
  };

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, S, m, chords, chordAt, titles, ev, fixes, VO, markers };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
