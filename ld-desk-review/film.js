// LIFE DASHBOARD: "My AI roasted my desk". Every frame is a pure function of t; every hit reads its time from score.js.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { ev, clock, T } = S;
  const { clamp, ease } = U;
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
  function titleCard(ctx, t, card, { top = SA.y + 40, size = 96, bigSize = 200, gap = 1.08 } = {}) {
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
  function mono(ctx, s, x, y, t, t0, { size = 30, color = C.cyan, align = 'center' } = {}) {
    const n = Math.floor(clamp((t - t0) / 0.6) * s.length);
    if (n <= 0) return;
    ctx.save(); ctx.font = `600 ${size}px "DejaVu Sans Mono", monospace`; ctx.fillStyle = color; ctx.textAlign = align; ctx.globalAlpha = 0.85;
    ctx.fillText(s.slice(0, n) + (n < s.length || Math.floor(t * 3) % 2 ? '' : ' _'), x, y); ctx.restore();
  }

  // ---------- HUD ----------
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
  function hudFrame(ctx, t) {
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.5; ctx.lineWidth = 4;
    const m = 34, L = 70, x0 = m, y0 = SA.y - 70, x1 = W - m, y1 = SA.y + SA.h + 50;
    for (const [x, y, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { ctx.beginPath(); ctx.moveTo(x + dx * L, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * L); ctx.stroke(); }
    ctx.restore();
    const tc = t.toFixed(2).padStart(5, '0');
    mono(ctx, 'JOEY // DESK REVIEW', x0 + 6, y0 - 16, t, 0.2, { size: 24, align: 'left' });
    mono(ctx, 'T+' + tc, x1 - 150, y0 - 16, t, 0.2, { size: 24, align: 'right' });
  }
  // what is said, as a caption (most people watch with the sound off)
  function voiceCaption(ctx, t, from = 0, to = Infinity) {
    const i = S.VO.findIndex((v, k) => {
      const next = S.VO[k + 1] ? S.VO[k + 1].at : Infinity;
      const until = Math.min(next - 0.05, to, v.at + v.text.split(' ').length * 0.55 + 0.9);
      return v.at >= from - 0.01 && t >= v.at && t < until;
    });
    if (i < 0) return;
    const l = S.VO[i];
    const a = clamp((t - l.at) / 0.15);
    const y = SA.y + SA.h - 30, size = l.text.length > 34 ? 40 : 46;
    ctx.save(); ctx.font = `500 ${size}px ${FONT}`;
    const w = Math.min(SA.w, ctx.measureText(l.text).width + 120);
    ctx.globalAlpha = a; ctx.fillStyle = 'rgba(6,12,22,0.82)'; rr(ctx, CX - w / 2, y - size - 20, w, size + 44, 22); ctx.fill();
    ctx.strokeStyle = l.who === 'you' ? C.tile : C.cyan; ctx.globalAlpha = a * 0.6; ctx.lineWidth = 3; rr(ctx, CX - w / 2, y - size - 20, w, size + 44, 22); ctx.stroke();
    ctx.restore();
    if (l.who === 'joey') glowDot(ctx, CX - w / 2 + 34, y - size / 2 + 2, 11, { ring: false, power: a });
    text(ctx, l.text, CX + (l.who === 'joey' ? 16 : 0), y, { size, weight: 500, color: l.who === 'you' ? C.tile : '#CFF6FF', alpha: a });
  }

  function monitor(ctx, x, y, w, h, t, t0) {
    ctx.fillStyle = '#2A3550'; rr(ctx, x + w / 2 - 50, y + h, 100, 70, 10); ctx.fill(); rr(ctx, x + w / 2 - 140, y + h + 60, 280, 22, 11); ctx.fill();
    ctx.fillStyle = '#C9D2DE'; rr(ctx, x - 14, y - 14, w + 28, h + 28, 26); ctx.fill();
    ctx.save(); rr(ctx, x, y, w, h, 14); ctx.clip();
    ctx.fillStyle = C.ink2; ctx.fillRect(x, y, w, h);
    const R = U.mulberry32(3), lines = 10, shown = Math.floor(clamp(since(t, t0) / 1.4) * lines) + 2;
    for (let i = 0; i < Math.min(lines, shown); i++) {
      let lx = x + 34 + (R() < 0.4 ? 40 : 0); const ly = y + 34 + i * 34;
      const segs = 1 + Math.floor(R() * 3);
      for (let s = 0; s < segs; s++) { const lw = 40 + R() * 130; ctx.fillStyle = ['#40DBFF', '#C8FF5A', '#FF8FB1', '#8A9BB4', '#F2F6FA'][Math.floor(R() * 5)]; ctx.globalAlpha = 0.8; rr(ctx, lx, ly, lw, 16, 8); ctx.fill(); lx += lw + 14; }
    }
    ctx.restore();
  }

  // ---------- scenes ----------
  function hook(ctx, t) {
    const p = beatPulse(t), boot = clamp(t / 1.2);
    const y = SA.y + 790;
    rings(ctx, CX, y, 110, t, boot);
    glowDot(ctx, CX, y, 64 * (1 + 0.1 * p) * ease.outBack(clamp(t / 0.4), 2), { power: 0.9 + 0.3 * p, ring: false });
    titleCard(ctx, t, S.titles[0], { size: 112, bigSize: 230 });
    mono(ctx, 'SCANNING DESK...', CX, y + 270, t, 1.0);
  }

  function tabs(ctx, t) {
    titleCard(ctx, t, S.titles[1]);
    const add = [...ev.tabAdds].reverse().find((a) => t >= a.t);
    const n = add ? add.n : 1;
    const bx = SA.x + 10, by = SA.y + 470, bw = SA.w - 20, bh = 560;
    // browser window
    ctx.fillStyle = '#16213A'; rr(ctx, bx, by, bw, bh, 26); ctx.fill();
    ctx.strokeStyle = '#2A3A60'; ctx.lineWidth = 4; rr(ctx, bx, by, bw, bh, 26); ctx.stroke();
    for (let i = 0; i < 3; i++) { ctx.fillStyle = ['#FF6B6B', '#FFC24B', '#58D68D'][i]; ctx.beginPath(); ctx.arc(bx + 40 + i * 34, by + 38, 11, 0, Math.PI * 2); ctx.fill(); }
    // the tab strip: tabs squash thinner as they pile in
    const sx = bx + 150, sw = bw - 170, tw = sw / n;
    for (let i = 0; i < n; i++) {
      const born = ev.tabAdds.find((a) => a.n > i);
      const pop = born ? 1 + 0.4 * Math.exp(-Math.max(0, since(t, born.t)) * 10) : 1;
      ctx.save(); ctx.fillStyle = i === n - 1 ? '#2E4470' : '#22304F';
      rr(ctx, sx + i * tw + 1, by + 16 - (pop - 1) * 20, Math.max(2, tw - 3), 44 * pop, Math.min(10, tw / 3)); ctx.fill();
      if (tw > 34) { ctx.fillStyle = C.cyan; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.arc(sx + i * tw + 16, by + 38, 6, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    // address bar + page
    ctx.fillStyle = '#0E1729'; rr(ctx, bx + 24, by + 80, bw - 48, 50, 25); ctx.fill();
    ctx.fillStyle = 'rgba(138,155,180,0.5)'; rr(ctx, bx + 54, by + 100, 260, 12, 6); ctx.fill();
    const R = U.mulberry32(5);
    for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(242,246,250,0.12)'; rr(ctx, bx + 40, by + 170 + i * 44, 200 + R() * (bw - 320), 18, 9); ctx.fill(); }
    // the counter
    const k = add ? stampScale(t, add.t) : 1;
    ctx.save(); ctx.translate(CX, by + bh - 70); ctx.scale(k, k);
    text(ctx, `${n} tab${n === 1 ? "" : "s"} open`, 0, 0, { size: 64, color: n >= 47 ? C.lime : C.tile }); ctx.restore();
  }

  function late(ctx, t) {
    titleCard(ctx, t, S.titles[2]);
    // the moon rises on its beat
    const mk = clamp(since(t, ev.moon) / 0.4);
    if (mk > 0) {
      const mx = SA.x + SA.w - 110, my = SA.y + 500 - ease.outBack(mk, 1.6) * 40;
      ctx.save(); ctx.globalAlpha = mk; ctx.fillStyle = '#FFE9A8'; ctx.beginPath(); ctx.arc(mx, my, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(mx + 24, my - 16, 48, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      [[SA.x + 70, SA.y + 470], [SA.x + 180, SA.y + 540], [SA.x + 620, SA.y + 450]].forEach(([sx, sy], i) => { ctx.save(); ctx.globalAlpha = mk * (0.5 + 0.5 * Math.sin(t * 3 + i * 2)); ctx.fillStyle = C.tile; ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2); ctx.fill(); ctx.restore(); });
    }
    monitor(ctx, CX - 340, SA.y + 610, 680, 400, t, S.S.late[0]);
    mono(ctx, 'COMMITS AFTER MIDNIGHT: MANY', CX, SA.y + 1150, t, S.S.late[0] + 0.6, { size: 28 });
  }

  function timer(ctx, t) {
    titleCard(ctx, t, S.titles[3]);
    const cx = CX, cy = SA.y + 700, r = 170;
    // a focus timer, frozen
    ctx.save(); ctx.lineWidth = 22; ctx.lineCap = 'round';
    ctx.strokeStyle = C.ink3; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.55 + 0.35 * (Math.floor(t * 2) % 2); ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.38); ctx.stroke();
    ctx.restore();
    text(ctx, '15:32', cx, cy + 20, { size: 96 });
    text(ctx, 'FOCUS', cx, cy - 62, { size: 34, color: C.muted, weight: 500 });
    // pause badge
    ctx.fillStyle = C.ink3; rr(ctx, cx - 100, cy + 60, 200, 56, 28); ctx.fill();
    ctx.fillStyle = C.lime; ctx.fillRect(cx - 72, cy + 74, 9, 28); ctx.fillRect(cx - 57, cy + 74, 9, 28);
    text(ctx, 'Paused', cx - 30, cy + 98, { size: 30, color: C.lime, weight: 500, align: 'left' });
    // the paused-timer reminder pops in
    const k = since(t, ev.bubble);
    if (k >= 0) {
      const s = 1 + 0.08 * Math.exp(-k * 12);
      const bw = SA.w - 40, bh = 190, bx = SA.x + 20, by = SA.y + 940;
      ctx.save(); ctx.translate(bx + bw / 2, by + bh / 2); ctx.scale(s, s); ctx.translate(-bw / 2, -bh / 2);
      ctx.fillStyle = C.tile; rr(ctx, 0, 0, bw, bh, 40); ctx.fill();
      glowDot(ctx, 70, bh / 2, 26, { ring: false });
      text(ctx, 'Timer still paused, sir.', 128, 84, { size: 48, align: 'left', color: C.ink });
      text(ctx, 'Shall we pick it back up?', 128, 142, { size: 42, align: 'left', color: '#3A4A66', weight: 500 });
      ctx.restore();
    }
  }

  function fixIcon(ctx, kind, x, y, on) {
    ctx.save(); ctx.translate(x, y); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const col = on ? C.ink : C.muted; ctx.strokeStyle = col; ctx.fillStyle = col;
    if (kind === 'timer') { ctx.beginPath(); ctx.arc(0, 4, 30, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 4); ctx.lineTo(0, -14); ctx.moveTo(0, 4); ctx.lineTo(14, 12); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-8, -32); ctx.lineTo(8, -32); ctx.stroke(); }
    else if (kind === 'moon') { ctx.beginPath(); ctx.arc(0, 0, 30, 0.6, Math.PI * 2 - 0.6 + 0.0001, false); ctx.arc(14, -10, 24, Math.PI * 2 - 0.9, 0.9, true); ctx.closePath(); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(-24, 2); ctx.lineTo(-6, 20); ctx.lineTo(26, -18); ctx.stroke(); }
    ctx.restore();
  }
  function fix(ctx, t) {
    titleCard(ctx, t, S.titles[4]);
    const tw = SA.w - 40, th = 190, gap = 34, x = SA.x + 20, y0 = SA.y + 300;
    S.fixes.forEach((d, i) => {
      const y = y0 + i * (th + gap);
      const tOn = ev.toggles[i], on = t >= tOn;
      const pop = on ? 1 + 0.06 * Math.exp(-since(t, tOn) * 10) : 1;
      ctx.save(); ctx.translate(x + tw / 2, y + th / 2); ctx.scale(pop, pop); ctx.translate(-tw / 2, -th / 2);
      if (on) { ctx.save(); ctx.shadowColor = C.lime; ctx.shadowBlur = 50 * Math.exp(-since(t, tOn) * 3) + 18; ctx.fillStyle = C.lime; rr(ctx, 0, 0, tw, th, 40); ctx.fill(); ctx.restore(); }
      else { ctx.fillStyle = C.ink3; rr(ctx, 0, 0, tw, th, 40); ctx.fill(); }
      fixIcon(ctx, d.kind, 80, th / 2, on);
      text(ctx, d.name, 150, 88, { size: 50, align: 'left', color: on ? C.ink : C.tile });
      text(ctx, on ? d.on : d.off, 150, 140, { size: 38, align: 'left', weight: 500, color: on ? C.ink : C.muted });
      ctx.fillStyle = on ? C.ink : '#2D3B58'; rr(ctx, tw - 130, th / 2 - 25, 90, 50, 25); ctx.fill();
      ctx.fillStyle = on ? C.lime : C.muted; ctx.beginPath(); ctx.arc(tw - 130 + (on ? 65 : 25), th / 2, 18, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
  }

  function build(ctx, t) {
    ctx.save(); ctx.globalAlpha = 1 - clamp(since(t, ev.tiles[0] - 0.15) / 0.2); titleCard(ctx, t, S.titles[5], { top: SA.y + 480, size: 130 }); ctx.restore();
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
    text(ctx, 'Your whole day in one Mac app.', CX, SA.y + 925, { size: 46, weight: 500, color: C.muted, alpha: clamp((a - 0.5) / 0.4) });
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

  const SCENES = [[S.S.hook, hook], [S.S.tabs, tabs], [S.S.late, late], [S.S.timer, timer], [S.S.fix, fix], [S.S.build, build], [S.S.end, end]];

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
      if (t < ev.drop) voiceCaption(ctx, t, sc[0][0], sc[0][1]);
      const flash = t >= ev.drop ? 0.85 * Math.exp(-since(t, ev.drop) * 9) : 0;
      if (flash > 0.01) { ctx.fillStyle = `rgba(200,245,255,${flash})`; ctx.fillRect(0, 0, W, H); }
    },
    post: { vignette: 0.3, grain: 0.03 },
    fadeOut: 1.2,
  });
})();
