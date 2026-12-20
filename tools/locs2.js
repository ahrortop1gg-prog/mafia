
  /* ===================== Локация 7: библиотека ===================== */
  function buildLibrary() {
    const grp = new T.Group(), k = new Kit(), R = rng(23), RX = 8.8, RZ = 8.2, H = 5.2;
    const floorT = rep(woodT('#4a2c18', 'rgba(20,10,4,.7)', 8), 6, 6);
    const wallT = rep(cv(128, 128, (g, w) => { g.fillStyle = '#2a1a12'; g.fillRect(0, 0, w, w); speckle(g, w, w, 800, 0.08); }), 8, 4);
    const ceilT = rep(cv(256, 256, (g, w) => { g.fillStyle = '#20140c'; g.fillRect(0, 0, w, w); g.fillStyle = '#140c06'; g.fillRect(0, 0, w, 22); g.fillRect(0, 0, 22, w); g.strokeStyle = '#3a2414'; g.lineWidth = 4; g.strokeRect(40, 40, w - 58, w - 58); }), 5, 5);
    roomShell(grp, RX, RZ, H, std(0xffffff, { map: floorT, roughness: 0.55 }), std(0xffffff, { map: wallT, roughness: 0.9 }), std(0xffffff, { map: ceilT, roughness: 0.9 }));
    const wood = std(0x3a2012, { roughness: 0.5 }), woodD = std(0x24120a, { roughness: 0.55 }), gold = std(0xc9a24a, { roughness: 0.3, metalness: 0.7 }), brass = std(0xb08a3a, { roughness: 0.35, metalness: 0.65 }), leather = std(0x5a1e14, { roughness: 0.55 }), green = std(0x1f4a30, { roughness: 0.6 }), stone = std(0x6a625a, { roughness: 0.9 }), paper = std(0xeee6d2, { roughness: 0.9 }), dark = std(0x0c0a09, { roughness: 0.8 });
    const bookM = [0x7a1a1a, 0x1a3a6a, 0x1f5a36, 0x6a4a1a, 0x3a1a4a, 0x8a6a2a, 0x2a2a2a, 0x7a3a1a, 0xb0a890, 0x144a4a].map(c => std(c, { roughness: 0.7 }));
    // стеллаж с книгами: ширина w, высота h
    const shelf = (x, z, ry, w, h) => {
      Fr(k, x, z, ry);
      k.box(woodD, w, h, 0.04, [0, h / 2, -0.2]); k.box(wood, 0.07, h, 0.44, [-w / 2, h / 2, 0]); k.box(wood, 0.07, h, 0.44, [w / 2, h / 2, 0]); k.box(wood, w + 0.14, 0.12, 0.5, [0, h + 0.06, 0]); k.box(wood, w + 0.1, 0.18, 0.48, [0, 0.09, 0]);
      const rows = Math.floor((h - 0.2) / 0.46);
      for (let r = 0; r < rows; r++) {
        const y0 = 0.2 + r * 0.46; k.box(wood, w, 0.04, 0.42, [0, y0, 0]);
        let bx = -w / 2 + 0.07;
        while (bx < w / 2 - 0.1) {
          const bw = 0.035 + R() * 0.05, bh = 0.26 + R() * 0.14, lean = R() < 0.06 ? 0.25 : 0;
          if (R() < 0.05) { bx += 0.12; continue; }
          if (R() < 0.04) { for (let q = 0; q < 3; q++) k.box(bookM[Math.floor(R() * 10)], 0.3, 0.045, 0.22, [bx + 0.15, y0 + 0.045 + q * 0.047, 0.02], [0, (R() - 0.5) * 0.3, 0]); bx += 0.34; continue; }
          k.box(bookM[Math.floor(R() * 10)], bw, bh, 0.24 + R() * 0.06, [bx + bw / 2, y0 + 0.02 + bh / 2, 0.02], [0, 0, lean]); bx += bw + 0.004 + lean * 0.2;
        }
      }
    };
    for (let x = -7.2; x <= 7.2; x += 2.4) { if (Math.abs(x) < 1.3) continue; shelf(x, -RZ + 0.26, 0, 2.2, 4.3); }
    for (let z = -6.6; z <= 6.6; z += 2.2) shelf(-RX + 0.26, z, PI / 2, 2.0, 4.3);
    for (let z = -6.6; z <= 6.6; z += 2.2) { if (Math.abs(z + 0.0) < 1.2) continue; shelf(RX - 0.26, z, -PI / 2, 2.0, 4.3); }
    [-6.2, -3.8, 3.8, 6.2].forEach(x => shelf(x, RZ - 0.26, PI, 2.2, 4.3));
    // балкон-галерея с перилами над стеллажами
    k.frame = null;
    [[0, -RZ + 0.6, RX * 2, 1.2], [0, RZ - 0.6, RX * 2, 1.2]].forEach(([x, z, w, d]) => k.box(woodD, w, 0.06, 0.1, [x, 4.52, z + (z < 0 ? 0.5 : -0.5)]));
    // камин в дальней стене
    Fr(k, 0, -RZ + 0.25, 0);
    k.box(stone, 2.6, 2.1, 0.5, [0, 1.05, 0]); k.box(dark, 1.5, 1.2, 0.3, [0, 0.62, 0.13]); k.box(stone, 3.0, 0.14, 0.7, [0, 2.17, 0.05]); k.box(stone, 2.0, 2.4, 0.4, [0, 3.4, -0.05]);
    [-0.5, -0.15, 0.2, 0.5].forEach((x, i) => k.cyl(std(0x2a1a10, { roughness: 0.9 }), 0.07, 0.07, 0.9, [x * 0.9, 0.12 + (i % 2) * 0.08, 0.2], [0, 0.3 * (i - 1.5), PI / 2], 8));
    k.box(brass, 1.7, 0.5, 0.02, [0, 0.27, 0.5]); [-0.8, 0.8].forEach(x => k.cyl(brass, 0.02, 0.02, 0.6, [x, 0.3, 0.5], null, 6));
    k.box(woodD, 0.5, 0.62, 0.14, [0, 2.6, 0.38]); k.cyl(paper, 0.2, 0.2, 0.02, [0, 2.62, 0.455], [PI / 2, 0, 0], 20); k.cyl(gold, 0.03, 0.03, 0.26, [-0.9, 2.37, 0.2], null, 8); k.cyl(gold, 0.03, 0.03, 0.26, [0.9, 2.37, 0.2], null, 8);
    const fires = []; fireAt(grp, fires, 0, 0.3, -RZ + 0.55, 1.5);
    framed(grp, k, paintingT(31), gold, 1.3, 1.5, [0, 3.6, -RZ + 0.47], 0);
    // кресла и столик у камина
    const armchair = (x, z, ry) => { Fr(k, x, z, ry); k.box(leather, 0.8, 0.28, 0.8, [0, 0.36, 0]); k.box(leather, 0.8, 0.75, 0.2, [0, 0.82, -0.34], [-0.12, 0, 0]); [-0.42, 0.42].forEach(s => { k.box(leather, 0.18, 0.36, 0.8, [s, 0.62, 0]); k.cyl(leather, 0.1, 0.1, 0.8, [s, 0.8, 0], [PI / 2, 0, 0], 10); }); [[-0.33, -0.33], [0.33, -0.33], [-0.33, 0.33], [0.33, 0.33]].forEach(([a, b]) => k.cyl(woodD, 0.035, 0.025, 0.22, [a, 0.11, b], null, 8)); k.box(green, 0.5, 0.1, 0.5, [0, 0.55, 0.02]); };
    armchair(-1.9, -RZ + 2.3, 0.6); armchair(1.9, -RZ + 2.3, -0.6);
    Fr(k, 0, -RZ + 2.6, 0); k.cyl(wood, 0.4, 0.4, 0.04, [0, 0.5, 0], null, 20); k.cyl(wood, 0.04, 0.12, 0.5, [0, 0.25, 0], null, 10); k.box(bookM[0], 0.24, 0.04, 0.17, [0.05, 0.54, 0], [0, 0.4, 0]); k.cyl(paper, 0.045, 0.035, 0.07, [-0.18, 0.555, 0.1], null, 10);
    k.frame = null; const rugT = cv(256, 256, g => { g.fillStyle = '#5a1418'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#c9a24a'; g.lineWidth = 6; g.strokeRect(14, 14, 228, 228); g.strokeStyle = '#1a2a4a'; g.lineWidth = 10; g.strokeRect(30, 30, 196, 196); for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { g.fillStyle = (i + j) % 2 ? '#7a2a1a' : '#1a2a4a'; g.beginPath(); g.arc(58 + i * 28, 58 + j * 28, 8, 0, 7); g.fill(); } });
    plane(grp, std(0xffffff, { map: rugT, roughness: 1 }), 4.6, 3.0, [0, 0.012, -RZ + 2.6], [-PI / 2, 0, 0]);
    // лестница на рельсе, глобус, письменный стол, часы
    Fr(k, -RX + 0.75, 2.6, PI / 2); [-0.25, 0.25].forEach(s => k.box(wood, 0.05, 4.4, 0.06, [s, 2.15, 0.25], [0.16, 0, 0])); for (let i = 0; i < 11; i++) k.box(wood, 0.5, 0.04, 0.1, [0, 0.3 + i * 0.38, 0.56 - i * 0.062]);
    Fr(k, 5.6, 4.9, 0.4); k.cyl(wood, 0.3, 0.36, 0.06, [0, 0.03, 0], null, 16); k.cyl(wood, 0.04, 0.05, 0.75, [0, 0.4, 0], null, 8); k.tor(brass, 0.4, 0.018, 0, [0, 1.15, 0], [0, 0, 0.4]);
    const globeT = cv(256, 128, (g, w, h) => { g.fillStyle = '#2a5a7a'; g.fillRect(0, 0, w, h); g.fillStyle = '#8a9a4a'; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(Math.random() * w, 20 + Math.random() * 90, 8 + Math.random() * 26, 5 + Math.random() * 16, Math.random() * 3, 0, 7); g.fill(); } g.strokeStyle = 'rgba(255,255,255,.2)'; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.stroke(); } g.fillStyle = 'rgba(120,80,30,.25)'; g.fillRect(0, 0, w, h); });
    const globe = new T.Mesh(new T.SphereGeometry(0.36, 24, 16), std(0xffffff, { map: globeT, roughness: 0.5 })); globe.position.set(5.6, 1.15, 4.9); globe.rotation.z = 0.4; grp.add(globe);
    Fr(k, -5.2, 4.6, 2.4); k.box(wood, 1.9, 0.06, 0.95, [0, 0.78, 0]); k.box(woodD, 0.5, 0.74, 0.85, [-0.65, 0.38, 0]); k.box(woodD, 0.5, 0.74, 0.85, [0.65, 0.38, 0]); k.box(green, 1.2, 0.006, 0.6, [0, 0.813, 0.05]);
    k.cyl(brass, 0.08, 0.1, 0.03, [0.6, 0.83, -0.2], null, 12); k.cyl(brass, 0.012, 0.012, 0.3, [0.6, 0.98, -0.2], null, 6); k.cyl(std(0x1f6a40, { roughness: 0.25 }), 0.07, 0.07, 0.3, [0.5, 1.13, -0.2], [0, 0, PI / 2], 12);
    const deskGlow = glowSprite(grp, new T.Vector3(0.5, 1.02, -0.2).applyMatrix4(k.frame).toArray(), 0.9, 0xb8ffb0, 0.5);
    [0, 1, 2, 3].forEach(i => k.box(paper, 0.21, 0.003, 0.29, [-0.4 + i * 0.12, 0.818 + i * 0.003, 0.1], [0, R() - 0.5, 0])); k.box(bookM[3], 0.3, 0.06, 0.22, [-0.6, 0.84, -0.2], [0, 0.2, 0]); k.cyl(dark, 0.03, 0.03, 0.07, [0.15, 0.845, -0.25], null, 8);
    armchair(-5.9, 5.4, 2.4 + PI);
    Fr(k, RX - 0.35, 0, -PI / 2); k.box(woodD, 0.6, 2.5, 0.4, [0, 1.25, 0]); k.box(wood, 0.7, 0.12, 0.46, [0, 2.56, 0]); k.box(dark, 0.42, 1.1, 0.02, [0, 0.9, 0.205]); k.cyl(paper, 0.2, 0.2, 0.02, [0, 2.1, 0.21], [PI / 2, 0, 0], 20); k.cyl(brass, 0.07, 0.07, 0.02, [0, 0.7, 0.2], [PI / 2, 0, 0], 12);
    const pend = new T.Mesh(new T.BoxGeometry(0.015, 0.7, 0.015), brass); pend.geometry.translate(0, -0.35, 0); pend.position.set(RX - 0.56, 1.55, 0); grp.add(pend);
    // стопки книг на полу, свитки, свечи
    k.frame = null;
    for (let i = 0; i < 12; i++) { const a = R() * 6.283, r = 4.4 + R() * 2.6, x = Math.sin(a) * r, z = Math.cos(a) * r, n = 2 + Math.floor(R() * 6); for (let q = 0; q < n; q++) k.box(bookM[Math.floor(R() * 10)], 0.3, 0.05, 0.22, [x, 0.025 + q * 0.052, z], [0, R() * 3, 0]); }
    const cand = []; [[-3.4, RZ - 0.6], [3.4, RZ - 0.6], [-RX + 0.7, -0.2], [RX - 0.7, 3.2], [RX - 0.7, -3.4]].forEach(([x, z]) => { k.cyl(brass, 0.12, 0.16, 0.04, [x, 0.02, z], null, 12); k.cyl(brass, 0.025, 0.025, 1.5, [x, 0.75, z], null, 8); [-0.16, 0, 0.16].forEach(o => { k.cyl(brass, 0.04, 0.02, 0.05, [x + o, 1.5, z], null, 8); k.cyl(paper, 0.018, 0.018, 0.16, [x + o, 1.6, z], null, 6); const f = glowSprite(grp, [x + o, 1.73, z], 0.22, 0xffb050, 0.9); f.userData = { candle: 1 }; cand.push(f); }); });
    // высокое окно над дверью и дверь
    Fr(k, 0, RZ - 0.04, PI); k.box(wood, 1.4, 2.6, 0.08, [0, 1.3, 0]); k.box(gold, 0.05, 0.3, 0.05, [0.5, 1.2, 0.06]); k.box(woodD, 1.7, 0.14, 0.12, [0, 2.68, 0]);
    const winN = cv(128, 192, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a1230'); gr.addColorStop(1, '#1a2a4a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#f4f0d8'; g.beginPath(); g.arc(84, 54, 20, 0, 7); g.fill(); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${Math.random()})`; g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); } g.strokeStyle = '#1a0e08'; g.lineWidth = 6; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h / 3); g.lineTo(w, h / 3); g.moveTo(0, h * 2 / 3); g.lineTo(w, h * 2 / 3); g.stroke(); });
    const winM = basic(0xffffff, { map: winN }); plane(grp, winM, 1.3, 1.6, [0, 3.75, RZ - 0.03], [0, PI, 0]);
    const bulbs = []; k.frame = null; chandelier(grp, k, brass, H - 1.2, 0.8, 10, bulbs);
    k.build(grp);
    return {
      group: grp, table: 'ruins', lampPos: [0, 3.9, 0], lampDist: 17, moonPos: [0, 6, 12],
      x1: { pos: [0, 0.9, -RZ + 1.2], color: 0xff7a2a, dist: 9 }, x2: { pos: [-5.0, 1.4, 4.4], color: 0x9aff9a, dist: 5 },
      chair: { frame: 0x2a160c, fr: 0.45, pad: 0x1f4a30, pr: 0.8 },
      looks: mkLooks({ all: { ambC: 0xffe6c8, sky: 0xffd8a8, gnd: 0x1a0e08, lampC: 0xffd4a0, bg: 0x0e0805, x1: 1.5, x2: 0.7 }, night: { bg: 0x040302, x1: 1.1, moonC: 0x7d96ff, lampC: 0xffb070 } }),
      flicker(t) { return 0.93 + Math.sin(t / 130) * 0.04 + Math.random() * 0.04; },
      update(t, dt, lk, kk) {
        fireTick(fires, t); cand.forEach(f => { const s = 1 + Math.random() * 0.15; f.scale.set(0.2 * s, 0.3 * s, 1); });
        bulbs.forEach(b => { b.material.opacity += (lk.lit * 0.9 - b.material.opacity) * kk; });
        globe.rotation.y += dt * 0.15; pend.rotation.z = Math.sin(t / 500) * 0.2; deskGlow.material.opacity = 0.35 + lk.lit * 0.2; winM.color.setScalar(0.6 + (1 - lk.lit) * 0.4);
      },
    };
  }

  /* ===================== Локация 8: корабль ===================== */
  function buildShip() {
    const grp = new T.Group(), k = new Kit(), R = rng(57), RX = 8.4, RZ = 6.6, H = 3.5;
    const deckT = rep(woodT('#5a3a22', 'rgba(15,8,3,.85)', 6), 6, 5);
    const hullT = rep((() => { const t = woodT('#4a2e1a', 'rgba(15,8,3,.9)', 5); t.rotation = PI / 2; return t; })(), 2, 8);
    roomShell(grp, RX, RZ, H, std(0xffffff, { map: deckT, roughness: 0.7 }), std(0xffffff, { map: hullT, roughness: 0.75 }), std(0xffffff, { map: deckT, roughness: 0.8, color: 0x8a7a6a }));
    const wood = std(0x4a2c18, { roughness: 0.6 }), woodD = std(0x2a180c, { roughness: 0.65 }), brass = std(0xc09a44, { roughness: 0.3, metalness: 0.75 }), iron = std(0x2a2c2e, { roughness: 0.5, metalness: 0.6 }), rope = std(0xb89a62, { roughness: 0.95 }), canvas = std(0xd8ccae, { roughness: 0.95 }), paper = std(0xe8d8b0, { roughness: 0.9 }), glassG = std(0x2a6a3a, { roughness: 0.12, transparent: true, opacity: 0.8 });
    // шпангоуты и потолочные балки
    k.frame = null;
    for (let x = -7.5; x <= 7.5; x += 2.5) { k.box(woodD, 0.22, 0.26, RZ * 2, [x, H - 0.13, 0]); [-1, 1].forEach(s => { k.box(woodD, 0.22, H, 0.2, [x, H / 2, s * (RZ - 0.1)]); k.box(woodD, 0.22, 0.9, 0.22, [x, H - 0.55, s * (RZ - 0.45)], [s * 0.78, 0, 0]); }); }
    [-1, 1].forEach(s => { k.box(woodD, RX * 2, 0.24, 0.14, [0, 1.05, s * (RZ - 0.07)]); k.box(woodD, RX * 2, 0.2, 0.12, [0, 0.1, s * (RZ - 0.06)]); });
    // иллюминаторы с морем
    const seaT = [0, 1].map(n => cv(128, 128, (g, w) => { const gr = g.createLinearGradient(0, 0, 0, w); if (n) { gr.addColorStop(0, '#060c1e'); gr.addColorStop(0.5, '#0c1a34'); gr.addColorStop(0.52, '#06202e'); gr.addColorStop(1, '#03121c'); } else { gr.addColorStop(0, '#7ab4dc'); gr.addColorStop(0.5, '#c8e4f0'); gr.addColorStop(0.52, '#1a6a8a'); gr.addColorStop(1, '#0c4460'); } g.fillStyle = gr; g.fillRect(0, 0, w, w); if (n) { g.fillStyle = '#f0ecd0'; g.beginPath(); g.arc(88, 30, 11, 0, 7); g.fill(); } g.strokeStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 9; i++) { const y = 70 + i * 6; g.beginPath(); g.moveTo(Math.random() * 40, y); g.lineTo(60 + Math.random() * 60, y); g.stroke(); } }));
    const ports = [];
    for (let x = -6.25; x <= 6.25; x += 2.5) [-1, 1].forEach(s => { const m = basic(0xffffff, { map: seaT[1] }); const p = new T.Mesh(new T.CircleGeometry(0.34, 24), m); p.position.set(x, 1.95, s * (RZ - 0.03)); p.rotation.y = s > 0 ? PI : 0; grp.add(p); ports.push(m); k.tor(brass, 0.36, 0.045, 0, [x, 1.95, s * (RZ - 0.04)]); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; k.sph(brass, 0.02, [x + Math.cos(a) * 0.36, 1.95 + Math.sin(a) * 0.36, s * (RZ - 0.09)]); } });
    // бочки, ящики, мешки
    const barrel = (x, z, y, lying, ry) => { Fr(k, x, z, ry || 0, y || 0); const rot = lying ? [PI / 2, 0, 0] : null, p = lying ? [0, 0.34, 0] : [0, 0.45, 0]; k.cyl(wood, 0.3, 0.3, 0.9, p, rot, 14); k.cyl(wood, 0.34, 0.34, 0.5, p, rot, 14); [-0.34, -0.12, 0.12, 0.34].forEach(o => k.cyl(iron, 0.345 - Math.abs(o) * 0.12, 0.345 - Math.abs(o) * 0.12, 0.04, lying ? [0, 0.34, o] : [0, 0.45 + o, 0], rot, 14)); };
    [[-7.4, -5.6], [-6.7, -5.7], [-7.4, -4.9], [7.3, 5.5], [6.5, 5.7], [7.4, 4.7], [-7.4, 5.6], [3.6, -5.9]].forEach(([x, z]) => barrel(x, z));
    barrel(-7.05, -5.4, 0.9); barrel(6.9, 5.4, 0.9); barrel(5.4, -5.8, 0, true, 0.2); barrel(4.6, -5.8, 0, true, -0.1); barrel(5.0, -5.8, 0.58, true, 0.05);
    const crate = (x, z, s, y, ry) => { Fr(k, x, z, ry || 0, y || 0); k.box(wood, s, s, s, [0, s / 2, 0]); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => k.box(woodD, 0.07, s + 0.02, 0.07, [a * s / 2, s / 2, b * s / 2])); [0.04, s - 0.04].forEach(yy => { k.box(woodD, s + 0.04, 0.07, 0.05, [0, yy, s / 2]); k.box(woodD, s + 0.04, 0.07, 0.05, [0, yy, -s / 2]); }); };
    crate(-2.6, -5.9, 0.8, 0, 0.1); crate(-1.7, -5.95, 0.6, 0, -0.2); crate(-2.5, -5.9, 0.55, 0.8, 0.5); crate(7.5, -2.2, 0.9, 0, 0); crate(7.55, -1.2, 0.7, 0, 0.3); crate(-7.5, 1.6, 0.8, 0, 0.1); crate(-7.5, 1.6, 0.6, 0.8, 0.6);
    k.frame = null; [[7.3, 1.6], [7.5, 2.4], [6.9, 2.1], [-4.6, 5.8], [-5.3, 5.9]].forEach(([x, z], i) => k.sph(canvas, 0.42, [x, 0.26 + (i === 2 ? 0.34 : 0), z], [1, 0.62, 0.78], [0, i, 0]));
    // канаты, сеть, якорь, штурвал, карта
    [[2.2, 5.9], [-6.2, -1.4]].forEach(([x, z]) => { for (let i = 0; i < 5; i++) k.tor(rope, 0.3 - i * 0.012, 0.045, 0, [x, 0.05 + i * 0.085, z], [PI / 2, 0, 0]); });
    Fr(k, 0, RZ - 0.12, PI); k.tor(wood, 0.62, 0.05, 0, [0, 2.0, 0]); k.tor(wood, 0.22, 0.04, 0, [0, 2.0, 0]); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; k.cyl(wood, 0.028, 0.028, 1.6, [0, 2.0, 0.01], [0, 0, a], 8); k.sph(wood, 0.05, [Math.sin(a) * 0.8, 2.0 + Math.cos(a) * 0.8, 0.01]); } k.cyl(brass, 0.08, 0.08, 0.1, [0, 2.0, 0.03], [PI / 2, 0, 0], 12);
    Fr(k, -RX + 0.12, -3.2, PI / 2); k.cyl(iron, 0.04, 0.04, 1.5, [0, 1.4, 0], null, 8); k.tor(iron, 0.12, 0.03, 0, [0, 2.24, 0]); k.box(iron, 0.7, 0.07, 0.07, [0, 1.95, 0]); k.tor(iron, 0.5, 0.05, PI, [0, 0.95, 0], [0, 0, PI]); [-0.5, 0.5].forEach(s => k.cyl(iron, 0, 0.09, 0.22, [s, 1.02, 0], [0, 0, s * 0.5], 4));
    const mapT = cv(256, 192, (g, w, h) => { g.fillStyle = '#d8c090'; g.fillRect(0, 0, w, h); grime(g, w, h, 20, 0.25, '120,80,30'); g.fillStyle = '#b89a5a'; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(30 + Math.random() * 200, 30 + Math.random() * 130, 14 + Math.random() * 30, 10 + Math.random() * 22, Math.random() * 3, 0, 7); g.fill(); } g.strokeStyle = '#7a1a10'; g.setLineDash([6, 5]); g.lineWidth = 2; g.beginPath(); g.moveTo(30, 150); g.quadraticCurveTo(110, 40, 200, 90); g.stroke(); g.setLineDash([]); g.font = '900 26px Georgia'; g.fillStyle = '#a0100a'; g.fillText('✕', 196, 100); g.strokeStyle = '#4a3214'; g.lineWidth = 3; g.strokeRect(4, 4, w - 8, h - 8); g.beginPath(); g.arc(40, 40, 20, 0, 7); g.stroke(); });
    plane(grp, std(0xffffff, { map: mapT, roughness: 0.9 }), 1.7, 1.25, [RX - 0.04, 1.95, 0.2], [0, -PI / 2, 0]);
    const netT = cv(128, 128, g => { g.clearRect(0, 0, 128, 128); g.strokeStyle = 'rgba(190,160,100,.9)'; g.lineWidth = 2; for (let i = -128; i < 256; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.moveTo(i + 128, 0); g.lineTo(i, 128); g.stroke(); } });
    plane(grp, std(0xffffff, { map: rep(netT, 3, 2), transparent: true, roughness: 1, side: T.DoubleSide }), 3.2, 1.9, [-RX + 0.3, 2.2, 3.4], [0.25, PI / 2, 0]);
    // гамаки, пушка, штурманский стол
    k.frame = null; [[-4.2, 4.9], [4.4, -4.7]].forEach(([x, z]) => { k.tor(canvas, 1.5, 0.07, PI * 0.5, [x, 3.05, z], [0, 0, PI * 1.25], [1, 1, 7]); });
    Fr(k, -7.1, -1.4 + 4.4 - 6.2 + 3.2, PI / 2 + 0.1); k.cyl(iron, 0.14, 0.2, 1.5, [0, 0.62, 0.2], [PI / 2 - 0.08, 0, 0], 14); k.sph(iron, 0.21, [0, 0.56, -0.56]); k.box(wood, 0.6, 0.3, 1.1, [0, 0.28, 0]); [[-0.34, -0.36], [0.34, -0.36], [-0.34, 0.36], [0.34, 0.36]].forEach(([a, b]) => k.cyl(woodD, 0.17, 0.17, 0.08, [a, 0.17, b], [0, 0, PI / 2], 12));
    for (let i = 0; i < 6; i++) k.sph(iron, 0.09, [0.75 + (i % 3) * 0.19, 0.09 + (i > 2 ? 0.15 : 0), 0.5 + (i > 2 ? 0.1 : 0)]);
    Fr(k, 5.4, 4.7, -0.5); k.box(wood, 1.6, 0.06, 0.9, [0, 0.8, 0]); [[-0.7, -0.38], [0.7, -0.38], [-0.7, 0.38], [0.7, 0.38]].forEach(([a, b]) => k.box(woodD, 0.08, 0.78, 0.08, [a, 0.39, b])); k.box(paper, 1.1, 0.004, 0.7, [0, 0.834, 0], [0, 0.1, 0]); k.cyl(brass, 0.07, 0.07, 0.03, [0.45, 0.85, 0.2], null, 14); k.cyl(brass, 0.02, 0.03, 0.34, [-0.5, 0.86, -0.25], [0, 0.6, PI / 2], 8);
    k.cyl(glassG, 0.05, 0.06, 0.22, [0.6, 0.94, -0.25], null, 10); k.cyl(glassG, 0.02, 0.02, 0.1, [0.6, 1.1, -0.25], null, 8); k.cyl(paper, 0.02, 0.02, 0.16, [-0.2, 0.92, 0.3], null, 6);
    // лестница на палубу и люк
    Fr(k, 0, -RZ + 0.5, 0); [-0.42, 0.42].forEach(s => k.box(woodD, 0.07, H + 0.3, 0.14, [s, H / 2, 0.3], [0.3, 0, 0])); for (let i = 0; i < 9; i++) k.box(wood, 0.8, 0.05, 0.22, [0, 0.3 + i * 0.36, 0.78 - i * 0.11]);
    k.frame = null; k.box(basic(0x1a2a44), 1.2, 0.02, 1.0, [0, H - 0.01, -RZ + 0.8]);
    // качающиеся фонари
    const lamps = [];
    [[-4.2, 0], [4.2, 0], [0, -3.6], [0, 3.6]].forEach(([x, z], i) => { const g2 = new T.Group(); g2.position.set(x, H - 0.26, z); const kk = new Kit(); kk.cyl(iron, 0.008, 0.008, 0.5, [0, -0.25, 0], null, 5); kk.cyl(brass, 0.1, 0.13, 0.05, [0, -0.5, 0], null, 10); kk.cyl(std(0xffe2a0, { roughness: 0.2, transparent: true, opacity: 0.55, emissive: 0xffa040, emissiveIntensity: 0.6 }), 0.09, 0.09, 0.22, [0, -0.64, 0], null, 10); kk.cyl(brass, 0.12, 0.1, 0.05, [0, -0.77, 0], null, 10); kk.build(g2); const gl = glowSprite(g2, [0, -0.64, 0], 0.8, 0xffb050, 0.8); grp.add(g2); lamps.push({ g: g2, gl, ph: i * 1.3 }); });
    k.build(grp);
    return {
      group: grp, table: 'ruins', lampPos: [0, 2.9, 0], lampDist: 15, moonPos: [0, 3, 12],
      x1: { pos: [-4.2, 2.4, 0], color: 0xffa040, dist: 8 }, x2: { pos: [4.2, 2.4, 0], color: 0xffa040, dist: 8 },
      chair: { frame: 0x3a2212, fr: 0.7, pad: 0x6a5a3a, pr: 0.95 },
      looks: mkLooks({ all: { ambC: 0xffe0b8, sky: 0xffd0a0, gnd: 0x140c06, lampC: 0xffc070, bg: 0x0c0704, x1: 1.0, x2: 1.0, sea: 0 }, lobby: { sea: 1 }, night: { bg: 0x030405, sea: 1, x1: 0.7, x2: 0.7, lamp: 0.18 } }),
      flicker(t) { return 0.9 + Math.sin(t / 700) * 0.07 + Math.random() * 0.03; },
      update(t, dt, lk, kk) {
        lamps.forEach(l => { l.g.rotation.z = Math.sin(t / 900 + l.ph) * 0.14; l.g.rotation.x = Math.cos(t / 1100 + l.ph) * 0.08; l.gl.material.opacity = (0.35 + lk.lit * 0.45) * (0.9 + Math.random() * 0.1); });
        ports.forEach(m => { const mp = seaT[lk.sea ? 1 : 0]; if (m.map !== mp) { m.map = mp; m.needsUpdate = true; } });
      },
    };
  }
