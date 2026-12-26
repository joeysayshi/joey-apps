// LIFE DASHBOARD: Poll result, "A perfect tie". Every frame is a pure function of t; every hit reads its time from score.js.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { ev, clock, T, BEAT } = S;
  const { clamp, lerp, ease } = U;
  const W = G.W, H = G.H, SA = S.SAFE;
  const CX = SA.x + SA.w / 2; // centre of the safe area (the right edge is covered by buttons)
  const C = { ink: '#0A1220', ink2: '#121C2E', ink3: '#1B2740', tile: '#F2F6FA', cyan: '#40DBFF', lime: '#C8FF5A', muted: '#8A9BB4' };
  const FONT = 'LDSG';
  const since = (t, t0) => t - t0;
  const beatPulse = (t) => Math.max(0, 1 - clock.phase(t) * 4);

  // ---------- drawing helpers ----------
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
  function text(ctx, s, x, y, { size = 90, color = C.tile, weight = 700, align = 'center', alpha = 1, fam = FONT, base = 'alphabetic' } = {}) {
    if (alpha <= 0) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.font = `${weight} ${size}px ${fam}`; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base;
    ctx.fillText(s, x, y); ctx.restore();
  }
  function measure(ctx, s, size, weight = 700) { ctx.save(); ctx.font = `${weight} ${size}px ${FONT}`; const w = ctx.measureText(s).width; ctx.restore(); return w; }
  function stampScale(t, t0) { const a = since(t, t0); if (a < 0) return 0; return 1 + 0.35 * (1 - ease.outBack(clamp(a / 0.22), 2.2)); }
  function glowDot(ctx, x, y, r, { color = C.cyan, power = 1, ring = true } = {}) {
    ctx.save();
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.4);
    g.addColorStop(0, color + 'AA'); g.addColorStop(0.35, color + '44'); g.addColorStop(1, color + '00');
    ctx.globalAlpha = Math.min(1, power); ctx.fillStyle = g; ctx.fillRect(x - r * 3.4, y - r * 3.4, r * 6.8, r * 6.8);
    ctx.globalAlpha = 1;
    if (ring) { ctx.strokeStyle = color; ctx.globalAlpha = 0.45; ctx.lineWidth = r * 0.17; ctx.beginPath(); ctx.arc(x, y, r * 1.55, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1; }
    const c = ctx.createRadialGradient(x - r * 0.25, y - r * 0.3, 0, x, y, r * 1.1);
    c.addColorStop(0, '#E4FAFF'); c.addColorStop(0.5, color); c.addColorStop(1, shade(color));
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function shade(hex) { const n = parseInt(hex.slice(1), 16); const f = (v) => Math.round(v * 0.72); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }
  function logo(ctx, x, y, s, { tiles = [1, 1, 1], dot = 1, bg = true } = {}) {
    const u = s / 100;
    ctx.save(); ctx.translate(x - s / 2, y - s / 2);
    if (bg) { ctx.fillStyle = C.ink2; rr(ctx, 0, 0, s, s, 23 * u); ctx.fill(); }
    const spots = [[15, 15], [15, 54], [54, 54]];
    spots.forEach(([tx, ty], i) => {
      const k = tiles[i]; if (k <= 0) return;
      const drop = (1 - ease.outBack(clamp(k), 1.6)) * -90 * u;
      ctx.save(); ctx.globalAlpha = clamp(k * 2.5); ctx.fillStyle = C.tile; rr(ctx, tx * u, ty * u + drop, 31 * u, 31 * u, 9 * u); ctx.fill(); ctx.restore();
    });
    if (dot > 0) glowDot(ctx, 69.5 * u, 30.5 * u, 9.5 * u * Math.max(0.01, dot), { power: dot });
    ctx.restore();
  }

  // ---------- background ----------
  function background(ctx, t) {
    ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.strokeStyle = 'rgba(64,219,255,0.055)'; ctx.lineWidth = 2;
    const g = 90, off = (t * 12) % g;
    for (let x = -g + off; x < W + g; x += g) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = -g + off; y < H + g; y += g) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.restore();
    const R = U.mulberry32(7);
    for (let i = 0; i < 9; i++) {
      const s = 90 + R() * 170, x = R() * W, y0 = R() * H, sp = 14 + R() * 22;
      const y = ((y0 - t * sp) % (H + 300) + H + 300) % (H + 300) - 150;
      ctx.save(); ctx.globalAlpha = 0.035 + R() * 0.03; ctx.fillStyle = C.tile; rr(ctx, x, y, s, s, s * 0.29); ctx.fill(); ctx.restore();
    }
    const p = beatPulse(t);
    const gl = ctx.createRadialGradient(CX, H * 0.48, 0, CX, H * 0.48, 760);
    gl.addColorStop(0, `rgba(64,219,255,${0.10 + 0.05 * p})`); gl.addColorStop(1, 'rgba(64,219,255,0)');
    ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
  }

  // ---------- title cards: words stamp in on their beats ----------
  function titleCard(ctx, t, card, { top = SA.y + 150, size = 104, bigSize = 330, gap = 1.08 } = {}) {
    const lines = [];
    for (const w of card.words) (lines[w.line] = lines[w.line] || []).push(w);
    let y = top;
    lines.forEach((ws) => {
      if (!ws) return;
      const big = ws.some((w) => w.big);
      let sz = big ? bigSize : size;
      const full = ws.map((w) => w.w).join(' ');
      const fit = Math.min(1, (SA.w - 20) / measure(ctx, full, sz)); sz *= fit;
      const total = measure(ctx, full, sz);
      let x = CX - total / 2;
      y += sz * (big ? 0.92 : 1) * (y === top ? 0.75 : gap) + (big ? 10 : 0);
      ws.forEach((w, i) => {
        const word = w.w + (i < ws.length - 1 ? ' ' : '');
        const ww = measure(ctx, word, sz);
        const k = stampScale(t, w.t);
        if (k > 0) {
          const cw = measure(ctx, w.w, sz);
          ctx.save(); ctx.translate(x + cw / 2, y - sz * 0.35); ctx.scale(k, k);
          text(ctx, w.w, 0, sz * 0.35, { size: sz, color: w.big ? C.cyan : C.tile, alpha: w.big ? 1 : clamp(since(t, w.t) / 0.08) });
          ctx.restore();
        }
        x += ww;
      });
    });
    return y;
  }
  function caption(ctx, s, t, t0, y, { size = 52, color = C.muted } = {}) {
    const a = clamp(since(t, t0) / 0.3);
    if (a <= 0) return;
    text(ctx, s, CX, y + (1 - ease.outCubic(a)) * 30, { size, color, weight: 500, alpha: a });
  }
  function rings(ctx, x, y, r, t, boot = 1) {
    ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round';
    const specs = [[1.0, 0.5, 14, 0.62, 5], [1.32, -0.32, 3, 0.9, 3], [1.62, 0.18, 36, 0.4, 2]];
    specs.forEach(([k, sp, segs, fill, lw], i) => {
      const grow = clamp(boot * 3 - i * 0.6);
      if (grow <= 0) return;
      ctx.save(); ctx.rotate(t * sp + i); ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.55 - i * 0.12; ctx.lineWidth = lw;
      for (let j = 0; j < segs; j++) { const a0 = (j / segs) * Math.PI * 2, a1 = a0 + (Math.PI * 2 / segs) * fill * grow; ctx.beginPath(); ctx.arc(0, 0, r * k, a0, a1); ctx.stroke(); }
      ctx.restore();
    });
    ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.35 * clamp(boot * 2); ctx.lineWidth = 2;
    for (let j = 0; j < 60; j++) { const a = (j / 60) * Math.PI * 2 - t * 0.05; const r0 = r * 1.85, r1 = r0 + (j % 5 ? 8 : 18); ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.stroke(); }
    ctx.restore();
  }
  function mono(ctx, s, x, y, t, t0, { size = 30, color = C.cyan, align = 'center' } = {}) {
    const n = Math.floor(clamp((t - t0) / 0.6) * s.length);
    if (n <= 0) return;
    ctx.save(); ctx.font = `600 ${size}px "DejaVu Sans Mono", monospace`; ctx.fillStyle = color; ctx.textAlign = align; ctx.globalAlpha = 0.85;
    ctx.fillText(s.slice(0, n) + (n < s.length || Math.floor(t * 3) % 2 ? '' : ' _'), x, y); ctx.restore();
  }
  function hudFrame(ctx, t) {
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.5; ctx.lineWidth = 4;
    const m = 34, L = 70, x0 = m, y0 = SA.y - 70, x1 = W - m, y1 = SA.y + SA.h + 50;
    for (const [x, y, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { ctx.beginPath(); ctx.moveTo(x + dx * L, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * L); ctx.stroke(); }
    ctx.restore();
    const tc = t.toFixed(2).padStart(5, '0');
    mono(ctx, 'JOEY // ONLINE', x0 + 6, y0 - 16, t, 0.2, { size: 24, align: 'left' });
    mono(ctx, 'T+' + tc, x1 - 150, y0 - 16, t, 0.2, { size: 24, align: 'right' });
  }
  // what is said, as a caption (most people watch with the sound off). Shown until the next line starts.
  function voiceCaption(ctx, t) {
    const i = S.VO.findIndex((v, k) => {
      const next = S.VO[k + 1];
      const est = Math.max(1.4, v.text.split(' ').length * 0.42 + 0.8);
      const until = Math.min(v.at + est, next ? next.at - 0.05 : Infinity);
      return t >= v.at && t < until;
    });
    if (i < 0) return;
    const l = S.VO[i];
    const a = clamp((t - l.at) / 0.15);
    const size = 44;
    let lines = [l.text];
    if (measure(ctx, l.text, size, 500) > SA.w - 150) { const ws = l.text.split(' '); let best = 1, bd = 1e9; for (let k = 1; k < ws.length; k++) { const d = Math.abs(measure(ctx, ws.slice(0, k).join(' '), size, 500) - measure(ctx, ws.slice(k).join(' '), size, 500)); if (d < bd) { bd = d; best = k; } } lines = [ws.slice(0, best).join(' '), ws.slice(best).join(' ')]; }
    const lh = size * 1.25, bottom = SA.y + SA.h + 10;
    const tw = Math.max(...lines.map((s) => measure(ctx, s, size, 500)));
    const w = Math.min(SA.w, tw + 130), bh = lines.length * lh + 40, top = bottom - bh;
    ctx.save();
    ctx.globalAlpha = a; ctx.fillStyle = 'rgba(6,12,22,0.82)'; rr(ctx, CX - w / 2, top, w, bh, 22); ctx.fill();
    ctx.strokeStyle = l.who === 'you' ? C.tile : C.cyan; ctx.globalAlpha = a * 0.6; ctx.lineWidth = 3; rr(ctx, CX - w / 2, top, w, bh, 22); ctx.stroke();
    ctx.restore();
    if (l.who === 'joey') glowDot(ctx, CX - w / 2 + 36, top + bh / 2, 11, { ring: false, power: a });
    lines.forEach((s, k) => text(ctx, s, CX + (l.who === 'joey' ? 18 : 0), top + 20 + lh * (k + 1) - size * 0.3, { size, weight: 500, color: l.who === 'you' ? C.tile : '#CFF6FF', alpha: a }));
  }

  // ---------- scenes ----------
  function hook(ctx, t) {
    const p = beatPulse(t), boot = clamp(t / 1.2);
    const y = SA.y + 840;
    rings(ctx, CX, y, 120, t, boot);
    glowDot(ctx, CX, y, 70 * (1 + 0.1 * p) * ease.outBack(clamp(t / 0.4), 2), { power: 0.9 + 0.3 * p, ring: false });
    titleCard(ctx, t, S.titles[0], { top: SA.y + 40, size: 104, bigSize: 230 });
    mono(ctx, 'COUNTING VOTES...', CX, y + 300, t, 1.0);
  }

  // one option card: number badge, the idea, and a vote counter
  function optionCard(ctx, x, y, w, h, opt, { count = null, countK = 1, dim = 0, pulse = 0 } = {}) {
    ctx.save();
    ctx.fillStyle = C.ink3; rr(ctx, x, y, w, h, 36); ctx.fill();
    ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.35 + 0.4 * pulse; ctx.lineWidth = 4; rr(ctx, x, y, w, h, 36); ctx.stroke(); ctx.globalAlpha = 1;
    // badge
    const bx = x + 78, by = y + h / 2;
    ctx.fillStyle = C.lime; ctx.beginPath(); ctx.arc(bx, by, 48 * (1 + 0.08 * pulse), 0, Math.PI * 2); ctx.fill();
    text(ctx, opt.n, bx, by + 24, { size: 66, color: C.ink });
    // the idea (two lines if long)
    const words = opt.text.split(' ');
    const lines = opt.text.length > 16 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [opt.text];
    const maxW = w - (count === null ? 190 : 340);
    let sz = 54; for (const l of lines) sz = Math.min(sz, 54 * maxW / Math.max(maxW, measure(ctx, l, 54)));
    lines.forEach((l, i) => text(ctx, l, x + 156, by + (i - (lines.length - 1) / 2) * sz * 1.15 + sz * 0.35, { size: sz, align: 'left' }));
    // the counter
    if (count !== null) {
      ctx.save(); ctx.translate(x + w - 110, by); ctx.scale(countK, countK);
      text(ctx, String(count), 0, 52, { size: 150, color: dim ? C.muted : C.cyan });
      ctx.restore();
      text(ctx, 'votes', x + w - 110, by + 98, { size: 30, weight: 500, color: C.muted });
    }
    ctx.restore();
  }

  function count(ctx, t) {
    titleCard(ctx, t, S.titles[1], { top: SA.y + 40, size: 110 });
    const w = 860, h = 300;
    S.options.forEach((opt, i) => {
      const t0 = ev.cards[i];
      if (t < t0) return;
      const k = ease.outBack(clamp(since(t, t0) / 0.35), 1.6);
      const x = CX - w / 2 + (1 - k) * 700, y = SA.y + 260 + i * (h + 50);
      // spinning digits, then both land on zero
      let n = null, countK = 1, dim = 0;
      if (t >= ev.ticks[0] && t < ev.land) {
        const step = Math.floor(since(t, ev.ticks[0]) / (BEAT / 2));
        n = Math.floor(U.mulberry32(17 + step * 7 + i * 101)() * 99) + 1;
      } else if (t >= ev.land) { n = 0; countK = stampScale(t, ev.land); dim = 1; }
      const shake = t >= ev.land ? Math.sin(since(t, ev.land) * 60) * 10 * Math.exp(-since(t, ev.land) * 7) : 0;
      ctx.save(); ctx.globalAlpha = clamp(k * 2);
      optionCard(ctx, x + shake, y, w, h, opt, { count: n, countK, dim });
      ctx.restore();
    });
    if (t >= ev.land) {
      const a = clamp(since(t, ev.land - 0.0) / 0.3);
      mono(ctx, 'TOTAL VOTES: 0', CX, SA.y + 1000, t, ev.land + 0.3, { size: 40, color: C.lime });
      if (a > 0) { /* a hit: brief cyan flash across both cards */
        const f = Math.exp(-since(t, ev.land) * 10) * 0.35;
        if (f > 0.01) { ctx.fillStyle = `rgba(64,219,255,${f})`; ctx.fillRect(0, 0, W, H); }
      }
    }
  }

  function tie(ctx, t) {
    titleCard(ctx, t, S.titles[2], { top: SA.y + 30, size: 110, bigSize: 300 });
    // the scoreboard
    const y = SA.y + 760, a = clamp(since(t, T(5, 2)) / 0.3);
    if (a > 0) {
      ctx.save(); ctx.globalAlpha = a;
      ctx.fillStyle = C.ink3; rr(ctx, CX - 400, y - 200, 800, 330, 40); ctx.fill();
      ctx.strokeStyle = C.cyan; ctx.globalAlpha = a * 0.5; ctx.lineWidth = 4; rr(ctx, CX - 400, y - 200, 800, 330, 40); ctx.stroke();
      ctx.restore();
      const blink = Math.floor(since(t, T(5, 2)) * 2) % 2 ? 0.35 : 1;
      text(ctx, '0', CX - 210, y + 30, { size: 230, alpha: a });
      text(ctx, ':', CX, y + 10, { size: 180, color: C.cyan, alpha: a * blink });
      text(ctx, '0', CX + 210, y + 30, { size: 230, alpha: a });
      text(ctx, 'stories', CX - 210, y + 95, { size: 38, weight: 500, color: C.muted, alpha: a });
      text(ctx, 'outfit', CX + 210, y + 95, { size: 38, weight: 500, color: C.muted, alpha: a });
    }
    // one lonely confetti popper
    const px = CX + 300, py = SA.y + 1080;
    if (t >= T(5, 3)) {
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.6);
      ctx.fillStyle = C.lime; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-34, -110); ctx.lineTo(34, -110); ctx.closePath(); ctx.fill();
      ctx.fillStyle = C.ink; ctx.fillRect(-20, -70, 40, 8); ctx.fillRect(-12, -40, 24, 8);
      ctx.restore();
    }
    if (t >= ev.pfft) {
      const d = since(t, ev.pfft);
      [[-60, C.cyan], [-20, C.lime], [30, C.tile]].forEach(([dx, col], i) => {
        const x = px - 80 + dx + Math.sin(d * 4 + i) * 14 - d * 20, yy = py - 120 + Math.min(1, d * 3) * -40 + d * d * 60;
        ctx.save(); ctx.translate(x, yy); ctx.rotate(d * 3 + i); ctx.fillStyle = col; ctx.fillRect(-9, -5, 18, 10); ctx.restore();
      });
      mono(ctx, 'CELEBRATION: MODEST', CX - 120, SA.y + 1090, t, ev.pfft + 0.1, { size: 30, color: C.muted });
    }
  }

  function reask(ctx, t) {
    titleCard(ctx, t, S.titles[3], { top: SA.y + 30, size: 110, bigSize: 190 });
    const w = 860, h = 230, p = beatPulse(t);
    S.options.forEach((opt, i) => {
      const t0 = ev.reCards[i];
      if (t < t0) return;
      const k = ease.outBack(clamp(since(t, t0) / 0.35), 1.6);
      const y = SA.y + 330 + i * (h + 40);
      ctx.save(); ctx.translate(CX, y + h / 2); ctx.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k); ctx.translate(-CX, -(y + h / 2)); ctx.globalAlpha = clamp(k * 2);
      optionCard(ctx, CX - w / 2, y, w, h, opt, { pulse: t >= ev.comment ? p : 0 });
      ctx.restore();
    });
    const ck = stampScale(t, ev.comment);
    if (ck > 0) {
      const y = SA.y + 950;
      ctx.save(); ctx.translate(CX, y); ctx.scale(ck, ck);
      const pw = 760, ph = 130; ctx.fillStyle = C.lime; rr(ctx, -pw / 2, -ph / 2, pw, ph, ph / 2); ctx.fill();
      text(ctx, 'Comment 1 or 2', 0, 30, { size: 78, color: C.ink });
      ctx.restore();
      // a bouncing arrow pointing down at the comments
      const b = Math.abs(Math.sin(clock.phase(t) * Math.PI)) * 22;
      ctx.save(); ctx.translate(CX, y + 140 + b); ctx.strokeStyle = C.lime; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, 40); ctx.moveTo(-34, 8); ctx.lineTo(0, 42); ctx.lineTo(34, 8); ctx.stroke(); ctx.restore();
    }
  }

  function build(ctx, t) {
    ctx.save(); ctx.globalAlpha = 1 - clamp(since(t, ev.tiles[0] - 0.15) / 0.2); titleCard(ctx, t, S.titles[4], { top: SA.y + 520, size: 110 }); ctx.restore();
    const tiles = ev.tiles.map((t0) => clamp(since(t, t0) / 0.3));
    logo(ctx, CX, SA.y + 470, 460, { tiles, dot: 0, bg: false });
    if (t >= ev.breath) { ctx.fillStyle = 'rgba(5,8,15,0.45)'; ctx.fillRect(0, 0, W, H); }
  }

  function end(ctx, t) {
    const a = since(t, ev.drop);
    const p = beatPulse(t);
    const LS = 460, LY = SA.y + 470; const dx = CX + (69.5 - 50) * LS / 100, dy = LY + (30.5 - 50) * LS / 100;
    for (let i = 0; i < 2; i++) { const r = (a - i * 0.25) * 1400; if (r > 0 && r < 1600) { ctx.save(); ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.5 * (1 - r / 1600); ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(dx, dy, r, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); } }
    const s = LS * (1 + 0.06 * Math.exp(-a * 6) + 0.015 * p);
    logo(ctx, CX, LY, s, { tiles: [1, 1, 1], dot: ease.outBack(clamp(a / 0.25), 2.5) * (1 + 0.1 * p), bg: false });
    const w = clamp((a - 0.15) / 0.35);
    text(ctx, 'Life Dashboard', CX, SA.y + 850 + (1 - ease.outCubic(w)) * 40, { size: 112, alpha: w });
    text(ctx, 'My whole life in one Mac app.', CX, SA.y + 925, { size: 46, weight: 500, color: C.muted, alpha: clamp((a - 0.5) / 0.4), fam: FONT });
    const pk = stampScale(t, ev.pill);
    if (pk > 0) {
      ctx.save(); ctx.translate(CX, SA.y + 1035); ctx.scale(pk, pk);
      const pw = 560, ph = 86; ctx.fillStyle = C.lime; rr(ctx, -pw / 2, -ph / 2, pw, ph, ph / 2); ctx.fill();
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(-pw / 2 + 52, 0, 11, 0, Math.PI * 2); ctx.fill();
      text(ctx, 'FREE FOR MAC', 22, 14, { size: 40, color: C.ink }); ctx.restore();
    }
    caption(ctx, 'Download: link in bio', t, ev.follow, SA.y + 1140, { size: 50, color: C.tile });
    text(ctx, 'Animation of my own setup. The free download', CX, SA.y + SA.h - 48, { size: 30, weight: 500, color: '#7A8AA4', alpha: clamp((a - 1) / 0.5) });
    text(ctx, "doesn't include everything shown.", CX, SA.y + SA.h - 8, { size: 30, weight: 500, color: '#7A8AA4', alpha: clamp((a - 1) / 0.5) });
  }

  const SCENES = [[S.S.hook, hook], [S.S.count, count], [S.S.tie, tie], [S.S.reask, reask], [S.S.build, build], [S.S.end, end]];

  Studio.film({
    async init() { await Studio.loadFont(FONT, 'assets/SG-700.woff2', '700'); await Studio.loadFont(FONT, 'assets/SG-500.woff2', '500'); },
    draw(ctx, t) {
      background(ctx, t);
      const sc = SCENES.find(([[a, b]]) => t >= a && t < b) || SCENES[SCENES.length - 1];
      const a = since(t, sc[0][0]);
      const z = sc[0][0] > 0 ? 1 + 0.06 * Math.exp(-a * 9) : 1;
      ctx.save(); ctx.translate(CX, H / 2); ctx.scale(z, z); ctx.translate(-CX, -H / 2);
      sc[1](ctx, t);
      ctx.restore();
      if (sc[0][0] > 0 && a < 0.12) { ctx.fillStyle = `rgba(242,246,250,${0.25 * (1 - a / 0.12)})`; ctx.fillRect(0, 0, W, H); }
      hudFrame(ctx, t);
      if (t < ev.drop) voiceCaption(ctx, t);
      const flash = t >= ev.drop ? 0.85 * Math.exp(-since(t, ev.drop) * 9) : 0;
      if (flash > 0.01) { ctx.fillStyle = `rgba(200,245,255,${flash})`; ctx.fillRect(0, 0, W, H); }
    },
    post: { vignette: 0.3, grain: 0.03 },
    fadeOut: 1.2,
  });
})();
