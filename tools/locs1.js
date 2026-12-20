  /* ===================== Новые локации: общие помощники ===================== */
  const BMC = {}; const basic = (c, o) => o ? new T.MeshBasicMaterial(Object.assign({ color: c }, o)) : (BMC[c] || (BMC[c] = new T.MeshBasicMaterial({ color: c })));
  function roomShell(grp, RX, RZ, H, fm, wm, cm) {
    plane(grp, fm, RX * 2, RZ * 2, [0, 0, 0], [-PI / 2, 0, 0]);
    if (cm) plane(grp, cm, RX * 2, RZ * 2, [0, H, 0], [PI / 2, 0, 0]);
    if (wm) [[0, -RZ, 0, RX], [RX, 0, -PI / 2, RZ], [0, RZ, PI, RX], [-RX, 0, PI / 2, RZ]].forEach(([x, z, r, w]) => plane(grp, wm, w * 2, H, [x, H / 2, z], [0, r, 0]));
  }
  const mkLooks = o => ({
    lobby: Object.assign({ amb: 0.3, hemi: 0.36, lamp: 1.45, moon: 0, candle: 0.5, fog: [12, 34], x1: 0.9, x2: 0.7, lit: 0.9 }, o.all, o.lobby),
    day: Object.assign({ amb: 0.36, hemi: 0.44, lamp: 1.4, moon: 0.15, candle: 0.4, fog: [12, 34], x1: 0.8, x2: 0.6, lit: 1 }, o.all, o.day),
    night: Object.assign({ amb: 0.05, hemi: 0.07, lamp: 0.1, moon: 0.5, candle: 0.75, fog: [10, 28], x1: 0.55, x2: 0.25, lit: 0.18 }, o.all, o.night),
  });
  // пламя из нескольких светящихся пятен
  function fireAt(grp, list, x, y, z, s, col) {
    for (let i = 0; i < 4; i++) { const f = glowSprite(grp, [x + (i - 1.5) * 0.12 * s, y + 0.12 * s, z], 0.5 * s, i % 2 ? 0xffb040 : (col || 0xff6a1a), 0.85); f.userData = { ph: i * 1.7, base: y + 0.12 * s, s }; list.push(f); }
  }
  const fireTick = (list, t) => list.forEach(f => { const u = f.userData, s = 0.8 + Math.sin(t / 110 + u.ph) * 0.18 + Math.random() * 0.14; f.scale.set(0.5 * u.s * s, 0.8 * u.s * s, 1); f.position.y = u.base + Math.sin(t / 150 + u.ph) * 0.04 * u.s; f.material.opacity = 0.7 + Math.random() * 0.3; });
  const woodT = (c1, c2, n) => cv(256, 256, (g, w) => { g.fillStyle = c1; g.fillRect(0, 0, w, w); for (let i = 0; i < n; i++) { const x = i * w / n; g.fillStyle = `rgba(0,0,0,${0.05 + Math.random() * 0.16})`; g.fillRect(x, 0, w / n, w); g.fillStyle = c2; g.fillRect(x, 0, 2, w); for (let j = 0; j < 5; j++) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, Math.random() * w, w / n, 2); } } for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '255,220,170' : '0,0,0'},${Math.random() * 0.07})`; g.fillRect(Math.random() * w, Math.random() * w, 1.5, 20 + Math.random() * 60); } });
  const paintingT = (seed) => cv(160, 200, (g, w, h) => { const r = rng(seed); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, `hsl(${r() * 360},30%,${18 + r() * 14}%)`); gr.addColorStop(1, `hsl(${r() * 360},35%,${8 + r() * 10}%)`); g.fillStyle = gr; g.fillRect(0, 0, w, h); const sk = ['#d9b08c', '#c99a74', '#e6c4a0'][Math.floor(r() * 3)]; g.fillStyle = `hsl(${r() * 360},30%,${14 + r() * 16}%)`; g.beginPath(); g.ellipse(w / 2, h * 0.95, w * 0.42, h * 0.36, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(w / 2, h * 0.42, w * 0.17, h * 0.17, 0, 0, 7); g.fill(); g.fillRect(w / 2 - 9, h * 0.52, 18, 24); g.fillStyle = `hsl(${20 + r() * 30},${30 + r() * 30}%,${8 + r() * 30}%)`; g.beginPath(); g.ellipse(w / 2, h * 0.34, w * 0.19, h * 0.13, 0, PI, 0); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, 0, w, h); });
  function framed(grp, k, tex, gold, w, h, pos, ry) {
    plane(grp, std(0xffffff, { map: tex, roughness: 0.6 }), w, h, pos, [0, ry, 0]);
    const f = 0.07; Fr(k, pos[0], pos[2], ry, pos[1]);
    k.box(gold, w + f * 2, f, 0.05, [0, h / 2 + f / 2, -0.01]); k.box(gold, w + f * 2, f, 0.05, [0, -h / 2 - f / 2, -0.01]); k.box(gold, f, h, 0.05, [-w / 2 - f / 2, 0, -0.01]); k.box(gold, f, h, 0.05, [w / 2 + f / 2, 0, -0.01]); k.frame = null;
  }
  function chandelier(grp, k, gold, y, R, n, bulbs) {
    k.cyl(gold, 0.02, 0.02, 0.9, [0, y + 0.55, 0], null, 6); k.tor(gold, R, 0.025, 0, [0, y, 0], [PI / 2, 0, 0]); k.tor(gold, R * 0.55, 0.02, 0, [0, y + 0.22, 0], [PI / 2, 0, 0]); k.sph(gold, 0.09, [0, y - 0.06, 0]);
    for (let i = 0; i < n; i++) { const a = i / n * PI * 2, x = Math.sin(a) * R, z = Math.cos(a) * R; k.cyl(gold, 0.012, 0.012, 0.3, [x * 0.78, y + 0.11, z * 0.78], [0, -a, 0.9], 6, null, 'YXZ'); k.cyl(basic(0xfff2d0), 0.02, 0.025, 0.1, [x, y + 0.08, z], null, 8); bulbs.push(glowSprite(grp, [x, y + 0.17, z], 0.34, 0xffd9a0, 0.9)); }
  }

  /* ===================== Локация 6: казино ===================== */
  function buildCasino() {
    const grp = new T.Group(), k = new Kit(), R = rng(11), RX = 9.4, RZ = 8.6, H = 4.2;
    const carpet = rep(cv(256, 256, (g, w) => { g.fillStyle = '#4a0a14'; g.fillRect(0, 0, w, w); g.strokeStyle = '#8a6c30'; g.lineWidth = 2.5; for (let i = -1; i < 3; i++) for (let j = -1; j < 3; j++) { const x = i * 128 + 64, y = j * 128 + 64; g.beginPath(); g.moveTo(x, y - 60); g.lineTo(x + 60, y); g.lineTo(x, y + 60); g.lineTo(x - 60, y); g.closePath(); g.stroke(); g.fillStyle = '#5c0e1a'; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); g.fillStyle = '#8a6c30'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } speckle(g, w, w, 3000, 0.08); }), 10, 9);
    const wallT = rep(cv(256, 256, (g, w, h) => { g.fillStyle = '#3a0c18'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(201,162,74,.16)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = i * 64 + 32 + (j % 2) * 32, y = j * 60 + 30; g.beginPath(); g.ellipse(x, y, 9, 20, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, y, 20, 6, 0, 0, 7); g.fill(); } g.fillStyle = '#2a160c'; g.fillRect(0, h * 0.7, w, h * 0.3); g.fillStyle = '#c9a24a'; g.fillRect(0, h * 0.7, w, 4); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 3; for (let i = 0; i < 4; i++) g.strokeRect(i * 64 + 8, h * 0.75, 48, h * 0.2); }), 6, 1);
    const ceilT = rep(cv(256, 256, (g, w) => { g.fillStyle = '#1a0a0c'; g.fillRect(0, 0, w, w); g.strokeStyle = '#8a6a2a'; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, w - 20); g.strokeStyle = '#4a3214'; g.lineWidth = 3; g.strokeRect(34, 34, w - 68, w - 68); g.fillStyle = '#c9a24a'; g.beginPath(); g.arc(w / 2, w / 2, 9, 0, 7); g.fill(); }), 6, 5.5);
    roomShell(grp, RX, RZ, H, std(0xffffff, { map: carpet, roughness: 0.96 }), std(0xffffff, { map: wallT, roughness: 0.85 }), std(0xffffff, { map: ceilT, roughness: 0.9 }));
    const gold = std(0xd9b25a, { roughness: 0.3, metalness: 0.75 }), dark = std(0x141214, { roughness: 0.5 }), wood = std(0x3a1e12, { roughness: 0.4 }), felt = std(0x0f5a34, { roughness: 1 }), red = std(0x8a1020, { roughness: 0.7 }), chrome = std(0xc8ccd2, { roughness: 0.2, metalness: 0.85 }), leaf = std(0x2f6a34, { roughness: 0.8 }), pot = std(0x6a3a22, { roughness: 0.8 });
    // игровые автоматы вдоль дальней стены
    const scr = [], slotCols = [0xc0182a, 0x1a56c0, 0x7a22b0, 0x10804a, 0xd08a10, 0xc0182a, 0x1a8aa0, 0x7a22b0];
    const reelT = ['7', '♦', '★', '♣', '♥', 'BAR'].map(s => cv(128, 96, g => { g.fillStyle = '#fdf6e0'; g.fillRect(0, 0, 128, 96); g.strokeStyle = '#222'; g.lineWidth = 3; g.strokeRect(2, 2, 124, 92); g.beginPath(); g.moveTo(43, 0); g.lineTo(43, 96); g.moveTo(86, 0); g.lineTo(86, 96); g.stroke(); g.font = s === 'BAR' ? '900 22px Arial' : '900 46px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = s === '7' || s === '♥' || s === '♦' ? '#c0101a' : '#18181a'; [21, 64, 107].forEach(x => g.fillText(s, x, 50)); }));
    slotCols.forEach((c, i) => {
      const x = -6.3 + i * 1.8; Fr(k, x, -RZ + 0.5, 0);
      const body = std(c, { roughness: 0.35, metalness: 0.2 });
      k.box(body, 0.78, 1.0, 0.7, [0, 0.5, 0]); k.box(body, 0.78, 0.95, 0.5, [0, 1.47, -0.1]); k.box(dark, 0.7, 0.5, 0.06, [0, 1.42, 0.17]); k.box(chrome, 0.8, 0.06, 0.74, [0, 1.0, 0]); k.box(gold, 0.82, 0.12, 0.54, [0, 1.98, -0.1]);
      k.box(chrome, 0.5, 0.08, 0.2, [0, 0.72, 0.36]); k.box(dark, 0.4, 0.02, 0.12, [0, 0.68, 0.38]); k.cyl(chrome, 0.018, 0.018, 0.42, [0.46, 1.25, 0.1], [0.5, 0, 0], 8); k.sph(std(0xd01828, { roughness: 0.3 }), 0.055, [0.46, 1.44, 0.2]);
      [-0.2, 0, 0.2].forEach(b => k.sph(basic([0xff3040, 0xffd23f, 0x40d0ff][Math.round(b * 5) + 1]), 0.035, [b, 1.08, 0.36]));
      const m = new T.MeshBasicMaterial({ map: reelT[i % reelT.length] }); const p = new T.Mesh(new T.PlaneGeometry(0.62, 0.42), m); p.position.copy(new T.Vector3(0, 1.42, 0.205).applyMatrix4(k.frame)); grp.add(p); scr.push({ m, i });
      // табурет
      Fr(k, x, -RZ + 1.45, 0); k.cyl(red, 0.2, 0.2, 0.08, [0, 0.62, 0], null, 16); k.cyl(chrome, 0.03, 0.03, 0.6, [0, 0.3, 0], null, 8); k.cyl(chrome, 0.2, 0.22, 0.03, [0, 0.015, 0], null, 16);
    });
    // рулетка слева
    const wheelT = cv(256, 256, g => { g.translate(128, 128); for (let i = 0; i < 37; i++) { g.fillStyle = i === 0 ? '#0a8a3a' : (i % 2 ? '#b0101a' : '#141414'); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 124, i / 37 * 6.283, (i + 1) / 37 * 6.283); g.fill(); } g.fillStyle = '#5a3a1a'; g.beginPath(); g.arc(0, 0, 78, 0, 7); g.fill(); g.fillStyle = '#c9a24a'; g.beginPath(); g.arc(0, 0, 20, 0, 7); g.fill(); g.strokeStyle = '#c9a24a'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 122, 0, 7); g.stroke(); for (let i = 0; i < 4; i++) { g.rotate(PI / 2); g.fillRect(-3, 0, 6, 70); } });
    const layT = cv(256, 128, (g, w, h) => { g.fillStyle = '#0f5a34'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e8e0c0'; g.lineWidth = 2; for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) { g.fillStyle = (i + j) % 2 ? '#b0101a' : '#141414'; g.fillRect(20 + i * 18, 20 + j * 28, 18, 28); g.strokeRect(20 + i * 18, 20 + j * 28, 18, 28); } g.strokeRect(6, 6, w - 12, h - 12); });
    Fr(k, -6.6, 2.2, PI / 2);
    k.box(wood, 3.4, 0.14, 1.7, [0, 0.83, 0]); k.box(felt, 3.2, 0.02, 1.5, [0, 0.905, 0]); [[-1.5, -0.7], [1.5, -0.7], [-1.5, 0.7], [1.5, 0.7]].forEach(([x, z]) => k.cyl(wood, 0.07, 0.05, 0.78, [x, 0.39, z], null, 10)); k.box(wood, 3.2, 0.1, 1.5, [0, 0.3, 0]);
    k.cyl(wood, 0.62, 0.62, 0.12, [-0.95, 0.96, 0], null, 32); k.cyl(gold, 0.03, 0.03, 0.2, [-0.95, 1.1, 0], null, 8); k.sph(gold, 0.05, [-0.95, 1.2, 0]);
    const wheel = new T.Mesh(new T.CircleGeometry(0.58, 40), std(0xffffff, { map: wheelT, roughness: 0.35 })); wheel.rotation.x = -PI / 2; wheel.position.copy(new T.Vector3(-0.95, 1.025, 0).applyMatrix4(k.frame)); grp.add(wheel);
    const lay = plane(grp, std(0xffffff, { map: layT, roughness: 0.95 }), 1.9, 0.95, new T.Vector3(0.6, 0.92, 0).applyMatrix4(k.frame).toArray(), [-PI / 2, 0, PI / 2]);
    const chipC = [0xd01828, 0x1a56c0, 0x10804a, 0x1a1a1a, 0xe8e0d0, 0xd0a010].map(c => std(c, { roughness: 0.4 }));
    for (let i = 0; i < 14; i++) { const x = -0.2 + R() * 1.6, z = -0.55 + R() * 1.1, n = 2 + Math.floor(R() * 7), cm = chipC[Math.floor(R() * 6)]; k.cyl(cm, 0.035, 0.035, n * 0.012, [x, 0.915 + n * 0.006, z], null, 12); }
    // барная стойка справа
    Fr(k, RX - 1.2, -1.5, -PI / 2);
    k.box(wood, 5.2, 1.05, 0.7, [0, 0.525, 0]); k.box(std(0x1a1a1c, { roughness: 0.15, metalness: 0.3 }), 5.4, 0.06, 0.86, [0, 1.08, 0]); k.box(gold, 5.2, 0.04, 0.04, [0, 0.25, 0.38]);
    k.box(wood, 5.2, 2.4, 0.3, [0, 1.6, -0.95]); [1.3, 1.85, 2.4].forEach(y => k.box(std(0x241008, { roughness: 0.4 }), 5.0, 0.04, 0.34, [0, y, -0.9]));
    const mirror = std(0x8aa0b0, { roughness: 0.08, metalness: 0.9 }); k.box(mirror, 4.8, 1.5, 0.02, [0, 1.95, -0.78]);
    const glassC = [0x2a6a2a, 0x7a3a10, 0xb08a20, 0x1a3a7a, 0x8a1a2a, 0xd8d8d8].map(c => std(c, { roughness: 0.12, transparent: true, opacity: 0.82 }));
    [1.32, 1.87, 2.42].forEach(y => { for (let x = -2.3; x <= 2.3; x += 0.2) { if (R() < 0.15) continue; const gm = glassC[Math.floor(R() * 6)], hh = 0.22 + R() * 0.12; k.cyl(gm, 0.035, 0.04, hh, [x, y + hh / 2, -0.88], null, 10); k.cyl(gm, 0.014, 0.02, 0.1, [x, y + hh + 0.05, -0.88], null, 8); } });
    for (let x = -2.2; x <= 2.2; x += 1.1) { k.cyl(red, 0.19, 0.19, 0.08, [x, 0.78, 0.85], null, 16); k.cyl(chrome, 0.025, 0.025, 0.76, [x, 0.38, 0.85], null, 8); k.cyl(chrome, 0.2, 0.22, 0.03, [x, 0.015, 0.85], null, 16); }
    [-1.8, -0.6, 0.9, 2.0].forEach(x => { k.cyl(std(0xffffff, { roughness: 0.05, transparent: true, opacity: 0.35 }), 0.04, 0.03, 0.12, [x, 1.17, 0.1], null, 10); });
    k.box(gold, 0.3, 0.26, 0.28, [-2.35, 1.24, 0]); k.box(dark, 0.24, 0.1, 0.02, [-2.35, 1.28, 0.145]);
    // карточный стол для блэкджека
    Fr(k, 5.6, 5.3, -0.6);
    k.cyl(wood, 1.15, 1.15, 0.1, [0, 0.84, 0], null, 28, [1, 1, 0.62]); k.cyl(felt, 1.05, 1.05, 0.02, [0, 0.9, 0], null, 28, [1, 1, 0.6]); k.cyl(wood, 0.14, 0.3, 0.8, [0, 0.4, 0], null, 12);
    const cardM = std(0xf4f0e6, { roughness: 0.6 }), backM = std(0x8a1020, { roughness: 0.6 });
    for (let i = 0; i < 9; i++) k.box(i % 3 ? cardM : backM, 0.09, 0.002, 0.13, [-0.6 + i * 0.15, 0.915 + i * 0.0004, 0.1 + Math.sin(i) * 0.12], [0, (R() - 0.5) * 0.7, 0]);
    k.box(backM, 0.1, 0.06, 0.14, [0.75, 0.94, -0.2]);
    for (let i = 0; i < 6; i++) k.cyl(chipC[i], 0.035, 0.035, 0.07, [-0.5 + i * 0.09, 0.945, -0.35], null, 12);
    // столбики с бархатным канатом у входа
    Fr(k, 0, RZ - 1.3, 0);
    [-2.4, -1.2, 1.2, 2.4].forEach(x => { k.cyl(gold, 0.03, 0.03, 0.95, [x, 0.48, 0], null, 10); k.cyl(gold, 0.16, 0.18, 0.04, [x, 0.02, 0], null, 16); k.sph(gold, 0.06, [x, 0.98, 0]); });
    [-1.8, 1.8].forEach(x => k.tor(red, 0.62, 0.025, PI, [x, 0.92, 0], [PI, 0, 0], [1, 0.35, 1]));
    k.box(std(0x7a0f1c, { roughness: 0.95 }), 2.2, 0.01, 3.2, [0, 0.008, 0.3]);
    // двери
    Fr(k, 0, RZ - 0.04, PI); [-0.62, 0.62].forEach(x => { k.box(wood, 1.2, 2.7, 0.08, [x, 1.35, 0]); k.box(gold, 0.04, 0.5, 0.05, [x - Math.sign(x) * 0.5, 1.2, 0.06]); k.box(std(0x241008), 0.9, 1.0, 0.03, [x, 1.9, 0.045]); k.box(std(0x241008), 0.9, 0.9, 0.03, [x, 0.7, 0.045]); }); k.box(gold, 2.6, 0.12, 0.1, [0, 2.78, 0]);
    // пальмы, статуи, картины
    [[-RX + 0.7, -RZ + 0.7], [RX - 0.7, RZ - 0.7], [-RX + 0.7, RZ - 0.7], [RX - 0.7, -RZ + 0.7 + 12.2]].forEach(([x, z], qi) => { if (qi === 3) return; Fr(k, x, z, 0); k.cyl(pot, 0.3, 0.22, 0.5, [0, 0.25, 0], null, 12); k.cyl(std(0x4a3420), 0.05, 0.07, 1.3, [0, 1.1, 0], null, 8); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; k.sph(leaf, 0.5, [Math.cos(a) * 0.36, 1.78 - (i % 3) * 0.05, Math.sin(a) * 0.36], [1, 0.05, 0.22], [0, -a, -0.55], 'YXZ'); } });
    k.frame = null;
    [[-RX + 0.03, -3.4, PI / 2, 21], [-RX + 0.03, 6.0, PI / 2, 22], [RX - 0.03, 4.6, -PI / 2, 23], [-3.6, RZ - 0.03, PI, 24], [3.6, RZ - 0.03, PI, 25]].forEach(([x, z, ry, sd]) => framed(grp, k, paintingT(sd), gold, 0.9, 1.15, [x, 2.2, z], ry));
    // люстры
    const bulbs = [];
    [[-4.6, 0], [4.6, 0], [0, -4.8], [0, 4.8]].forEach(([x, z]) => { Fr(k, x, z, 0); const before = bulbs.length; chandelier(grp, k, gold, H - 1.05, 0.62, 8, bulbs); for (let i = before; i < bulbs.length; i++) { bulbs[i].position.x += x; bulbs[i].position.z += z; } });
    k.frame = null;
    // неоновые вывески
    const neon1 = basic(0xffffff, { map: label('КАЗИНО', 512, 128, { font: '900 92px Georgia', color: '#ffe9a0', glow: '#ff9a1a', blur: 26 }), transparent: true });
    plane(grp, neon1, 3.6, 0.9, [0, 3.35, -RZ + 0.05], [0, 0, 0]);
    const neon2 = basic(0xffffff, { map: label('JACKPOT 777', 512, 128, { font: '900 66px Arial', color: '#ffb0d8', glow: '#ff2a8a', blur: 22 }), transparent: true });
    plane(grp, neon2, 2.8, 0.7, [-RX + 0.05, 3.3, 1.2], [0, PI / 2, 0]);
    const neon3 = basic(0xffffff, { map: label('БАР', 256, 128, { font: '900 86px Arial', color: '#a0f0ff', glow: '#1ac8ff', blur: 22 }), transparent: true });
    plane(grp, neon3, 1.5, 0.75, [RX - 0.06, 3.5, -1.5], [0, -PI / 2, 0]);
    k.build(grp);
    return {
      group: grp, table: 'club', lampPos: [0, 3.3, 0], lampDist: 18, moonPos: [0, 5, 10],
      x1: { pos: [0, 2.6, -7.2], color: 0xffa030, dist: 10 }, x2: { pos: [7.4, 2.4, -1.5], color: 0x30c8ff, dist: 8 },
      chair: { frame: 0x2a1408, fr: 0.35, pad: 0x7a0f1c, pr: 0.8 },
      looks: mkLooks({ all: { ambC: 0xffe0c0, sky: 0xffd0a0, gnd: 0x2a0a10, lampC: 0xffd09a, candleC: 0xff9a3a, bg: 0x140608 }, day: { bg: 0x1c0a0c }, night: { bg: 0x060203, lampC: 0xff8a5a, moonC: 0x8a6aff } }),
      update(t, dt, lk, kk) {
        wheel.rotation.z -= dt * (0.5 + lk.lit);
        scr.forEach(s => { if (Math.floor(t / 420 + s.i * 1.7) % 9 === 0) { const mp = reelT[Math.floor((t / 420 + s.i * 3)) % reelT.length]; if (s.m.map !== mp) { s.m.map = mp; s.m.needsUpdate = true; } } s.m.color.setScalar(0.35 + 0.65 * lk.lit); });
        bulbs.forEach(b => { b.material.opacity += (lk.lit * 0.95 - b.material.opacity) * kk; });
        const fl = Math.random() < 0.02 ? 0.5 : 1; neon1.color.setScalar((0.5 + 0.5 * lk.lit) * fl); neon2.color.setScalar(0.75 + Math.sin(t / 300) * 0.25); neon3.color.setScalar(0.8 + Math.sin(t / 470) * 0.2);
      },
    };
  }
