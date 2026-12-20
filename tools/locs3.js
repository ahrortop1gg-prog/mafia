
  /* ===================== Локация 9: японский ресторан ===================== */
  function buildJapan() {
    const grp = new T.Group(), k = new Kit(), R = rng(88), RX = 8.6, RZ = 8.0, H = 3.6;
    const tatami = rep(cv(256, 256, (g, w) => { g.fillStyle = '#9a8c54'; g.fillRect(0, 0, w, w); for (let i = 0; i < w; i += 3) { g.fillStyle = `rgba(90,80,30,${0.05 + Math.random() * 0.1})`; g.fillRect(i, 0, 1.5, w); } g.fillStyle = '#1e1a14'; g.fillRect(0, 0, w, 9); g.fillRect(0, 0, 9, w); g.fillRect(0, w / 2 - 4, w / 2, 9); g.fillRect(w / 2 - 4, w / 2, 9, w / 2); }), 8, 7.5);
    const ceilT = rep(woodT('#3a2414', 'rgba(10,5,2,.9)', 4), 6, 6);
    roomShell(grp, RX, RZ, H, std(0xffffff, { map: tatami, roughness: 0.95 }), null, std(0xffffff, { map: ceilT, roughness: 0.8 }));
    const wood = std(0x2a1a10, { roughness: 0.55 }), woodL = std(0x8a5a30, { roughness: 0.6 }), redL = std(0xa81c1c, { roughness: 0.5 }), black = std(0x121010, { roughness: 0.35 }), bamboo = std(0x6a8a3a, { roughness: 0.6 }), bambooD = std(0x4a6a2a, { roughness: 0.6 }), white = std(0xf2ede0, { roughness: 0.6 }), stone = std(0x6a6a66, { roughness: 0.95 }), gold = std(0xc9a24a, { roughness: 0.3, metalness: 0.7 });
    // стены-сёдзи: светящаяся бумага в деревянной решётке
    const shojiT = cv(256, 256, (g, w) => { g.fillStyle = '#f4ecd4'; g.fillRect(0, 0, w, w); grime(g, w, w, 8, 0.08, '200,170,110'); g.fillStyle = '#2a1a10'; for (let i = 0; i <= 4; i++) { g.fillRect(i * 64 - 3, 0, 6, w); } for (let j = 0; j <= 3; j++) g.fillRect(0, j * 85 - 3, w, 6); g.fillRect(0, w - 70, w, 70); g.fillStyle = '#3a2416'; g.fillRect(6, w - 64, w - 12, 58); });
    const shoji = basic(0xffffff, { map: rep(shojiT, 6, 1) }), shojiZ = basic(0xffffff, { map: rep(shojiT.clone(), 5.5, 1) }); shojiZ.map.needsUpdate = true;
    [[0, -RZ, 0, RX, shoji], [RX, 0, -PI / 2, RZ, shojiZ], [0, RZ, PI, RX, shoji], [-RX, 0, PI / 2, RZ, shojiZ]].forEach(([x, z, r, w, m]) => plane(grp, m, w * 2, H - 0.3, [x, (H - 0.3) / 2, z], [0, r, 0]));
    k.frame = null; [[0, -RZ + 0.06, RX * 2, 0.12], [0, RZ - 0.06, RX * 2, 0.12]].forEach(([x, z, w, d]) => k.box(wood, w, 0.3, d, [x, H - 0.15, z])); [[-RX + 0.06, 0], [RX - 0.06, 0]].forEach(([x, z]) => k.box(wood, 0.12, 0.3, RZ * 2, [x, H - 0.15, z]));
    for (let x = -RX; x <= RX; x += RX / 2) [-1, 1].forEach(s => k.box(wood, 0.16, H, 0.16, [x, H / 2, s * (RZ - 0.08)])); for (let z = -RZ / 2; z <= RZ / 2; z += RZ / 2) [-1, 1].forEach(s => k.box(wood, 0.16, H, 0.16, [s * (RX - 0.08), H / 2, z]));
    for (let x = -6; x <= 6; x += 3) k.box(wood, 0.14, 0.18, RZ * 2, [x, H - 0.09, 0]);
    // суши-бар у дальней стены
    Fr(k, 0, -RZ + 1.3, 0);
    k.box(woodL, 6.4, 0.08, 0.9, [0, 1.02, 0]); k.box(wood, 6.2, 0.98, 0.7, [0, 0.49, -0.05]); k.box(black, 6.2, 0.3, 0.3, [0, 1.25, -0.3]); k.box(std(0xbfe8f0, { roughness: 0.05, transparent: true, opacity: 0.3 }), 6.0, 0.28, 0.02, [0, 1.24, -0.14]);
    const fishM = [0xff7a5a, 0xffa07a, 0xf4f0e4, 0xd8281c, 0xf2c84a, 0x2a2a2a].map(c => std(c, { roughness: 0.5 }));
    for (let x = -2.9; x <= 2.9; x += 0.16) { if (R() < 0.2) continue; k.box(white, 0.09, 0.035, 0.045, [x, 1.13, -0.3 + (R() - 0.5) * 0.14]); k.box(fishM[Math.floor(R() * 5)], 0.1, 0.02, 0.05, [x, 1.158, -0.3]); }
    for (let x = -2.6; x <= 2.6; x += 1.3) { k.cyl(black, 0.17, 0.14, 0.02, [x, 1.07, 0.2], null, 16); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; k.cyl(fishM[5], 0.035, 0.035, 0.04, [x + Math.cos(a) * 0.09, 1.1, 0.2 + Math.sin(a) * 0.09], null, 10); k.cyl(white, 0.026, 0.026, 0.042, [x + Math.cos(a) * 0.09, 1.1, 0.2 + Math.sin(a) * 0.09], null, 10); k.cyl(fishM[i % 5], 0.012, 0.012, 0.044, [x + Math.cos(a) * 0.09, 1.1, 0.2 + Math.sin(a) * 0.09], null, 8); } k.box(woodL, 0.012, 0.012, 0.3, [x + 0.3, 1.066, 0.2], [0, 0.2, 0]); k.box(woodL, 0.012, 0.012, 0.3, [x + 0.33, 1.066, 0.2], [0, 0.05, 0]); k.cyl(white, 0.04, 0.03, 0.035, [x - 0.3, 1.078, 0.15], null, 10); }
    for (let x = -2.6; x <= 2.6; x += 1.3) { k.cyl(redL, 0.2, 0.2, 0.07, [x, 0.6, 0.85], null, 16); k.cyl(wood, 0.03, 0.03, 0.58, [x, 0.3, 0.85], null, 8); k.cyl(wood, 0.18, 0.2, 0.03, [x, 0.015, 0.85], null, 14); }
    // полки с сакэ и чайниками
    k.box(wood, 6.0, 0.05, 0.3, [0, 1.9, -1.05]); k.box(wood, 6.0, 0.05, 0.3, [0, 2.5, -1.05]);
    for (let x = -2.8; x <= 2.8; x += 0.28) { const y = R() < 0.5 ? 1.93 : 2.53, t = R(); if (t < 0.5) { const m = t < 0.25 ? white : std(0x2a4a6a, { roughness: 0.3 }); k.cyl(m, 0.05, 0.06, 0.2, [x, y + 0.1, -1.05], null, 10); k.cyl(m, 0.02, 0.03, 0.08, [x, y + 0.24, -1.05], null, 8); } else if (t < 0.75) { k.sph(black, 0.09, [x, y + 0.08, -1.05], [1, 0.8, 1]); k.cyl(black, 0.012, 0.02, 0.1, [x + 0.1, y + 0.1, -1.05], [0, 0, -0.9], 6); } else k.cyl(redL, 0.06, 0.04, 0.07, [x, y + 0.035, -1.05], null, 10); }
    // норэн над баром и свиток
    k.frame = null;
    const norenT = cv(512, 128, (g, w, h) => { for (let i = 0; i < 5; i++) { g.fillStyle = '#1a2a5a'; g.fillRect(i * 102 + 2, 0, 98, h - 6 - (i % 2) * 6); } g.font = '900 70px serif'; g.fillStyle = '#f4ecd4'; g.textAlign = 'center'; ['寿', '司', '酒', '魚', '茶'].forEach((c, i) => g.fillText(c, i * 102 + 51, 86)); });
    plane(grp, std(0xffffff, { map: norenT, transparent: true, roughness: 0.9, side: T.DoubleSide }), 6.2, 0.9, [0, 3.0, -RZ + 1.75], null);
    const scrollT = cv(128, 320, (g, w, h) => { g.fillStyle = '#efe6cc'; g.fillRect(0, 0, w, h); g.fillStyle = '#8a1a1a'; g.fillRect(0, 0, w, 16); g.fillRect(0, h - 16, w, 16); g.font = '900 64px serif'; g.fillStyle = '#141210'; g.textAlign = 'center'; ['真', '実', '夜'].forEach((c, i) => g.fillText(c, w / 2, 96 + i * 82)); g.fillStyle = '#b01818'; g.fillRect(84, 270, 26, 26); });
    [[-RX + 0.05, 4.2, PI / 2], [RX - 0.05, -3.6, -PI / 2]].forEach(([x, z, ry]) => plane(grp, std(0xffffff, { map: scrollT, roughness: 0.9 }), 0.7, 1.75, [x, 1.95, z], [0, ry, 0]));
    // бумажные фонари
    const lants = [];
    const lantM = std(0xd82a1c, { roughness: 0.6, emissive: 0xff3a1a, emissiveIntensity: 0.55 });
    [[-5.4, -3], [5.4, -3], [-5.4, 3.4], [5.4, 3.4], [0, 5.6], [-2.8, -6.0], [2.8, -6.0], [0, -3.4]].forEach(([x, z], i) => { k.cyl(black, 0.006, 0.006, 0.5, [x, H - 0.25, z], null, 5); k.sph(lantM, 0.26, [x, H - 0.78, z], [1, 1.2, 1]); k.cyl(black, 0.12, 0.12, 0.05, [x, H - 0.48, z], null, 12); k.cyl(black, 0.12, 0.12, 0.05, [x, H - 1.08, z], null, 12); k.cyl(gold, 0.004, 0.004, 0.22, [x, H - 1.2, z], null, 4); lants.push(glowSprite(grp, [x, H - 0.78, z], 1.5, 0xff5a2a, 0.5)); });
    // бамбук в углах, бонсай, камни и галька
    [[-RX + 0.7, -RZ + 0.7], [RX - 0.7, RZ - 0.7], [-RX + 0.7, RZ - 0.7], [RX - 0.7, -RZ + 0.7]].forEach(([x, z]) => { k.box(black, 1.1, 0.3, 1.1, [x, 0.15, z]); k.box(white, 0.98, 0.02, 0.98, [x, 0.305, z]); for (let i = 0; i < 7; i++) { const bx = x + (R() - 0.5) * 0.75, bz = z + (R() - 0.5) * 0.75, hh = 2.0 + R() * 1.3, lean = (R() - 0.5) * 0.08; k.cyl(i % 2 ? bamboo : bambooD, 0.035, 0.045, hh, [bx, 0.3 + hh / 2, bz], [lean, 0, lean], 8); for (let y = 0.7; y < hh; y += 0.42) k.cyl(bambooD, 0.05, 0.05, 0.02, [bx, 0.3 + y, bz], null, 8); for (let q = 0; q < 3; q++) k.sph(bamboo, 0.24, [bx + (R() - 0.5) * 0.3, 0.3 + hh - 0.2 - q * 0.3, bz + (R() - 0.5) * 0.3], [1, 0.05, 0.2], [0, R() * 6, 0.5]); } });
    Fr(k, 5.6, 5.4, 0.3); k.box(wood, 1.0, 0.5, 0.5, [0, 0.25, 0]); k.box(black, 0.5, 0.12, 0.3, [0, 0.56, 0]); k.cyl(std(0x4a3020), 0.04, 0.06, 0.4, [0, 0.8, 0], [0, 0, 0.35], 6); [[-0.16, 1.05], [0.1, 1.12], [-0.02, 0.98], [0.2, 0.95]].forEach(([a, b]) => k.sph(std(0x2f6a34, { roughness: 0.9 }), 0.16, [a, b, 0], [1, 0.55, 0.9]));
    // сакура
    Fr(k, -5.8, 5.6, 0); k.cyl(black, 0.34, 0.26, 0.5, [0, 0.25, 0], null, 12); k.cyl(std(0x3a2618), 0.06, 0.09, 1.6, [0, 1.3, 0], [0, 0, 0.12], 8); k.cyl(std(0x3a2618), 0.035, 0.05, 1.0, [0.3, 2.2, 0], [0, 0, -0.7], 6); k.cyl(std(0x3a2618), 0.03, 0.045, 0.9, [-0.34, 2.1, 0.1], [0.2, 0, 0.8], 6);
    const pink = [0xffb7c8, 0xff9ab4, 0xffd0dc].map(c => std(c, { roughness: 0.9 })); for (let i = 0; i < 60; i++) { const a = R() * 6.283, r = R() * 0.85, y = 1.9 + R() * 0.9; k.sph(pink[i % 3], 0.09 + R() * 0.07, [Math.cos(a) * r, y, Math.sin(a) * r], [1, 0.7, 1]); }
    k.frame = null; for (let i = 0; i < 26; i++) k.box(pink[i % 3], 0.05, 0.003, 0.04, [-5.8 + (R() - 0.5) * 2.6, 0.006, 5.6 + (R() - 0.5) * 2.4], [0, R() * 6, 0]);
    // низкие столики с подушками по бокам
    [[-5.6, 0.2, 0], [5.8, 0.4, 0]].forEach(([x, z, ry]) => { Fr(k, x, z, ry); k.box(black, 1.5, 0.05, 0.9, [0, 0.36, 0]); [[-0.65, -0.35], [0.65, -0.35], [-0.65, 0.35], [0.65, 0.35]].forEach(([a, b]) => k.box(black, 0.07, 0.34, 0.07, [a, 0.17, b])); [[0, -0.85], [0, 0.85], [-0.5, -0.85], [0.5, 0.85]].forEach(([a, b], i) => k.box(i % 2 ? redL : std(0x1a2a5a, { roughness: 0.9 }), 0.5, 0.08, 0.5, [a, 0.04, b], [0, R() * 0.4, 0])); k.sph(black, 0.1, [0.3, 0.46, 0], [1, 0.8, 1]); [[-0.2, 0.2], [0, -0.15], [-0.4, -0.1]].forEach(([a, b]) => k.cyl(white, 0.04, 0.03, 0.05, [a, 0.41, b], null, 10)); k.cyl(white, 0.05, 0.04, 0.2, [0.5, 0.49, 0.2], null, 10); });
    // красные ворота-тории у входа и дорожка
    Fr(k, 0, RZ - 0.5, 0); [-1.3, 1.3].forEach(s => k.cyl(redL, 0.1, 0.12, 2.9, [s, 1.45, 0], null, 12)); k.box(redL, 3.6, 0.16, 0.22, [0, 2.95, 0]); k.box(black, 3.9, 0.1, 0.28, [0, 3.08, 0]); k.box(redL, 3.0, 0.12, 0.16, [0, 2.5, 0]); k.box(black, 0.3, 0.5, 0.04, [0, 2.72, 0.02]);
    k.frame = null; for (let i = 0; i < 5; i++) k.cyl(stone, 0.34, 0.36, 0.04, [(i % 2 - 0.5) * 0.35, 0.02, RZ - 0.9 - i * 0.75], null, 9);
    // каменный фонарь и манэки-нэко на стойке
    Fr(k, 6.6, -5.9, 0); k.cyl(stone, 0.28, 0.32, 0.12, [0, 0.06, 0], null, 6); k.cyl(stone, 0.09, 0.1, 0.7, [0, 0.47, 0], null, 8); k.box(stone, 0.44, 0.08, 0.44, [0, 0.86, 0]); k.box(basic(0xffd890), 0.26, 0.24, 0.26, [0, 1.02, 0]); [[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]].forEach(([a, b]) => k.box(stone, 0.05, 0.26, 0.05, [a, 1.02, b])); k.cyl(stone, 0.04, 0.4, 0.22, [0, 1.26, 0], null, 4, null); k.sph(stone, 0.06, [0, 1.4, 0]);
    const lanternGlow = glowSprite(grp, [6.6, 1.02, -5.9], 1.0, 0xffc060, 0.6);
    Fr(k, 3.0, -RZ + 1.3, 0); k.sph(white, 0.11, [0, 1.17, 0.1], [1, 1.1, 0.9]); k.sph(white, 0.085, [0, 1.33, 0.1]); [-0.05, 0.05].forEach(s => k.cyl(white, 0, 0.03, 0.05, [s, 1.42, 0.1], null, 4)); k.cyl(redL, 0.06, 0.06, 0.015, [0, 1.25, 0.1], null, 10); k.cyl(gold, 0.03, 0.03, 0.01, [0, 1.2, 0.2], [PI / 2, 0, 0], 10);
    const paw = new T.Mesh(new T.CylinderGeometry(0.022, 0.026, 0.14, 8), white); paw.geometry.translate(0, 0.07, 0); paw.position.copy(new T.Vector3(0.1, 1.27, 0.1).applyMatrix4(k.frame)); grp.add(paw);
    k.build(grp);
    return {
      group: grp, table: 'office', lampPos: [0, 3.0, 0], lampDist: 16, moonPos: [0, 5, 10],
      x1: { pos: [0, 2.4, -5.6], color: 0xff5a2a, dist: 9 }, x2: { pos: [0, 2.6, 5.4], color: 0xff7a3a, dist: 8 },
      chair: { frame: 0x1a1210, fr: 0.4, pad: 0x8a1a1a, pr: 0.85 },
      looks: mkLooks({ all: { ambC: 0xfff0d8, sky: 0xffe8c0, gnd: 0x2a2014, lampC: 0xffe0b0, bg: 0x140e08, x1: 0.9, x2: 0.8, paper: 0.95 }, day: { paper: 1 }, night: { bg: 0x050302, paper: 0.16, lampC: 0xff9a6a, x1: 0.8, x2: 0.6 } }),
      update(t, dt, lk, kk) {
        const p = shoji.color.r + (lk.paper - shoji.color.r) * kk; shoji.color.setRGB(p, p * 0.97, p * 0.9); shojiZ.color.copy(shoji.color);
        lants.forEach((l, i) => { l.material.opacity = 0.42 + Math.sin(t / 600 + i) * 0.06; }); lanternGlow.material.opacity = 0.45 + Math.random() * 0.12;
        paw.rotation.x = -0.5 + Math.sin(t / 380) * 0.5;
      },
    };
  }

  /* ===================== Локация 10: винный погреб ===================== */
  function buildCellar() {
    const grp = new T.Group(), k = new Kit(), R = rng(131), RX = 8.2, RZ = 7.4, H = 3.9;
    const brickT = cv(256, 256, (g, w) => { g.fillStyle = '#3a2a22'; g.fillRect(0, 0, w, w); for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { const x = i * 64 + (j % 2) * 32, y = j * 32; g.fillStyle = `hsl(${12 + Math.random() * 12},${32 + Math.random() * 16}%,${20 + Math.random() * 12}%)`; g.fillRect(x + 2, y + 2, 60, 28); } grime(g, w, w, 22, 0.35); speckle(g, w, w, 3000, 0.1); });
    const flagT = rep(cv(256, 256, (g, w) => { g.fillStyle = '#2a2622'; g.fillRect(0, 0, w, w); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = `hsl(30,6%,${22 + Math.random() * 12}%)`; g.fillRect(i * 64 + 2 + Math.random() * 3, j * 64 + 2 + Math.random() * 3, 58, 58); } grime(g, w, w, 16, 0.4); cracks(g, w, w, 5, 0.4); }), 6, 5.5);
    roomShell(grp, RX, RZ, H, std(0xffffff, { map: flagT, roughness: 0.95 }), std(0xffffff, { map: rep(brickT, 7, 2), roughness: 0.92 }), std(0xffffff, { map: rep(brickT.clone(), 7, 6.5), roughness: 0.95, color: 0x8a8078 }));
    const wood = std(0x4a2e1a, { roughness: 0.7 }), woodD = std(0x2a1a0e, { roughness: 0.75 }), iron = std(0x242628, { roughness: 0.5, metalness: 0.6 }), stone = std(0x5a544c, { roughness: 0.95 }), wax = std(0xe8dcc0, { roughness: 0.8 }), cork = std(0xb08a5a, { roughness: 0.9 }), straw = std(0xb89a52, { roughness: 1 }), cheese = std(0xe0b040, { roughness: 0.6 });
    const glass = [0x10301a, 0x1a1208, 0x2a0a10, 0x0c2028].map(c => std(c, { roughness: 0.12, metalness: 0.1 }));
    // сводчатые арки и колонны
    k.frame = null;
    [-4.1, 4.1].forEach(x => [-3.7, 3.7].forEach(z => { k.box(stone, 0.6, 2.4, 0.6, [x, 1.2, z]); k.box(stone, 0.78, 0.16, 0.78, [x, 2.48, z]); k.box(stone, 0.78, 0.2, 0.78, [x, 0.1, z]); }));
    [-3.7, 3.7].forEach(z => { k.tor(stone, 4.1, 0.26, PI, [0, 2.5, z], null, [1, 0.34, 1]); }); [-4.1, 4.1].forEach(x => k.tor(stone, 3.7, 0.26, PI, [x, 2.5, 0], [0, PI / 2, 0], [1, 0.38, 1]));
    [-1, 1].forEach(s => { k.tor(stone, 2.05, 0.22, PI, [s * 6.15, 2.5, -3.7], null, [1, 0.6, 1]); k.tor(stone, 2.05, 0.22, PI, [s * 6.15, 2.5, 3.7], null, [1, 0.6, 1]); });
    // большие бочки на стеллажах вдоль дальней стены
    const bigBarrel = (x, y, z, ry, r) => { Fr(k, x, z, ry, y); k.cyl(wood, r, r, 1.5, [0, 0, 0], [PI / 2, 0, 0], 18); k.cyl(wood, r * 1.1, r * 1.1, 0.8, [0, 0, 0], [PI / 2, 0, 0], 18); [-0.62, -0.25, 0.25, 0.62].forEach(o => k.cyl(iron, r * (1.11 - Math.abs(o) * 0.13), r * (1.11 - Math.abs(o) * 0.13), 0.05, [0, 0, o], [PI / 2, 0, 0], 18)); k.cyl(woodD, r * 0.93, r * 0.93, 0.02, [0, 0, 0.75], [PI / 2, 0, 0], 18); k.cyl(iron, 0.025, 0.035, 0.14, [0, -r * 0.55, 0.82], [PI / 2, 0, 0], 8); k.box(iron, 0.02, 0.07, 0.02, [0, -r * 0.5, 0.88]); };
    for (let x = -6.4; x <= 6.4; x += 1.6) { bigBarrel(x, 0.75, -RZ + 0.9, 0, 0.62); k.frame = null; k.box(woodD, 0.12, 0.2, 1.5, [x - 0.4, 0.1, -RZ + 0.9]); k.box(woodD, 0.12, 0.2, 1.5, [x + 0.4, 0.1, -RZ + 0.9]); }
    for (let x = -5.6; x <= 5.6; x += 1.6) bigBarrel(x, 1.82, -RZ + 0.9, 0, 0.56);
    // стойки с бутылками по боковым стенам
    const rack = (x, z, ry, w) => { Fr(k, x, z, ry); k.box(woodD, w, 2.6, 0.04, [0, 1.3, -0.2]); k.box(wood, 0.06, 2.6, 0.42, [-w / 2, 1.3, 0]); k.box(wood, 0.06, 2.6, 0.42, [w / 2, 1.3, 0]); for (let r = 0; r < 9; r++) { const y = 0.12 + r * 0.29; k.box(wood, w, 0.03, 0.4, [0, y, 0]); for (let bx = -w / 2 + 0.12; bx < w / 2 - 0.08; bx += 0.125) { if (R() < 0.14) continue; const gm = glass[Math.floor(R() * 4)]; k.cyl(gm, 0.046, 0.046, 0.3, [bx, y + 0.065, -0.02], [PI / 2, 0, 0], 8); k.cyl(gm, 0.017, 0.03, 0.1, [bx, y + 0.065, 0.17], [PI / 2, 0, 0], 6); k.cyl(R() < 0.5 ? cork : std(0x7a1a1a, { roughness: 0.5 }), 0.019, 0.019, 0.03, [bx, y + 0.065, 0.225], [PI / 2, 0, 0], 6); } } k.box(wood, w + 0.1, 0.08, 0.46, [0, 2.64, 0]); };
    [-4.8, -2.4, 0, 2.4, 4.8].forEach(z => { rack(-RX + 0.26, z, PI / 2, 2.2); rack(RX - 0.26, z, -PI / 2, 2.2); });
    // дегустационный стол, сыр, бокалы, ящики, солома
    Fr(k, -5.4, 4.9, 0.4); k.box(wood, 1.8, 0.08, 0.9, [0, 0.82, 0]); [[-0.8, -0.36], [0.8, -0.36], [-0.8, 0.36], [0.8, 0.36]].forEach(([a, b]) => k.box(woodD, 0.09, 0.8, 0.09, [a, 0.4, b])); k.cyl(cheese, 0.2, 0.2, 0.1, [-0.4, 0.91, 0], null, 16); k.cyl(cheese, 0.2, 0.2, 0.1, [-0.36, 1.01, 0.02], null, 16, null); k.box(cheese, 0.16, 0.08, 0.12, [-0.05, 0.9, 0.22], [0, 0.6, 0]);
    [0.2, 0.45, 0.7].forEach((x, i) => { k.cyl(glass[i], 0.045, 0.05, 0.26, [x, 0.99, -0.15], null, 10); k.cyl(glass[i], 0.016, 0.03, 0.1, [x, 1.17, -0.15], null, 8); });
    const wg = std(0xffffff, { roughness: 0.05, transparent: true, opacity: 0.3 }), wine = std(0x6a0a1a, { roughness: 0.2 }); [[0.3, 0.2], [0.55, 0.25], [0.1, 0.3]].forEach(([x, z]) => { k.cyl(wg, 0.035, 0.035, 0.008, [x, 0.864, z], null, 10); k.cyl(wg, 0.005, 0.005, 0.09, [x, 0.91, z], null, 5); k.cyl(wg, 0.04, 0.025, 0.09, [x, 1.0, z], null, 10); k.cyl(wine, 0.032, 0.022, 0.04, [x, 0.985, z], null, 10); });
    [[-0.7, 1.0], [0.6, 1.05], [0, -1.0]].forEach(([a, b]) => { k.cyl(wood, 0.2, 0.2, 0.05, [a, 0.5, b], null, 12); [0, 2.1, 4.2].forEach(q => k.cyl(woodD, 0.025, 0.025, 0.5, [a + Math.cos(q) * 0.12, 0.25, b + Math.sin(q) * 0.12], null, 6)); });
    const crate = (x, z, s, y, ry) => { Fr(k, x, z, ry || 0, y || 0); k.box(wood, s * 1.3, s * 0.7, s, [0, s * 0.35, 0]); [0.1, 0.5].forEach(yy => { k.box(woodD, s * 1.34, 0.06, 0.03, [0, s * yy + 0.05, s / 2]); k.box(woodD, s * 1.34, 0.06, 0.03, [0, s * yy + 0.05, -s / 2]); }); for (let i = 0; i < 4; i++) { k.cyl(glass[i], 0.045, 0.045, 0.2, [-s * 0.45 + i * s * 0.3, s * 0.7 + 0.02, 0], null, 8); k.cyl(glass[i], 0.017, 0.03, 0.1, [-s * 0.45 + i * s * 0.3, s * 0.7 + 0.17, 0], null, 6); } };
    crate(5.0, 5.6, 0.7, 0, 0.2); crate(6.1, 5.4, 0.7, 0, -0.3); crate(5.5, 5.5, 0.65, 0.49, 0.1); crate(-1.6, 6.3, 0.7, 0, 0);
    k.frame = null; for (let i = 0; i < 40; i++) k.box(straw, 0.4, 0.006, 0.012, [5.4 + (R() - 0.5) * 2.6, 0.006, 5.2 + (R() - 0.5) * 1.8], [0, R() * 6, 0]);
    // лестница наверх и дверь
    Fr(k, 0, RZ - 0.9, PI); for (let i = 0; i < 7; i++) k.box(stone, 1.8, 0.2, 0.34, [0, 0.1 + i * 0.2, -0.75 + i * 0.3 - 0.9]); k.box(woodD, 1.3, 2.1, 0.1, [0, 2.45, -0.86 + 0.02]); k.box(iron, 1.3, 0.07, 0.12, [0, 2.0, -0.85]); k.box(iron, 1.3, 0.07, 0.12, [0, 3.0, -0.85]); k.tor(iron, 0.08, 0.015, 0, [0.42, 2.5, -0.78]);
    // свечи на бочках-столиках и настенные факелы
    const fl = [];
    k.frame = null; [[-2.2, 5.9], [2.6, 5.8], [5.9, -0.2 + 6 - 6], [-5.9, 1.2]].forEach(([x, z]) => { k.cyl(wood, 0.32, 0.32, 0.86, [x, 0.43, z], null, 14); k.cyl(wood, 0.36, 0.36, 0.44, [x, 0.43, z], null, 14); [0.15, 0.7].forEach(y => k.cyl(iron, 0.345, 0.345, 0.04, [x, y, z], null, 14)); [[0, 0, 0.2], [0.1, 0.06, 0.13], [-0.08, 0.08, 0.1]].forEach(([a, b, hh]) => { k.cyl(wax, 0.025, 0.03, hh, [x + a, 0.86 + hh / 2, z + b], null, 8); const f = glowSprite(grp, [x + a, 0.9 + hh + 0.03, z + b], 0.2, 0xffb050, 0.9); f.userData = { candle: 1 }; fl.push(f); }); });
    const torch = []; [[-RX + 0.3, -3.6], [-RX + 0.3, 1.2], [RX - 0.3, -1.2], [RX - 0.3, 3.6]].forEach(([x, z]) => { k.cyl(iron, 0.02, 0.02, 0.4, [x, 2.95, z], [0, 0, x < 0 ? -0.5 : 0.5], 6); k.cyl(woodD, 0.04, 0.025, 0.4, [x + (x < 0 ? 0.14 : -0.14), 3.1, z], null, 8); fireAt(grp, torch, x + (x < 0 ? 0.14 : -0.14), 3.3, z, 0.55); });
    // паутина
    const webT = cv(128, 128, g => { g.clearRect(0, 0, 128, 128); g.strokeStyle = 'rgba(230,230,230,.5)'; g.lineWidth = 1; for (let i = 0; i <= 6; i++) { const a = i / 6 * PI / 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 128, Math.sin(a) * 128); g.stroke(); } for (let r = 20; r < 128; r += 20) { g.beginPath(); g.arc(0, 0, r, 0, PI / 2); g.stroke(); } });
    const webM = basic(0xffffff, { map: webT, transparent: true, side: T.DoubleSide, depthWrite: false });
    [[-RX + 0.02, H, -RZ + 0.02, PI / 2], [RX - 0.02, H, RZ - 0.02, -PI / 2]].forEach(([x, y, z, ry]) => { const p = new T.Mesh(new T.PlaneGeometry(1.6, 1.6), webM); p.position.set(x + (x < 0 ? 0.6 : -0.6), y - 0.8, z + (z < 0 ? 0.05 : -0.05)); p.rotation.set(0, z < 0 ? 0 : PI, x < 0 === z < 0 ? -PI / 2 : PI); grp.add(p); });
    k.build(grp);
    return {
      group: grp, table: 'ruins', lampPos: [0, 3.2, 0], lampDist: 14, moonPos: [0, 4, 10],
      x1: { pos: [-7.4, 3.0, -1.2], color: 0xff8a30, dist: 9 }, x2: { pos: [7.4, 3.0, 1.2], color: 0xff8a30, dist: 9 },
      chair: { frame: 0x3a2414, fr: 0.75, pad: 0x4a1a20, pr: 0.9 },
      looks: mkLooks({ all: { ambC: 0xffd8b0, sky: 0xffc890, gnd: 0x100a06, lampC: 0xffb060, bg: 0x090605, amb: 0.2, hemi: 0.26, lamp: 1.2, x1: 1.2, x2: 1.2, fog: [9, 26] }, day: { amb: 0.24, hemi: 0.3 }, night: { amb: 0.04, hemi: 0.06, bg: 0x030202, x1: 0.8, x2: 0.8, lamp: 0.1 } }),
      flicker(t) { return 0.88 + Math.sin(t / 90) * 0.06 + Math.random() * 0.07; },
      update(t) { fireTick(torch, t); fl.forEach(f => { const s = 1 + Math.random() * 0.18; f.scale.set(0.18 * s, 0.28 * s, 1); }); },
    };
  }
