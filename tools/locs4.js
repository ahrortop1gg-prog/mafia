
  /* ===================== Локация 11: особняк ===================== */
  function buildMansion() {
    const grp = new T.Group(), k = new Kit(), R = rng(201), RX = 9.2, RZ = 8.4, H = 4.8;
    const parquet = rep(cv(256, 256, (g, w) => { g.fillStyle = '#5a3a1e'; g.fillRect(0, 0, w, w); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const v = (i + j) % 2; g.fillStyle = `hsl(28,${40 + Math.random() * 14}%,${(v ? 20 : 26) + Math.random() * 6}%)`; g.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); g.strokeStyle = 'rgba(0,0,0,.18)'; for (let q = 0; q < 3; q++) { g.beginPath(); if (v) { g.moveTo(i * 32 + 4 + q * 10, j * 32); g.lineTo(i * 32 + 4 + q * 10, j * 32 + 32); } else { g.moveTo(i * 32, j * 32 + 4 + q * 10); g.lineTo(i * 32 + 32, j * 32 + 4 + q * 10); } g.stroke(); } } }), 5, 4.6);
    const wallT = rep(cv(256, 256, (g, w, h) => { g.fillStyle = '#1f3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(201,162,74,.28)'; g.lineWidth = 2; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = i * 64 + 32 + (j % 2) * 32, y = j * 58 + 30; g.beginPath(); g.moveTo(x, y - 22); g.bezierCurveTo(x + 22, y - 10, x + 22, y + 10, x, y + 22); g.bezierCurveTo(x - 22, y + 10, x - 22, y - 10, x, y - 22); g.stroke(); g.beginPath(); g.arc(x, y, 4, 0, 7); g.stroke(); } g.fillStyle = '#3a2012'; g.fillRect(0, h * 0.68, w, h * 0.32); g.fillStyle = '#5a3418'; g.fillRect(0, h * 0.68, w, 6); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 3; for (let i = 0; i < 4; i++) g.strokeRect(i * 64 + 7, h * 0.73, 50, h * 0.22); }), 6, 1);
    const ceilT = rep(cv(256, 256, (g, w) => { g.fillStyle = '#e8e0cc'; g.fillRect(0, 0, w, w); g.strokeStyle = '#b8ac90'; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, w - 16); g.lineWidth = 3; g.strokeRect(30, 30, w - 60, w - 60); g.beginPath(); g.arc(w / 2, w / 2, 40, 0, 7); g.stroke(); speckle(g, w, w, 1500, 0.05); }), 4, 4);
    roomShell(grp, RX, RZ, H, std(0xffffff, { map: parquet, roughness: 0.35 }), std(0xffffff, { map: wallT, roughness: 0.85 }), std(0xffffff, { map: ceilT, roughness: 0.9, color: 0xa8a090 }));
    const wood = std(0x3a2012, { roughness: 0.4 }), woodD = std(0x1e0e06, { roughness: 0.45 }), gold = std(0xd0aa52, { roughness: 0.28, metalness: 0.78 }), marble = std(0xd8d2c6, { roughness: 0.3 }), black = std(0x0c0a0a, { roughness: 0.25 }), steel = std(0x9aa2aa, { roughness: 0.3, metalness: 0.85 }), velvet = std(0x6a1020, { roughness: 0.95 }), ivory = std(0xf0ead8, { roughness: 0.4 }), dark = std(0x080606, { roughness: 0.9 });
    // мраморный камин
    Fr(k, 0, -RZ + 0.3, 0);
    k.box(marble, 3.2, 0.2, 0.9, [0, 0.1, 0.25]); [-1.25, 1.25].forEach(s => { k.box(marble, 0.5, 1.9, 0.6, [s, 1.05, 0.05]); k.cyl(marble, 0.16, 0.16, 1.5, [s, 1.0, 0.4], null, 12); k.box(marble, 0.44, 0.12, 0.44, [s, 1.8, 0.4]); k.box(marble, 0.44, 0.12, 0.44, [s, 0.26, 0.4]); });
    k.box(marble, 3.4, 0.3, 0.8, [0, 2.1, 0.12]); k.box(marble, 3.7, 0.1, 0.95, [0, 2.3, 0.15]); k.box(dark, 2.0, 1.8, 0.4, [0, 1.05, -0.02]); k.box(marble, 2.6, 2.3, 0.3, [0, 3.55, -0.08]);
    [-0.5, -0.1, 0.3, 0.6].forEach((x, i) => k.cyl(std(0x24140a, { roughness: 0.95 }), 0.08, 0.08, 1.0, [x * 0.9, 0.34 + (i % 2) * 0.1, 0.15], [0, 0.4 * (i - 1.5), PI / 2], 8)); k.box(black, 1.6, 0.06, 0.5, [0, 0.23, 0.2]);
    [-1.3, 1.3].forEach(s => { k.cyl(gold, 0.06, 0.09, 0.06, [s, 2.38, 0.3], null, 10); k.cyl(gold, 0.02, 0.02, 0.4, [s, 2.6, 0.3], null, 6); [-0.14, 0, 0.14].forEach(o => k.cyl(ivory, 0.016, 0.016, 0.16, [s + o, 2.86, 0.3], null, 6)); k.box(gold, 0.34, 0.02, 0.03, [s, 2.78, 0.3]); });
    k.box(woodD, 0.44, 0.5, 0.18, [0, 2.6, 0.3]); k.cyl(ivory, 0.15, 0.15, 0.02, [0, 2.66, 0.4], [PI / 2, 0, 0], 20);
    const fires = []; fireAt(grp, fires, 0, 0.5, -RZ + 0.5, 2.0);
    const cand = []; [-1.3, 1.3].forEach(s => [-0.14, 0, 0.14].forEach(o => { const f = glowSprite(grp, [s + o, 2.99, -RZ + 0.6], 0.2, 0xffb050, 0.9); cand.push(f); }));
    framed(grp, k, paintingT(77), gold, 1.5, 1.8, [0, 3.65, -RZ + 0.39], 0);
    // портреты предков
    [[-5.6, -RZ + 0.03, 0, 41], [5.6, -RZ + 0.03, 0, 42], [-RX + 0.03, -4.4, PI / 2, 43], [-RX + 0.03, 0, PI / 2, 44], [-RX + 0.03, 4.4, PI / 2, 45], [RX - 0.03, 4.6, -PI / 2, 46], [-5.2, RZ - 0.03, PI, 47], [5.2, RZ - 0.03, PI, 48]].forEach(([x, z, ry, sd]) => framed(grp, k, paintingT(sd), gold, 1.0, 1.3, [x, 2.75, z], ry));
    // высокие окна с тяжёлыми шторами (правая стена)
    const rainT = [0, 1].map(n => cv(128, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); if (n) { gr.addColorStop(0, '#080c1c'); gr.addColorStop(1, '#141c30'); } else { gr.addColorStop(0, '#8a98a8'); gr.addColorStop(1, '#c0c8cc'); } g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = n ? '#04060c' : '#4a5a52'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(Math.random() * w, h - 10, 30, 50 + Math.random() * 60, 0, 0, 7); g.fill(); } g.strokeStyle = n ? 'rgba(160,190,255,.35)' : 'rgba(255,255,255,.4)'; g.lineWidth = 1; for (let i = 0; i < 70; i++) { const x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 14); g.stroke(); } g.strokeStyle = '#1a0e08'; g.lineWidth = 6; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); for (let j = 1; j < 4; j++) { g.moveTo(0, j * h / 4); g.lineTo(w, j * h / 4); } g.stroke(); }));
    const wins = [];
    [-3.6, 0.6].forEach(z => { const m = basic(0xffffff, { map: rainT[1] }); plane(grp, m, 1.5, 3.0, [RX - 0.03, 2.3, z], [0, -PI / 2, 0]); wins.push(m); Fr(k, RX - 0.12, z, -PI / 2); [-1, 1].forEach(s => { for (let i = 0; i < 5; i++) k.cyl(velvet, 0.09, 0.11, 3.5, [s * (0.85 + i * 0.13), 2.1, 0.04 + (i % 2) * 0.05], null, 8); k.tor(gold, 0.16, 0.02, 0, [s * 1.05, 1.5, 0.12], [PI / 2, 0, 0], [1, 1, 3]); }); k.cyl(gold, 0.03, 0.03, 3.4, [0, 3.95, 0.1], [0, 0, PI / 2], 8); k.box(velvet, 3.3, 0.45, 0.16, [0, 3.85, 0.12]); });
    // рояль
    Fr(k, -5.6, 4.6, 0.7);
    k.box(black, 1.5, 0.3, 1.0, [0, 0.95, 0]); k.cyl(black, 0.75, 0.75, 0.3, [0.1, 0.95, -0.95], null, 20, [1, 1, 1.25]); k.box(black, 1.5, 0.3, 0.9, [0, 0.95, -0.6]);
    k.box(ivory, 1.3, 0.03, 0.16, [0, 0.98, 0.56]); for (let i = 0; i < 20; i++) k.box(black, 0.025, 0.02, 0.1, [-0.6 + i * 0.063 + (i % 7 === 2 || i % 7 === 6 ? 0.03 : 0), 1.0, 0.53]);
    k.box(black, 1.5, 0.03, 1.9, [-0.05, 1.5, -0.55], [0, 0, 0.42]); k.cyl(black, 0.015, 0.015, 0.75, [0.55, 1.35, -0.4], [0, 0, -0.2], 6); k.box(black, 0.6, 0.3, 0.02, [0, 1.25, 0.32], [-0.2, 0, 0]);
    [[-0.65, 0.4], [0.65, 0.4], [0.1, -1.6]].forEach(([a, b]) => { k.cyl(black, 0.06, 0.04, 0.8, [a, 0.4, b], null, 10); k.sph(gold, 0.04, [a, 0.04, b]); });
    k.box(velvet, 0.9, 0.1, 0.4, [0, 0.55, 1.1]); [[-0.38, 0.95], [0.38, 0.95], [-0.38, 1.25], [0.38, 1.25]].forEach(([a, b]) => k.cyl(black, 0.03, 0.025, 0.5, [a, 0.25, b], null, 8));
    // рыцарские доспехи
    const armor = (x, z, ry) => { Fr(k, x, z, ry); k.cyl(woodD, 0.4, 0.45, 0.16, [0, 0.08, 0], null, 8); [-0.13, 0.13].forEach(s => { k.cyl(steel, 0.09, 0.07, 0.8, [s, 0.58, 0], null, 10); k.box(steel, 0.13, 0.08, 0.26, [s, 0.2, 0.05]); k.sph(steel, 0.09, [s, 0.62, 0.02]); k.cyl(steel, 0.07, 0.06, 0.6, [s * 2.4, 1.25, 0], [0, 0, s * 0.25], 10); k.sph(steel, 0.12, [s * 1.9, 1.56, 0]); k.sph(steel, 0.07, [s * 2.7, 0.92, 0]); }); k.cyl(steel, 0.24, 0.19, 0.62, [0, 1.3, 0], null, 12); k.cyl(steel, 0.2, 0.25, 0.2, [0, 0.95, 0], null, 12); k.sph(steel, 0.16, [0, 1.82, 0], [1, 1.15, 1.05]); k.box(dark, 0.2, 0.025, 0.04, [0, 1.84, 0.15]); k.cyl(std(0xa01828, { roughness: 0.8 }), 0.02, 0.06, 0.3, [0, 2.1, -0.05], [-0.4, 0, 0], 6); k.cyl(steel, 0.016, 0.016, 2.2, [0.42, 1.2, 0.12], null, 6); k.cyl(steel, 0, 0.05, 0.25, [0.42, 2.4, 0.12], null, 4); };
    armor(-RX + 0.6, -6.6, PI / 2 - 0.5); armor(RX - 0.6, -6.6 + 13.2 - 0.4, -PI / 2 - 0.6); armor(2.6, RZ - 0.55, PI); armor(-2.6, RZ - 0.55, PI);
    // диван, кресла, ковёр, столик с графином
    k.frame = null; const rugT = cv(256, 256, g => { g.fillStyle = '#4a0f18'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#c9a24a'; g.lineWidth = 5; g.strokeRect(12, 12, 232, 232); g.strokeRect(26, 26, 204, 204); g.fillStyle = '#16304a'; g.beginPath(); g.ellipse(128, 128, 70, 70, 0, 0, 7); g.fill(); g.strokeStyle = '#c9a24a'; g.lineWidth = 3; for (let i = 0; i < 8; i++) { g.beginPath(); g.ellipse(128, 128, 62, 20, i * PI / 8, 0, 7); g.stroke(); } });
    plane(grp, std(0xffffff, { map: rugT, roughness: 1 }), 5.2, 3.4, [0, 0.012, -RZ + 2.9], [-PI / 2, 0, 0]);
    Fr(k, 5.6, -3.0 + 8.2 - 0.2, -2.2); k.box(velvet, 2.2, 0.3, 0.85, [0, 0.4, 0]); k.box(velvet, 2.2, 0.75, 0.2, [0, 0.85, -0.36], [-0.14, 0, 0]); [-1.12, 1.12].forEach(s => { k.box(velvet, 0.2, 0.42, 0.85, [s, 0.66, 0]); k.cyl(velvet, 0.11, 0.11, 0.85, [s, 0.88, 0], [PI / 2, 0, 0], 10); }); [[-1, -0.35], [1, -0.35], [-1, 0.35], [1, 0.35]].forEach(([a, b]) => k.cyl(gold, 0.04, 0.03, 0.25, [a, 0.125, b], null, 8)); [-0.6, 0.6].forEach(s => k.box(std(0xc9a24a, { roughness: 0.9 }), 0.42, 0.42, 0.14, [s, 0.72, -0.2], [-0.3, s * 0.2, 0]));
    Fr(k, 4.5, 4.0, 0); k.cyl(woodD, 0.5, 0.5, 0.04, [0, 0.52, 0], null, 20); k.cyl(gold, 0.04, 0.2, 0.5, [0, 0.26, 0], null, 10); const cr = std(0xd8e8f0, { roughness: 0.05, transparent: true, opacity: 0.45 }); k.cyl(cr, 0.07, 0.09, 0.2, [0, 0.64, 0], null, 10); k.cyl(cr, 0.025, 0.04, 0.1, [0, 0.79, 0], null, 8); k.sph(cr, 0.035, [0, 0.87, 0]); k.cyl(std(0xa0601a, { roughness: 0.2 }), 0.06, 0.08, 0.1, [0, 0.6, 0], null, 10); [[0.2, 0.1], [-0.15, 0.2]].forEach(([a, b]) => k.cyl(cr, 0.04, 0.035, 0.09, [a, 0.585, b], null, 10));
    // напольные часы, глобус-бар, оленьи рога над дверью
    Fr(k, -RX + 0.35, 2.2, PI / 2); k.box(woodD, 0.6, 2.6, 0.4, [0, 1.3, 0]); k.box(wood, 0.72, 0.14, 0.48, [0, 2.67, 0]); k.box(dark, 0.4, 1.1, 0.02, [0, 0.95, 0.205]); k.cyl(ivory, 0.21, 0.21, 0.02, [0, 2.18, 0.21], [PI / 2, 0, 0], 20); k.cyl(gold, 0.08, 0.08, 0.02, [0, 0.7, 0.2], [PI / 2, 0, 0], 12);
    const pend = new T.Mesh(new T.BoxGeometry(0.015, 0.75, 0.015), gold); pend.geometry.translate(0, -0.375, 0); pend.position.set(-RX + 0.56, 1.6, 2.2); grp.add(pend);
    Fr(k, 0, RZ - 0.04, PI); [-0.7, 0.7].forEach(x => { k.box(wood, 1.36, 3.0, 0.08, [x, 1.5, 0]); k.box(woodD, 1.0, 1.1, 0.03, [x, 2.2, 0.045]); k.box(woodD, 1.0, 1.1, 0.03, [x, 0.8, 0.045]); k.sph(gold, 0.05, [x - Math.sign(x) * 0.56, 1.4, 0.08]); }); k.box(wood, 3.1, 0.2, 0.14, [0, 3.1, 0]);
    [-1, 1].forEach(s => { k.cyl(ivory, 0.03, 0.045, 0.7, [s * 0.35, 3.75, 0.1], [0, 0, -s * 0.8], 6); k.cyl(ivory, 0.02, 0.03, 0.4, [s * 0.62, 4.05, 0.1], [0, 0, -s * 0.2], 6); k.cyl(ivory, 0.02, 0.03, 0.35, [s * 0.42, 3.98, 0.1], [0, 0, s * 0.3], 6); }); k.box(woodD, 0.4, 0.5, 0.06, [0, 3.55, 0.04]);
    // люстра
    const bulbs = []; k.frame = null; chandelier(grp, k, gold, H - 1.25, 1.0, 12, bulbs); k.tor(gold, 0.5, 0.02, 0, [0, H - 1.6, 0], [PI / 2, 0, 0]); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; k.sph(std(0xe8f4ff, { roughness: 0.05, transparent: true, opacity: 0.7 }), 0.04, [Math.sin(a) * 1.0, H - 1.45, Math.cos(a) * 1.0], [1, 1.8, 1]); }
    k.build(grp);
    return {
      group: grp, table: 'club', lampPos: [0, 3.6, 0], lampDist: 18, moonPos: [12, 5, -2],
      x1: { pos: [0, 1.0, -RZ + 1.4], color: 0xff7a2a, dist: 11 }, x2: { pos: [RX - 1.2, 2.4, -1.5], color: 0x8aa8ff, dist: 8 },
      chair: { frame: 0x2a1408, fr: 0.3, pad: 0x6a1020, pr: 0.9 },
      looks: mkLooks({ all: { ambC: 0xffe6cc, sky: 0xffe0b8, gnd: 0x1a1008, lampC: 0xffd8a8, bg: 0x0c0806, x1: 1.6, x2: 0.3, rain: 1 }, day: { rain: 0, x2: 0.6 }, night: { bg: 0x030203, x1: 1.2, x2: 0.5, lampC: 0xffa070 } }),
      flicker(t) { return 0.93 + Math.sin(t / 120) * 0.04 + Math.random() * 0.04; },
      update(t, dt, lk, kk) {
        fireTick(fires, t); cand.forEach(f => { const s = 1 + Math.random() * 0.15; f.scale.set(0.18 * s, 0.28 * s, 1); });
        bulbs.forEach(b => { b.material.opacity += (lk.lit * 0.9 - b.material.opacity) * kk; }); pend.rotation.z = Math.sin(t / 520) * 0.2;
        wins.forEach(m => { const mp = rainT[lk.rain ? 1 : 0]; if (m.map !== mp) { m.map = mp; m.needsUpdate = true; } if (lk.rain && Math.random() < 0.004) m.color.setScalar(3); else m.color.lerp(TMPW, 0.2); });
      },
    };
  }
  const TMPW = { r: 1, g: 1, b: 1 };

  /* ===================== Локация 12: крыша небоскрёба ===================== */
  function buildRoof() {
    const grp = new T.Group(), k = new Kit(), R = rng(303), RX = 9.6, RZ = 9.0;
    const roofT = rep(cv(256, 256, (g, w) => { g.fillStyle = '#2e3034'; g.fillRect(0, 0, w, w); speckle(g, w, w, 14000, 0.16); grime(g, w, w, 14, 0.4); g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 3; g.strokeRect(0, 0, w, w); }), 6, 6);
    plane(grp, std(0xffffff, { map: roofT, roughness: 0.95 }), RX * 2, RZ * 2, [0, 0, 0], [-PI / 2, 0, 0]);
    const conc = std(0x4a4c50, { roughness: 0.9 }), metal = std(0x6a7076, { roughness: 0.45, metalness: 0.6 }), dark = std(0x16181a, { roughness: 0.6 }), rust = std(0x6a3a22, { roughness: 0.8, metalness: 0.3 }), wood = std(0x4a3220, { roughness: 0.8 }), white = std(0xd8d8d4, { roughness: 0.7 }), pipe = std(0x8a8e92, { roughness: 0.35, metalness: 0.7 });
    // небо и панорама ночного города
    const skyM = basic(0xffffff, { map: skyTex(true), side: T.BackSide, fog: false }); const sky = new T.Mesh(new T.SphereGeometry(52, 32, 16), skyM); grp.add(sky);
    const cityT = n => cv(2048, 256, (g, w, h) => { g.clearRect(0, 0, w, h); const r = rng(n ? 5 : 5); for (let layer = 0; layer < 3; layer++) { let x = 0; while (x < w) { const bw = 18 + r() * 46, bh = 40 + r() * (90 + layer * 50) * (0.5 + 0.5 * Math.sin(x / 190 + layer) ** 2); g.fillStyle = n ? ['#0a1020', '#0c1426', '#070b16'][layer] : ['#8a94a2', '#727c8a', '#5a646e'][layer]; g.fillRect(x, h - bh, bw, bh); if (r() < 0.25) g.fillRect(x + bw / 2 - 1.5, h - bh - 14 - r() * 20, 3, 34); for (let y = h - bh + 5; y < h - 4; y += 7) for (let xx = x + 3; xx < x + bw - 4; xx += 6) { if (r() < (n ? 0.42 : 0.2)) { g.fillStyle = n ? (r() < 0.8 ? `rgba(255,${200 + r() * 40},${120 + r() * 60},${0.5 + r() * 0.5})` : 'rgba(150,210,255,.85)') : 'rgba(210,225,240,.5)'; g.fillRect(xx, y, 3, 4); } } x += bw + r() * 6; } } });
    const cityN = rep(cityT(1), 1, 1), cityD = rep(cityT(0), 1, 1);
    const cityM = basic(0xffffff, { map: cityN, transparent: true, side: T.BackSide, fog: false, depthWrite: false }); const city = new T.Mesh(new T.CylinderGeometry(44, 44, 15, 48, 1, true), cityM); city.position.y = -1.5; grp.add(city);
    const glowLow = basic(0xff9a50, { transparent: true, opacity: 0.2, side: T.BackSide, fog: false, depthWrite: false }); const haze = new T.Mesh(new T.CylinderGeometry(46, 46, 9, 32, 1, true), glowLow); haze.position.y = -3; grp.add(haze);
    // парапет с перилами
    k.frame = null;
    [[0, -RZ, RX * 2 + 0.5, 0.5], [0, RZ, RX * 2 + 0.5, 0.5]].forEach(([x, z, w, d]) => { k.box(conc, w, 0.7, d, [x, 0.35, z]); k.box(metal, w, 0.05, d + 0.1, [x, 0.72, z]); k.cyl(pipe, 0.03, 0.03, w, [x, 1.15, z], [0, 0, PI / 2], 8); for (let px = -RX; px <= RX; px += 1.6) k.cyl(pipe, 0.025, 0.025, 0.45, [px, 0.93, z], null, 6); });
    [[-RX, 0], [RX, 0]].forEach(([x, z]) => { k.box(conc, 0.5, 0.7, RZ * 2, [x, 0.35, z]); k.box(metal, 0.6, 0.05, RZ * 2, [x, 0.72, z]); k.cyl(pipe, 0.03, 0.03, RZ * 2, [x, 1.15, z], [PI / 2, 0, 0], 8); for (let pz = -RZ; pz <= RZ; pz += 1.6) k.cyl(pipe, 0.025, 0.025, 0.45, [x, 0.93, pz], null, 6); });
    // водонапорная башня
    Fr(k, -6.4, -6.0, 0); [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]].forEach(([a, b]) => { k.cyl(rust, 0.05, 0.05, 2.4, [a, 1.2, b], null, 6); }); [0.8, 1.7].forEach(y => { k.box(rust, 1.7, 0.05, 0.05, [0, y, -0.8]); k.box(rust, 1.7, 0.05, 0.05, [0, y, 0.8]); k.box(rust, 0.05, 0.05, 1.7, [-0.8, y, 0]); k.box(rust, 0.05, 0.05, 1.7, [0.8, y, 0]); });
    k.cyl(wood, 1.15, 1.15, 2.0, [0, 3.4, 0], null, 18); [2.6, 3.4, 4.2].forEach(y => k.cyl(rust, 1.17, 1.17, 0.06, [0, y, 0], null, 18)); k.cyl(rust, 0.1, 1.3, 0.8, [0, 4.8, 0], null, 18); k.cyl(rust, 0.03, 0.03, 2.5, [1.1, 1.3, 0.3], null, 6);
    // кондиционеры с вентиляторами, трубы, вентшахты
    const fans = [];
    [[5.8, -6.4, 0.2], [7.2, -4.0, -0.3], [-7.0, 3.6, 1.5]].forEach(([x, z, ry]) => { Fr(k, x, z, ry); k.box(white, 1.5, 0.95, 1.1, [0, 0.55, 0]); k.box(dark, 1.5, 0.08, 1.1, [0, 0.06, 0]); for (let i = 0; i < 9; i++) k.box(dark, 0.02, 0.7, 0.9, [-0.6 + i * 0.15, 0.55, 0.11]); k.tor(metal, 0.4, 0.03, 0, [0, 1.04, 0], [PI / 2, 0, 0]); const f = new T.Group(); f.position.copy(new T.Vector3(0, 1.04, 0).applyMatrix4(k.frame)); const kk = new Kit(); for (let i = 0; i < 4; i++) kk.box(dark, 0.72, 0.01, 0.14, [0, 0, 0], [0.3, i * PI / 4, 0], 'YXZ'); kk.build(f); grp.add(f); fans.push(f); });
    k.frame = null; k.cyl(pipe, 0.11, 0.11, 7.5, [3.6, 0.2, -7.6], [0, 0, PI / 2], 10); k.cyl(pipe, 0.11, 0.11, 6, [7.6, 0.2, 2.2], [PI / 2, 0, 0], 10); [[0.4, -7.6], [6.4, -7.6]].forEach(([x, z]) => k.box(dark, 0.1, 0.3, 0.3, [x, 0.15, z]));
    const steamAt = [];
    [[-3.2, -7.0], [6.0, 6.4]].forEach(([x, z]) => { k.cyl(metal, 0.28, 0.32, 1.1, [x, 0.55, z], null, 14); k.cyl(metal, 0.4, 0.3, 0.16, [x, 1.2, z], null, 14); for (let i = 0; i < 3; i++) { const s = glowSprite(grp, [x, 1.5 + i * 0.5, z], 0.9, 0xc8d0e0, 0.16); s.material.blending = T.NormalBlending; s.userData = { ph: i / 3, x, z }; steamAt.push(s); } });
    // выход на крышу (надстройка с дверью и лампой)
    Fr(k, 6.6, 6.2 - 13.0 + 13.0, PI + 0.0); k.frame = null; Fr(k, -5.6, 6.6, PI);
    k.box(conc, 2.6, 2.6, 2.2, [0, 1.3, 0]); k.box(dark, 2.8, 0.12, 2.4, [0, 2.66, 0]); k.box(rust, 1.0, 2.0, 0.06, [0, 1.0, 1.11]); k.sph(metal, 0.04, [0.36, 1.0, 1.16]);
    const exitM = basic(0xffffff, { map: label('ВЫХОД', 256, 96, { bg: '#0a5a2a', font: '900 52px Arial', color: '#d8ffe4', glow: '#4aff8a', blur: 10 }) }); plane(grp, exitM, 0.7, 0.26, new T.Vector3(0, 2.25, 1.12).applyMatrix4(k.frame).toArray(), [0, PI, 0]);
    k.box(dark, 0.2, 0.1, 0.2, [0.9, 2.3, 1.15]); const doorLamp = glowSprite(grp, new T.Vector3(0.9, 2.22, 1.22).applyMatrix4(k.frame).toArray(), 0.9, 0xfff0c0, 0.8);
    // антенна с красным маячком и спутниковая тарелка
    Fr(k, 7.4, 6.8, 0); k.cyl(metal, 0.04, 0.07, 7, [0, 3.5, 0], null, 8); [2, 3.6, 5.2].forEach(y => { k.box(metal, 1.2 - y * 0.12, 0.03, 0.03, [0, y, 0]); k.box(metal, 0.03, 0.03, 1.2 - y * 0.12, [0, y + 0.3, 0]); }); [[1.2, 0], [-1.2, 0], [0, 1.2]].forEach(([a, b]) => k.cyl(dark, 0.008, 0.008, 5.2, [a / 2, 2.5, b / 2], [b ? 0.235 : 0, 0, a ? -a * 0.196 : 0], 4));
    const beacon = glowSprite(grp, [7.4, 7.05, 6.8], 0.9, 0xff2020, 1);
    Fr(k, 2.6, 7.4, 2.6); k.cyl(metal, 0.04, 0.04, 0.9, [0, 0.45, 0], null, 8); k.part(white, 0.6, 0, PI * 2, 0, PI * 0.32, [0, 1.0, 0.1], null, [-1.1, 0, 0]); k.cyl(dark, 0.012, 0.012, 0.5, [0, 1.2, 0.32], [1.0, 0, 0], 5);
    // вертолётная площадка под столом
    const heliT = cv(512, 512, (g, w) => { g.clearRect(0, 0, w, w); g.strokeStyle = 'rgba(240,210,60,.85)'; g.lineWidth = 16; g.beginPath(); g.arc(256, 256, 236, 0, 7); g.stroke(); g.strokeStyle = 'rgba(235,235,235,.8)'; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 200, 0, 7); g.stroke(); g.font = '900 250px Arial'; g.fillStyle = 'rgba(235,235,235,.8)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H', 256, 270); });
    plane(grp, std(0xffffff, { map: heliT, transparent: true, roughness: 0.9, depthWrite: false }), 12.5, 12.5, [0, 0.01, 0], [-PI / 2, 0, 0]);
    const padLights = []; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; k.frame = null; k.cyl(dark, 0.06, 0.08, 0.06, [Math.sin(a) * 6.0, 0.03, Math.cos(a) * 6.0], null, 8); padLights.push(glowSprite(grp, [Math.sin(a) * 6.0, 0.12, Math.cos(a) * 6.0], 0.4, i % 2 ? 0x40ff80 : 0xffd040, 0.9)); }
    // неоновый рекламный щит на опорах
    Fr(k, 0, -RZ + 0.1, 0); [-2.6, 2.6].forEach(s => { k.cyl(metal, 0.06, 0.06, 4.2, [s, 2.1, 0], null, 8); k.cyl(metal, 0.04, 0.04, 2.6, [s, 1.4, 0.7], [0.55, 0, 0], 6); }); k.box(dark, 6.2, 2.2, 0.14, [0, 3.5, 0]);
    const bill = basic(0xffffff, { map: cv(1024, 360, (g, w, h) => { g.fillStyle = '#0a0612'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff2a6a'; g.shadowBlur = 34; g.font = '900 150px Georgia'; g.fillStyle = '#ffd0e0'; g.fillText('МАФИЯ', w / 2, 130); g.shadowColor = '#1ac8ff'; g.shadowBlur = 24; g.font = '700 58px Arial'; g.fillStyle = '#c8f4ff'; g.fillText('город засыпает…', w / 2, 270); g.shadowBlur = 0; g.strokeStyle = '#ffb030'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28); }) });
    plane(grp, bill, 6.0, 2.1, [0, 3.5, -RZ + 0.18], null);
    // гирлянда лампочек, ящики, шезлонг, бочка с костром
    k.frame = null; const garl = []; for (let i = 0; i <= 20; i++) { const t = i / 20, x = -5.6 + t * 13.0, z = 6.6 - t * 13.0 + 0, y = 3.0 - Math.sin(t * PI) * 0.7 + 0.0; if (i % 1 === 0) { k.sph(basic([0xffd890, 0xff8a6a, 0x9ad8ff, 0xa8ff9a][i % 4]), 0.045, [x, y, z]); garl.push(glowSprite(grp, [x, y, z], 0.3, [0xffd890, 0xff8a6a, 0x9ad8ff, 0xa8ff9a][i % 4], 0.8)); } }
    k.cyl(metal, 0.03, 0.03, 3.1, [7.4, 1.55, -6.4], null, 6);
    [[-7.6, -2.2, 0.8, 0], [-7.7, -1.2, 0.6, 0.4], [-7.5, -1.9, 0.5, 0.2]].forEach(([x, z, s, ry], i) => { Fr(k, x, z, ry, i === 2 ? 0.8 : 0); k.box(wood, s, s, s, [0, s / 2, 0]); k.box(dark, s + 0.03, 0.06, s + 0.03, [0, s * 0.3, 0]); });
    Fr(k, 3.4, 6.9, 2.4); k.cyl(rust, 0.36, 0.33, 0.9, [0, 0.45, 0], null, 14); [0.2, 0.7].forEach(y => k.cyl(dark, 0.37, 0.37, 0.04, [0, y, 0], null, 14));
    const fires = []; fireAt(grp, fires, 3.4, 0.9, 6.9, 1.0);
    Fr(k, -2.4, 7.2, 2.9); k.box(wood, 0.7, 0.06, 1.5, [0, 0.36, 0]); k.box(wood, 0.7, 0.06, 0.8, [0, 0.62, -0.95], [0.85, 0, 0]); [[-0.3, -0.6], [0.3, -0.6], [-0.3, 0.6], [0.3, 0.6]].forEach(([a, b]) => k.box(wood, 0.05, 0.36, 0.05, [a, 0.18, b]));
    k.build(grp);
    return {
      group: grp, table: 'prison', lampPos: [0, 3.4, 0], lampDist: 17, moonPos: [8, 9, -6],
      x1: { pos: [0, 3.2, -RZ + 1.6], color: 0xff3a7a, dist: 12 }, x2: { pos: [3.4, 1.4, 6.9], color: 0xff8a30, dist: 8 },
      chair: { frame: 0x3a3e42, fm: 0.5, fr: 0.45, pad: 0x1c2026, pr: 0.6 },
      looks: mkLooks({ all: { ambC: 0xc8d4ff, sky: 0x8aa0e0, gnd: 0x141418, lampC: 0xfff0d0, bg: 0x070a16, fog: [40, 160], x1: 1.3, x2: 1.1, moon: 0.45, moonC: 0x9ab0ff, dayk: 0 }, day: { ambC: 0xe8f0ff, sky: 0xc8d8f0, amb: 0.5, hemi: 0.6, bg: 0x8a9ab0, moon: 0.9, moonC: 0xfff4e0, dayk: 1, lamp: 0.6, x1: 0.5, lit: 0.3 }, night: { bg: 0x03040a, moon: 0.6, lamp: 0.12, amb: 0.07, hemi: 0.1, lit: 1 } }),
      update(t, dt, lk, kk) {
        fans.forEach((f, i) => { f.rotation.y += dt * (5 + i * 2); }); fireTick(fires, t);
        beacon.material.opacity = Math.sin(t / 420) > 0.6 ? 1 : 0.08; doorLamp.material.opacity = 0.55 + Math.random() * 0.08;
        steamAt.forEach(s => { const u = s.userData, p = (t / 4200 + u.ph) % 1; s.position.set(u.x + Math.sin(p * 5) * 0.2, 1.4 + p * 2.2, u.z); s.scale.setScalar(0.7 + p * 1.6); s.material.opacity = 0.2 * (1 - p); });
        const d = lk.dayk; const sm2 = d ? skyTex(false) : skyTex(true); if (skyM.map !== sm2) { skyM.map = sm2; skyM.needsUpdate = true; } const cm = d ? cityD : cityN; if (cityM.map !== cm) { cityM.map = cm; cityM.needsUpdate = true; }
        glowLow.opacity += ((d ? 0 : 0.2) - glowLow.opacity) * kk; bill.color.setScalar((d ? 0.6 : 1) * (Math.random() < 0.012 ? 0.5 : 1));
        garl.forEach((g2, i) => { g2.material.opacity = (d ? 0.25 : 0.85) * (0.75 + 0.25 * Math.sin(t / 300 + i)); }); padLights.forEach((p, i) => { p.material.opacity = (Math.floor(t / 500) + i) % 3 === 0 ? 1 : 0.35; });
      },
    };
  }
