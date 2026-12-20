
  /* ===================== доп. детали старых локаций ===================== */
  function extraOffice(res) {
    const grp = res.group, k = new Kit(), X = 8.1;
    const gray = std(0x6a7078, { roughness: 0.5, metalness: 0.4 }), dark = std(0x15181c, { roughness: 0.5 }), white = std(0xd8dcde, { roughness: 0.6 }), blue = std(0x5aa0d8, { roughness: 0.1, transparent: true, opacity: 0.55 }), green = std(0x2a6a34, { roughness: 0.8 }), pot = std(0x5a3a28, { roughness: 0.9 }), wood = std(0x4a3626, { roughness: 0.6 }), paper = std(0xe8e4d8, { roughness: 0.9 }), red = std(0xa02020, { roughness: 0.5 });
    // шкафы-картотеки вдоль левой стены
    [-5.2, -4.3, -3.4].forEach((z, i) => { Fr(k, -X, z, PI / 2); k.box(gray, 0.8, 1.5 + (i === 1 ? 0.4 : 0), 0.6, [0, 0.75 + (i === 1 ? 0.2 : 0), 0]); for (let j = 0; j < 4; j++) { k.box(dark, 0.72, 0.02, 0.02, [0, 0.2 + j * 0.37, 0.31]); k.box(white, 0.2, 0.04, 0.03, [0, 0.36 + j * 0.37, 0.31]); } if (i !== 1) { k.box(paper, 0.5, 0.2, 0.36, [0, 1.6, 0]); k.box(wood, 0.4, 0.28, 0.3, [0.1, 1.84, 0], [0, 0.3, 0]); } });
    // кулер
    Fr(k, -X, -1.6, PI / 2); k.box(white, 0.42, 1.05, 0.42, [0, 0.52, 0]); k.cyl(blue, 0.17, 0.17, 0.42, [0, 1.3, 0], null, 14); k.sph(blue, 0.17, [0, 1.51, 0], [1, 0.5, 1]); k.box(dark, 0.3, 0.2, 0.03, [0, 0.8, 0.21]); k.box(red, 0.05, 0.05, 0.05, [-0.07, 0.86, 0.23]); k.box(blue, 0.05, 0.05, 0.05, [0.07, 0.86, 0.23]);
    // копир
    Fr(k, -X + 0.1, 1.2, PI / 2); k.box(white, 1.0, 0.9, 0.7, [0, 0.45, 0]); k.box(gray, 1.04, 0.1, 0.74, [0, 0.95, 0]); k.box(dark, 0.9, 0.05, 0.5, [0, 1.02, 0], [0.08, 0, 0]); k.box(white, 0.6, 0.03, 0.34, [0.75, 0.6, 0]); k.box(paper, 0.3, 0.02, 0.21, [0.75, 0.63, 0]); k.box(dark, 0.3, 0.1, 0.02, [-0.25, 0.8, 0.36]);
    const led = glowSprite(grp, [-X + 0.47, 0.8, 1.45], 0.14, 0x40ff60, 0.9);
    // доска с планом и пробковая доска
    const wb = cv(512, 300, (g, w, h) => { g.fillStyle = '#eef0ee'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1a3a8a'; g.lineWidth = 3; g.font = 'bold 30px Arial'; g.fillStyle = '#a01818'; g.fillText('КТО МАФИЯ?', 20, 40); [[90, 120], [250, 90], [410, 130], [170, 220], [340, 230]].forEach(([x, y], i, a) => { g.strokeRect(x - 34, y - 24, 68, 48); g.fillStyle = '#333'; g.font = '32px Arial'; g.fillText('?', x - 8, y + 11); if (i) { g.beginPath(); g.moveTo(a[i - 1][0], a[i - 1][1]); g.lineTo(x, y); g.strokeStyle = '#c02020'; g.stroke(); g.strokeStyle = '#1a3a8a'; } }); });
    Fr(k, -X - 0.42, 4.4, PI / 2); k.box(gray, 2.5, 1.5, 0.05, [0, 1.9, 0]); plane(grp, basic(0xb8bcb8, { map: wb }), 2.36, 1.38, [-X - 0.38, 1.9, 4.4], [0, PI / 2, 0]); k.box(gray, 2.5, 0.05, 0.12, [0, 1.14, 0.06]);
    // серверная стойка и растения (правая стена)
    Fr(k, X, -4.6, -PI / 2); k.box(dark, 0.8, 2.1, 0.8, [0, 1.05, 0]); for (let j = 0; j < 8; j++) k.box(gray, 0.68, 0.16, 0.02, [0, 0.3 + j * 0.22, 0.4]);
    const leds = []; for (let j = 0; j < 8; j++) for (let i = 0; i < 3; i++) leds.push(glowSprite(grp, [X - 0.42, 0.3 + j * 0.22, -4.6 - 0.24 + i * 0.09], 0.07, i === 2 ? 0xffb020 : 0x30ff60, 0.9));
    const plant = (x, z, s) => { Fr(k, x, z, 0); k.cyl(pot, 0.24 * s, 0.18 * s, 0.4 * s, [0, 0.2 * s, 0], null, 12); for (let i = 0; i < 9; i++) { const a = i * 0.7, t = 0.35 + (i % 3) * 0.2; k.sph(green, 0.12 * s, [Math.sin(a) * t * 0.5 * s, (0.6 + t * 1.1) * s, Math.cos(a) * t * 0.5 * s], [0.5, 2.6, 1], [0.5 * Math.cos(a), a, -0.5 * Math.sin(a)]); } };
    plant(X - 0.3, -2.6, 1.2); plant(X - 0.3, 6.6, 1); plant(-X + 0.3, 6.9, 1.3);
    // диван для посетителей, столик с журналами, вешалка, урны
    Fr(k, X - 0.25, 3.2, -PI / 2); const lth = std(0x1c2228, { roughness: 0.45 }); k.box(lth, 2.4, 0.4, 0.8, [0, 0.3, 0]); k.box(lth, 2.4, 0.6, 0.2, [0, 0.75, -0.32]); [-1.25, 1.25].forEach(s => k.box(lth, 0.18, 0.62, 0.8, [s, 0.42, 0])); [-0.6, 0.6].forEach(s => k.box(std(0x242c34, { roughness: 0.5 }), 1.1, 0.12, 0.6, [s, 0.54, 0.06]));
    Fr(k, X - 1.6, 3.2, 0); k.box(std(0x90a8b0, { roughness: 0.1, transparent: true, opacity: 0.5 }), 0.6, 0.03, 1.2, [0, 0.42, 0]); [[-0.25, -0.5], [0.25, -0.5], [-0.25, 0.5], [0.25, 0.5]].forEach(([a, b]) => k.cyl(gray, 0.02, 0.02, 0.42, [a, 0.21, b], null, 6)); k.box(paper, 0.22, 0.02, 0.3, [0, 0.45, 0.2], [0, 0.3, 0]); k.box(red, 0.22, 0.015, 0.3, [0.05, 0.445, -0.25], [0, -0.2, 0]);
    Fr(k, X - 0.4, 0.4, 0); k.cyl(dark, 0.03, 0.03, 1.8, [0, 0.9, 0], null, 8); k.cyl(dark, 0.25, 0.28, 0.04, [0, 0.02, 0], null, 12); for (let i = 0; i < 4; i++) k.cyl(dark, 0.015, 0.015, 0.3, [Math.sin(i * PI / 2) * 0.12, 1.72, Math.cos(i * PI / 2) * 0.12], [0.9 * Math.cos(i * PI / 2), 0, -0.9 * Math.sin(i * PI / 2)], 5); k.cyl(std(0x3a3226, { roughness: 0.9 }), 0.16, 0.28, 0.9, [0.14, 1.2, 0.1], null, 10, [1, 1, 0.45]); k.cyl(dark, 0.2, 0.2, 0.03, [-0.02, 1.86, 0], null, 14); k.cyl(dark, 0.12, 0.13, 0.12, [-0.02, 1.92, 0], null, 14);
    [[-X + 0.4, 2.4], [X - 0.4, -1.4]].forEach(([x, z]) => { Fr(k, x, z, 0); k.cyl(dark, 0.17, 0.13, 0.36, [0, 0.18, 0], null, 12); k.sph(paper, 0.07, [0.03, 0.36, 0]); k.sph(paper, 0.06, [-0.05, 0.34, 0.05]); });
    // часы на стене
    const clk = cv(128, 128, g => { g.fillStyle = '#e8e8e4'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 6; g.stroke(); for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.lineWidth = 3; g.beginPath(); g.moveTo(64 + Math.sin(a) * 46, 64 - Math.cos(a) * 46); g.lineTo(64 + Math.sin(a) * 54, 64 - Math.cos(a) * 54); g.stroke(); } g.lineWidth = 5; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 24); g.moveTo(64, 64); g.lineTo(40, 76); g.stroke(); });
    plane(grp, basic(0xb0b0b0, { map: clk, transparent: true }), 0.55, 0.55, [X + 0.4, 2.7, 0.4], [0, -PI / 2, 0]);
    k.build(grp);
    const up = res.update; res.update = function (t, dt, lk, kk, look) { if (up) up.call(this, t, dt, lk, kk, look); leds.forEach((l, i) => { l.material.opacity = ((t / 180 + i * 7.3) % 5) < 3.4 ? 0.9 : 0.1; }); led.material.opacity = 0.5 + 0.4 * Math.sin(t / 600); };
    return res;
  }

  function extraPrison(res) {
    const grp = res.group, k = new Kit(), X = 9.3, Z = 7.9;
    const steel = std(0x5a6066, { roughness: 0.45, metalness: 0.7 }), dark = std(0x16181a, { roughness: 0.6 }), wood = std(0x5a4630, { roughness: 0.85 }), orange = std(0xd86a1a, { roughness: 0.85 }), white = std(0xc8c8c0, { roughness: 0.7 }), red = std(0xa82020, { roughness: 0.5 }), yellow = std(0xd8b020, { roughness: 0.6 }), rubber = std(0x101010, { roughness: 0.9 });
    // скамьи и штанга (спортуголок)
    Fr(k, -X + 1.4, 3.6, PI / 2); k.box(rubber, 0.45, 0.1, 1.5, [0, 0.5, 0]); [[-0.18, -0.6], [0.18, -0.6], [-0.18, 0.6], [0.18, 0.6]].forEach(([a, b]) => k.cyl(steel, 0.025, 0.025, 0.46, [a, 0.23, b], null, 6)); [-0.5, 0.5].forEach(s => k.cyl(steel, 0.03, 0.03, 1.1, [s, 0.55, -0.6], null, 6)); k.cyl(steel, 0.022, 0.022, 1.9, [0, 1.08, -0.6], [0, 0, PI / 2], 8); [-0.78, 0.78].forEach(s => { k.cyl(rubber, 0.24, 0.24, 0.07, [s, 1.08, -0.6], [0, 0, PI / 2], 16); k.cyl(rubber, 0.18, 0.18, 0.05, [s + Math.sign(s) * 0.07, 1.08, -0.6], [0, 0, PI / 2], 16); });
    [[-X + 0.8, 5.4], [-X + 1.3, 5.7], [-X + 0.7, 6.1]].forEach(([x, z], i) => { Fr(k, x, z, i); k.cyl(steel, 0.02, 0.02, 0.36, [0, 0.09, 0], [0, 0, PI / 2], 6); [-0.17, 0.17].forEach(s => k.cyl(rubber, 0.09, 0.09, 0.07, [s, 0.09, 0], [0, 0, PI / 2], 10)); });
    // баскетбольное кольцо на правой стене и мяч
    Fr(k, X + 0.55, 2.0, -PI / 2); k.box(white, 1.5, 1.0, 0.05, [0, 3.5, 0]); k.box(red, 0.5, 0.36, 0.01, [0, 3.3, 0.03]); k.box(white, 0.42, 0.28, 0.012, [0, 3.3, 0.032]); k.tor(orange, 0.24, 0.018, 0, [0, 3.1, 0.3], [PI / 2, 0, 0]); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; k.cyl(white, 0.006, 0.006, 0.4, [Math.sin(a) * 0.2, 2.9, 0.3 + Math.cos(a) * 0.2], [0.18 * Math.cos(a), 0, -0.18 * Math.sin(a)], 4); }
    k.frame = null; k.sph(orange, 0.13, [X - 1.6, 0.13, 3.4]);
    // столы столовой с подносами
    [[5.6, 5.6, 0.3], [-4.6, 6.2, -0.2]].forEach(([x, z, ry]) => { Fr(k, x, z, ry); k.box(steel, 2.0, 0.06, 0.8, [0, 0.76, 0]); [-0.8, 0.8].forEach(s => { k.cyl(steel, 0.04, 0.04, 0.76, [s, 0.38, 0], null, 8); k.box(steel, 0.06, 0.04, 1.9, [s, 0.03, 0]); }); [-0.72, 0.72].forEach(s => { k.box(steel, 2.0, 0.05, 0.3, [0, 0.45, s]); }); [-0.5, 0.4].forEach((s, i) => { k.box(orange, 0.42, 0.02, 0.3, [s, 0.8, 0.1 * (i ? -1 : 1)], [0, 0.2 * i, 0]); k.cyl(white, 0.05, 0.04, 0.09, [s + 0.12, 0.855, 0], null, 10); k.cyl(white, 0.09, 0.07, 0.03, [s - 0.06, 0.825, 0], null, 12); }); });
    // телефон-автомат, шкафчики, камера наблюдения, прожектор, сирена
    Fr(k, -X - 0.5, -1.0, PI / 2); k.box(steel, 0.5, 0.75, 0.2, [0, 1.5, 0.1]); k.box(dark, 0.36, 0.2, 0.02, [0, 1.68, 0.21]); k.box(dark, 0.08, 0.3, 0.07, [-0.2, 1.5, 0.24]); for (let i = 0; i < 12; i++) k.box(white, 0.045, 0.045, 0.02, [-0.03 + (i % 3) * 0.07, 1.5 - Math.floor(i / 3) * 0.07, 0.21]); k.cyl(dark, 0.008, 0.008, 0.5, [-0.2, 1.15, 0.24], null, 4);
    for (let i = 0; i < 5; i++) { Fr(k, -X - 0.3, -3.4 - i * 0.52, PI / 2); k.box(i % 2 ? std(0x3a5a6a, { roughness: 0.6, metalness: 0.3 }) : std(0x4a6a7a, { roughness: 0.6, metalness: 0.3 }), 0.5, 1.9, 0.5, [0, 0.95, 0]); for (let j = 0; j < 3; j++) k.box(dark, 0.3, 0.015, 0.01, [0, 1.6 + j * 0.05, 0.255]); k.box(yellow, 0.04, 0.07, 0.03, [0.17, 1.0, 0.26]); }
    const cams = []; [[-X - 0.3, 5.2, 4.0, PI / 2], [X + 0.3, 5.2, -3.0, -PI / 2]].forEach(([x, y, z, ry]) => { Fr(k, x, z, ry, y); k.box(dark, 0.08, 0.08, 0.4, [0, 0, 0.2]); k.box(white, 0.16, 0.14, 0.36, [0, -0.12, 0.5], [0.5, 0.5, 0]); cams.push(glowSprite(grp, [x + Math.sin(ry) * 0.7, y - 0.22, z + Math.cos(ry) * 0.7], 0.12, 0xff2020, 1)); });
    k.frame = null; k.cyl(red, 0.14, 0.16, 0.2, [0, 5.9, Z + 0.3], null, 12); const siren = glowSprite(grp, [0, 5.9, Z + 0.1], 1.2, 0xff2020, 0);
    // бочки, швабра с ведром, жёлтая табличка
    [[X - 0.8, -6.6], [X - 1.5, -6.9], [X - 0.9, -5.8]].forEach(([x, z], i) => { k.cyl(i === 1 ? std(0x2a4a7a, { roughness: 0.6, metalness: 0.4 }) : steel, 0.3, 0.3, 0.9, [x, 0.45, z], null, 14); [0.25, 0.65].forEach(y => k.cyl(dark, 0.31, 0.31, 0.03, [x, y, z], null, 14)); });
    Fr(k, X - 0.9, 6.6, 0.4); k.cyl(yellow, 0.2, 0.16, 0.3, [0, 0.15, 0], null, 12); k.cyl(wood, 0.016, 0.016, 1.5, [0.06, 0.8, 0], [0, 0, -0.12], 6); k.box(white, 0.3, 0.06, 0.1, [0, 0.08, 0]);
    Fr(k, X - 2.2, 6.2, -0.5); [-1, 1].forEach(s => k.box(yellow, 0.34, 0.62, 0.02, [0, 0.3, s * 0.1], [s * 0.3, 0, 0]));
    k.build(grp);
    const up = res.update; res.update = function (t, dt, lk, kk, look) { if (up) up.call(this, t, dt, lk, kk, look); cams.forEach((c, i) => { c.material.opacity = Math.sin(t / 500 + i * 2) > 0 ? 1 : 0.1; }); siren.material.opacity = look === 'night' ? 0.35 + 0.35 * Math.sin(t / 260) : 0; };
    return res;
  }

  function extraRuins(res) {
    const grp = res.group, k = new Kit(), R = rng(555), X = 10.2, Z = 8.2;
    const rust = std(0x6a3a22, { roughness: 0.85, metalness: 0.3 }), rustD = std(0x3a2216, { roughness: 0.9 }), dark = std(0x121212, { roughness: 0.8 }), wood = std(0x5a4a36, { roughness: 0.95 }), cloth = std(0x4a5a3a, { roughness: 1 }), glass = std(0x7a9098, { roughness: 0.15, transparent: true, opacity: 0.4 }), steel = std(0x70767a, { roughness: 0.5, metalness: 0.6 }), blue = std(0x2a4a6a, { roughness: 0.7, metalness: 0.3 }), green = std(0x3a5a2a, { roughness: 0.9 });
    // остов автомобиля
    Fr(k, -6.6, 5.2, 0.9); k.box(rust, 1.7, 0.5, 3.9, [0, 0.6, 0]); k.box(rust, 1.5, 0.55, 1.9, [0, 1.12, -0.2]); k.box(glass, 1.4, 0.4, 0.04, [0, 1.12, 0.78], [-0.45, 0, 0]); k.box(dark, 1.52, 0.36, 1.3, [0, 1.14, -0.2]); k.box(rustD, 1.6, 0.06, 1.2, [0, 0.95, 1.45], [0.5, 0, 0]); k.box(dark, 1.3, 0.3, 0.8, [0, 0.7, 1.4]);
    [[-0.85, 1.25, 1], [0.85, 1.25, 0], [-0.85, -1.25, 1], [0.85, -1.25, 1]].forEach(([a, b, tire]) => { if (tire) k.cyl(dark, 0.36, 0.36, 0.24, [a, 0.36, b], [0, 0, PI / 2], 14); else { k.cyl(rustD, 0.2, 0.2, 0.2, [a, 0.36, b], [0, 0, PI / 2], 10); k.box(wood, 0.3, 0.3, 0.4, [a, 0.12, b]); } }); [-0.6, 0.6].forEach(s => k.sph(std(0x9a9a80, { roughness: 0.3 }), 0.13, [s, 0.68, 1.94], [1, 1, 0.3]));
    // бочки с огнём
    const fires = []; [[6.4, 4.6], [-3.6, -6.4]].forEach(([x, z]) => { k.frame = null; k.cyl(rust, 0.36, 0.33, 0.95, [x, 0.48, z], null, 14); [0.25, 0.7].forEach(y => k.cyl(rustD, 0.37, 0.37, 0.04, [x, y, z], null, 14)); fireAt(grp, fires, x, 0.95, z, 1.1); });
    // поддоны, ящики, покрышки
    [[7.6, -4.6, 0.2, 3], [3.4, 6.9, 1.2, 2], [-8.4, -2.0, 0.6, 4]].forEach(([x, z, ry, n]) => { for (let j = 0; j < n; j++) { Fr(k, x + (R() - 0.5) * 0.15, z + (R() - 0.5) * 0.15, ry + (R() - 0.5) * 0.3, j * 0.16); for (let i = 0; i < 5; i++) k.box(wood, 0.2, 0.03, 1.2, [-0.5 + i * 0.25, 0.14, 0]); [-0.5, 0, 0.5].forEach(s => k.box(wood, 1.2, 0.1, 0.1, [0, 0.07, s])); } });
    Fr(k, 7.6, -4.6, 0.5, 0.5); k.box(wood, 0.7, 0.6, 0.7, [0, 0.3, 0]); k.box(rustD, 0.74, 0.05, 0.74, [0, 0.3, 0]);
    // старый диван и телевизор
    Fr(k, 8.6, 0.6, -PI / 2 + 0.15); k.box(cloth, 2.2, 0.38, 0.9, [0, 0.3, 0]); k.box(cloth, 2.2, 0.7, 0.22, [0, 0.7, -0.36], [-0.12, 0, 0]); [-1.15, 1.15].forEach(s => k.box(cloth, 0.2, 0.6, 0.9, [s, 0.4, 0])); k.box(std(0x6a5a3a, { roughness: 1 }), 0.7, 0.14, 0.6, [-0.5, 0.56, 0.05], [0, 0.2, 0.1]); k.cyl(steel, 0.02, 0.02, 0.3, [0.5, 0.6, 0.2], [0.5, 0, 0.4], 5);
    Fr(k, 6.6, 0.9, PI / 2 + 0.3); k.box(wood, 0.8, 0.4, 0.5, [0, 0.2, 0]); k.box(dark, 0.7, 0.55, 0.5, [0, 0.68, 0]); const tvM = basic(0x9ab0c0, { map: cv(64, 48, g => { for (let i = 0; i < 3072; i++) { const v = Math.random() * 255 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(i % 64, i / 64 | 0, 1, 1); } }) }); const tv = plane(grp, tvM, 0.52, 0.4, new T.Vector3(0, 0.7, 0.256).applyMatrix4(k.frame).toArray(), [0, PI / 2 + 0.3, 0]); [-1, 1].forEach(s => k.cyl(steel, 0.006, 0.006, 0.5, [s * 0.12, 1.18, -0.1], [0, 0, -s * 0.5], 4));
    // тележка из супермаркета
    Fr(k, -8.0, -6.0, 2.2); [[-0.25, 0.42], [0.25, 0.42], [-0.25, 0.92], [0.25, 0.92]].forEach(([a, y]) => k.cyl(steel, 0.008, 0.008, 0.9, [a, y, 0], [PI / 2, 0, 0], 4)); for (let i = 0; i < 7; i++) { k.cyl(steel, 0.006, 0.006, 0.5, [-0.25, 0.67, -0.45 + i * 0.15], null, 4); k.cyl(steel, 0.006, 0.006, 0.5, [0.25, 0.67, -0.45 + i * 0.15], null, 4); } for (let i = 0; i < 4; i++) { k.cyl(steel, 0.006, 0.006, 0.5, [0, 0.42, -0.4 + i * 0.27], [0, 0, PI / 2], 4); } k.cyl(std(0xa02020, { roughness: 0.6 }), 0.015, 0.015, 0.52, [0, 1.02, -0.55], [0, 0, PI / 2], 6); [[-0.22, -0.4], [0.22, -0.4], [-0.22, 0.4], [0.22, 0.4]].forEach(([a, b]) => { k.cyl(steel, 0.008, 0.008, 0.34, [a, 0.24, b], null, 4); k.cyl(dark, 0.05, 0.05, 0.03, [a, 0.05, b], [0, 0, PI / 2], 8); });
    // арматура из пола, трубы, мешки, сорняки, бутылки
    k.frame = null; for (let i = 0; i < 10; i++) { const x = -1 + R() * 3 + 7.0 - 14 * (i % 2), z = -7.2 + R() * 1.2; k.cyl(rustD, 0.012, 0.012, 0.5 + R() * 0.9, [x, 0.4, z], [(R() - 0.5) * 0.6, 0, (R() - 0.5) * 0.6], 4); }
    [[-5.4, -7.3, 0.1], [-5.2, -6.9, -0.05], [-5.3, -7.1, 0.02]].forEach(([x, z, ry], i) => { Fr(k, x, z, ry, i === 2 ? 0.36 : 0); k.cyl(i === 1 ? blue : rust, 0.19, 0.19, 3.2, [0, 0.19, 0], [0, 0, PI / 2], 12); k.cyl(dark, 0.16, 0.16, 3.22, [0, 0.19, 0], [0, 0, PI / 2], 10); });
    [[2.2, -7.2], [2.9, -7.0], [2.5, -7.25]].forEach(([x, z], i) => { Fr(k, x, z, i * 0.7, i === 2 ? 0.32 : 0); k.sph(std(0x8a8474, { roughness: 1 }), 0.4, [0, 0.18, 0], [1.15, 0.45, 0.75]); });
    for (let i = 0; i < 46; i++) { const a = R() * 6.283, r = 5.6 + R() * 4.6, x = Math.sin(a) * Math.min(r, X - 0.5), z = Math.cos(a) * Math.min(r, Z - 0.4); const n = 3 + (R() * 3 | 0); for (let j = 0; j < n; j++) k.cyl(green, 0.004, 0.03, 0.3 + R() * 0.35, [x + (R() - 0.5) * 0.2, 0.18, z + (R() - 0.5) * 0.2], [(R() - 0.5) * 0.9, R() * 3, (R() - 0.5) * 0.9], 3); }
    const bot = std(0x2a5a2a, { roughness: 0.15, transparent: true, opacity: 0.7 }); for (let i = 0; i < 7; i++) { const x = 5.6 + R() * 2.6, z = 2.2 + R() * 1.6, lay = R() < 0.5; k.cyl(bot, 0.04, 0.04, 0.2, [x, lay ? 0.04 : 0.1, z], lay ? [PI / 2, 0, R() * 3] : null, 8); if (!lay) k.cyl(bot, 0.015, 0.03, 0.1, [x, 0.25, z], null, 6); }
    // цепи с крюком и провисшие кабели
    const hook = new T.Group(); hook.position.set(-2.6, 6.6, 3.8); const hk = new Kit(); for (let i = 0; i < 14; i++) hk.tor(steel, 0.05, 0.014, 0, [0, -i * 0.14, 0], [0, i % 2 ? PI / 2 : 0, 0]); hk.tor(rustD, 0.14, 0.03, 0, [0, -2.1, 0], null, [1, 1, 1]); hk.box(rustD, 0.1, 0.14, 0.1, [0, -1.94, 0]); hk.build(hook); grp.add(hook);
    for (let c = 0; c < 2; c++) for (let i = 0; i < 12; i++) { const t0 = i / 12, t1 = (i + 1) / 12, f = t => [-9 + t * 18, 5.6 - Math.sin(t * PI) * (1.2 + c * 0.5), -5 + c * 9 + t * 1.5]; const a = f(t0), b = f(t1), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); k.frame = null; k.cyl(dark, 0.014, 0.014, L, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2]], [0, 0, Math.atan2(dy, dx) - PI / 2], 4); }
    k.build(grp);
    const up = res.update; res.update = function (t, dt, lk, kk, look) { if (up) up.call(this, t, dt, lk, kk, look); fireTick(fires, t); hook.rotation.z = Math.sin(t / 1400) * 0.07; hook.rotation.x = Math.sin(t / 1900) * 0.04; tvM.map.offset.set(Math.random(), Math.random()); tvM.color.setScalar(0.5 + Math.random() * 0.3); };
    return res;
  }
