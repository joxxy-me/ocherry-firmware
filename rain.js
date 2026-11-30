// ASCII Rain (port of the Originkit component): vertical glyph rain, ignores touch and mouse input.
window.startRain = (cv, o = {}) => {
  let { head = "#fff", trail = "#ff1f8a", gs = 8, speed = 6, tl = 14, glyphs = "ｱｲｳｴｵｶｷｸ0123456789ABCDEFｸｿﾝ" } = o;
  const ctx = cv.getContext("2d"), w = cv.width, h = cv.height, ch = [...glyphs];
  let R = 1;
  const pick = () => ch[(Math.random() * ch.length) | 0];
  const cols = Math.ceil(w / gs), rate = speed * gs, lead = tl * gs;
  const spawn = (y) => ({
    y, rate: rate * (0.75 + Math.random() * 0.5),
    burn: Math.random() < 0.35 ? Infinity : 0.75 + Math.random() * 0.25,
    a: 1, c: Array.from({ length: tl }, pick),
  });
  const rel = () => h * (0.3 + Math.random() * 0.5);
  const cs = Array.from({ length: cols }, () => ({ s: [spawn(Math.random() * h)], at: rel() }));
  let last = 0;
  const loop = (t) => {
    const dt = last ? Math.min((t - last) / 1000, 0.05) : 1 / 60; last = t;
    ctx.setTransform(R, 0, 0, R, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.font = gs + "px ui-monospace,Menlo,monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    cs.forEach((c, i) => {
      const x = i * gs + gs / 2;
      c.s.forEach((s) => {
        s.y += s.rate * dt;
        if (s.burn !== Infinity && s.y / h > s.burn) s.a -= dt * 1.5;
        if (Math.random() < 0.25) s.c[(Math.random() * tl) | 0] = pick();
        for (let j = 0; j < tl; j++) {
          const y = s.y - j * gs;
          if (y < -gs || y > h + gs) continue;
          ctx.globalAlpha = Math.max(0, Math.min(1, s.a)) * (j ? 1 - j / tl : 1);
          ctx.fillStyle = j ? trail : head;
          ctx.fillText(s.c[j], x, y);
        }
      });
      c.s = c.s.filter((s) => s.a > 0 && s.y - lead <= h);
      const n = c.s[c.s.length - 1];
      if (!n || n.y >= c.at) { c.s.push(spawn(-lead)); c.at = rel(); }
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  return { set: (c) => (trail = c), res: (r) => { R = r; cv.width = w * r; cv.height = h * r; } };
};
