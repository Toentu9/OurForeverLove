/* =========================================================
   TRANG ĐẦU – TẾT + GIÁNG SINH + NĂM MỚI 2027
   cành đào + mai, đèn dây, cây thông, chậu quất, tuyết rơi,
   tuyết đọng dưới đất (vuốt để dọn), pháo hoa, đôi chibi
   ========================================================= */
(() => {
  'use strict';
  const scene = document.getElementById('scene-choose');
  if (!scene) return;

  /* ✏️ Chỉnh tuyết ở đây */
  const SNOW_SPEED = 1.5;     // tuyết đọng dày thêm bao nhiêu px mỗi giây
  const SNOW_MAX = 66;        // độ dày tối đa (px)
  const BROOM = 36;           // bề rộng "cây chổi" ngón tay (px)

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (a, b) => a + Math.random() * (b - a);

  /* ---------- 1) HÌNH TRANG TRÍ (SVG) ---------- */
  const five = (d, attr) => [0, 72, 144, 216, 288].map((a) => `<path d="${d}" transform="rotate(${a})" ${attr}/>`).join('');
  const stamens = (c) => [20, 92, 164, 236, 308].map((a) => `<circle cy="-4.6" r="1" fill="${c}" transform="rotate(${a})"/>`).join('');
  const defs = `<svg width="0" height="0" aria-hidden="true"><defs>
    <g id="tet-dao">${five('M0 0C-6-3-8-11-3-12Q0-10 3-12C8-11 6-3 0 0Z', 'fill="#ffaac6" stroke="#f9739f" stroke-width=".8"')}<circle r="2.8" fill="#e0457b"/>${stamens('#ffe58a')}</g>
    <g id="tet-mai">${five('M0 0C-7-2-9-11 0-12C9-11 7-2 0 0Z', 'fill="#ffd83d" stroke="#f0a000" stroke-width=".8"')}<circle r="2.6" fill="#ef7d00"/>${stamens('#a85200')}</g>
    <radialGradient id="tet-glow"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".75"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient>
  </defs></svg>`;

  const flowers = (id, list) => list.map(([x, y, s, r = 0]) => `<use href="#${id}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`).join('');
  const limbs = (list) => list.map(([d, w]) => `<path d="${d}" fill="none" stroke="#5a3540" stroke-width="${w}" stroke-linecap="round"/>`).join('');
  const buds = (list, c) => list.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.2" ry="4.2" fill="${c}"/><path d="M${x - 3} ${y + 2}q3 5 6 0" fill="#5f9a5a"/>`).join('');
  const leaves = (list) => list.map(([x, y, r]) => `<path d="M0 0C4-6 12-6 16 0C12 5 4 5 0 0Z" fill="#8fbf5a" transform="translate(${x} ${y}) rotate(${r})"/>`).join('');

  const lantern = `<g class="tet-hang"><path d="M46 42V66" stroke="#ffd978" stroke-width="1.4"/>
    <circle cx="46" cy="86" r="34" fill="url(#tet-glow)"/>
    <rect x="38" y="65" width="16" height="6" rx="2" fill="#ffd45e"/>
    <ellipse cx="46" cy="86" rx="19" ry="17" fill="#d7263d"/>
    <path d="M46 69C32 76 32 96 46 103M46 69C60 76 60 96 46 103M46 69V103" fill="none" stroke="#ff7b6b" stroke-width="1.3"/>
    <rect x="38" y="101" width="16" height="6" rx="2" fill="#ffd45e"/>
    <path d="M43 107l-2 16M46 107v19M49 107l2 16" stroke="#ffd45e" stroke-width="1.6" stroke-linecap="round"/></g>`;

  const bauble = (x, y0, y1, r, color, cls) => `<g class="tet-hang ${cls}"><path d="M${x} ${y0}V${y1 - r}" stroke="#ffe9b0" stroke-width="1.2"/>
    <rect x="${x - 4}" y="${y1 - r - 4}" width="8" height="6" rx="1.5" fill="#ffd45e"/>
    <circle cx="${x}" cy="${y1}" r="${r}" fill="${color}"/>
    <path d="M${x - r} ${y1}Q${x} ${y1 + 6} ${x + r} ${y1}" fill="none" stroke="#fff3c4" stroke-width="2"/>
    <circle cx="${x - r * .35}" cy="${y1 - r * .4}" r="${r * .22}" fill="#fff" opacity=".8"/></g>`;

  const dao = `<svg class="tet-branch tet-branch--dao" viewBox="0 0 200 170">
    ${lantern}
    ${limbs([['M-10 18C18 24 38 42 62 46', 9], ['M62 46C90 54 110 50 134 70', 5.5], ['M134 70C146 80 150 90 152 102', 3],
      ['M36 34C46 16 66 12 90 14', 4], ['M90 14C102 14 110 8 116 2', 2.2], ['M76 49C74 66 80 80 92 88', 3.2], ['M112 57C128 42 142 38 164 40', 2.8]])}
    ${buds([[104, 9], [94, 93], [149, 106], [173, 38]], '#ff6f9f')}
    ${flowers('tet-dao', [[20, 26, 1.25, 10], [40, 14, .8, 40], [62, 15, 1.05, -15], [90, 13, .85, 25], [116, 3, .7], [58, 47, 1.35, 30], [87, 52, .95, -20],
      [79, 72, .85, 15], [93, 87, 1, -30], [111, 55, 1.15, 5], [139, 40, .8, 45], [163, 41, 1, -10], [134, 72, .9, 20], [152, 96, .65]])}
  </svg>`;

  const mai = `<svg class="tet-branch tet-branch--mai" viewBox="0 0 200 170">
    ${bauble(126, 40, 92, 12, '#d7263d', '')}${bauble(90, 36, 66, 8.5, '#f3b73e', 'tet-hang--b')}
    ${limbs([['M210 26C182 30 166 40 138 40', 8.5], ['M138 40C112 40 94 30 70 40', 4.8], ['M70 40C58 46 52 56 40 58', 2.6],
      ['M170 35C160 62 172 82 156 104', 4], ['M156 104C150 112 142 114 138 124', 2.2], ['M122 38C112 18 94 10 74 12', 3.2]])}
    ${leaves([[72, 40, 205], [138, 122, 130], [76, 12, 200], [150, 40, -60]])}
    ${buds([[38, 60], [134, 127], [66, 13], [96, 27]], '#c9d63a')}
    ${flowers('tet-mai', [[182, 28, 1.3, 12], [160, 17, .85, 45], [146, 40, 1.15, -12], [118, 36, 1, 30], [94, 31, 1.2, -25], [70, 42, .85, 10], [47, 56, .75, 35],
      [110, 17, .8], [86, 9, .95, 20], [168, 57, 1.05, -30], [165, 80, .85, 15], [156, 104, 1.05, 40], [141, 116, .7]])}
  </svg>`;

  const tree = `<svg class="tet-ground tet-ground--left" viewBox="0 0 130 150">
    <rect x="45" y="128" width="13" height="22" fill="#6b4332"/>
    ${[[128, 46], [101, 39], [74, 31]].map(([y, w]) => `<path d="M${52 - w} ${y}Q52 ${y + 10} ${52 + w} ${y}L52 ${y - 46}Z" fill="#1f7355"/>
      <path d="M${52 - w} ${y}q9-2 14-8q5 8 12 2" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <path d="M52 12l4 10h10l-8 7 3 10-9-6-9 6 3-10-8-7h10Z" fill="#ffd45e"/>
    ${[[40, 62, '#ff5d6c'], [64, 76, '#ffd45e'], [34, 92, '#7fd0ff'], [58, 99, '#ff9ec0'], [72, 114, '#ff5d6c'], [28, 119, '#ffd45e'], [50, 122, '#7fd0ff']]
      .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4.2" fill="${c}"/>`).join('')}
    <g transform="translate(86 118)"><rect width="34" height="30" rx="3" fill="#d7263d"/><rect x="13" width="8" height="30" fill="#ffd45e"/>
      <rect x="-3" y="-5" width="40" height="9" rx="3" fill="#e8465a"/><path d="M17-5C6-18 2-4 17-5C32-4 28-18 17-5" fill="none" stroke="#ffd45e" stroke-width="3"/></g>
  </svg>`;

  const kumquat = `<svg class="tet-ground tet-ground--right" viewBox="0 0 130 150">
    <path d="M80 112V78" stroke="#6b4332" stroke-width="7"/>
    ${[[80, 44, 25], [60, 66, 25], [100, 66, 25], [80, 72, 28]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f8a55"/>`).join('')}
    ${[[72, 30], [90, 40], [64, 52], [82, 58], [104, 56], [46, 68], [66, 76], [94, 76], [112, 74], [80, 90], [56, 86], [102, 90], [78, 42]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.6" fill="#ffa21f"/><circle cx="${x - 1.6}" cy="${y - 1.8}" r="1.5" fill="#ffe3a1"/>`).join('')}
    <path d="M48 110h64l-9 40H57Z" fill="#c8203c"/><rect x="44" y="105" width="72" height="11" rx="4" fill="#ffd45e"/>
    <path d="M80 118l15 15-15 15-15-15Z" fill="#ffd45e"/><text x="80" y="137" text-anchor="middle" font-family="Dancing Script, cursive" font-weight="700" font-size="11" fill="#a5162e">Phúc</text>
    <g transform="translate(10 112) rotate(-14)"><rect width="24" height="36" rx="3" fill="#e1283f"/><path d="M0 9q12 8 24 0V3a3 3 0 0 0-3-3H3a3 3 0 0 0-3 3Z" fill="#b9162d"/><circle cx="12" cy="21" r="6" fill="#ffd45e"/></g>
    <g transform="translate(28 118) rotate(10)"><rect width="22" height="33" rx="3" fill="#d7263d"/><circle cx="11" cy="14" r="5.5" fill="#ffd45e"/></g>
  </svg>`;

  scene.insertAdjacentHTML('afterbegin', `<div class="tet-decor" aria-hidden="true">${defs}${dao}${mai}${tree}${kumquat}</div>`);

  const cv = document.createElement('canvas');
  cv.className = 'tet-snow'; cv.setAttribute('aria-hidden', 'true');
  const probe = document.createElement('i');       // đo vùng an toàn đáy (iPhone tai thỏ)
  probe.style.cssText = 'position:absolute;visibility:hidden;padding-bottom:env(safe-area-inset-bottom);padding-top:env(safe-area-inset-top)';
  scene.append(cv, probe);
  const g = cv.getContext('2d');

  /* ---------- 2) TUYẾT ---------- */
  const STEP = 4;                                   // bề rộng mỗi cột tuyết
  let W = 0, H = 0, floor = 8, maxH = SNOW_MAX, safeTop = 0;
  let h = [], flakes = [], petals = [], chunks = [], bulbs = [], time = 0;

  function sprite(color, core) {
    const c = document.createElement('canvas'); c.width = c.height = 32;
    const x = c.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, color); gr.addColorStop(core, color); gr.addColorStop(1, color.slice(0, 7) + '00');
    x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
    return c;
  }
  const FLAKE = sprite('#ffffff', .35);
  const HALOS = ['#ffd978', '#ff6b7c', '#7fe6b0', '#ff9ec0'].map((c) => [c, sprite(c + 'aa', .05)]);

  const newFlake = (anywhere) => ({ x: rand(0, W), y: anywhere ? rand(-20, H * .85) : rand(-40, -5), r: rand(1.2, 3.6), v: rand(20, 46), p: rand(0, 7), a: rand(.4, .85), vx: 0, vy: 0 });
  const newPetal = (anywhere) => ({ x: rand(0, W), y: anywhere ? rand(0, H * .6) : rand(-60, -10), v: rand(16, 30), p: rand(0, 7), rot: rand(0, 7), s: rand(3.5, 5.5), c: Math.random() < .5 ? '#ffd83d' : '#ff9dbd', rest: false });

  const col = (x) => Math.max(0, Math.min(h.length - 1, Math.round(x / STEP)));
  const surface = (x) => H - floor - h[col(x)];
  const limit = (i) => {                            // gợn sóng; dày ở giữa, mỏng ở hai góc để còn thấy đồ trang trí
    const side = Math.sin(Math.PI * Math.min(1, i * STEP / W));
    return maxH * (.3 + .7 * side * side) * (.82 + .13 * Math.sin(i * .085 + 1.3) + .05 * Math.sin(i * .23));
  };

  function resize() {
    const w = scene.clientWidth, hh = scene.clientHeight;
    if (!w || !hh || (w === W && hh === H)) return;
    const old = h, d = Math.min(window.devicePixelRatio || 1, 2), cs = getComputedStyle(probe);
    W = w; H = hh; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    if (f) { sky.width = W * d; sky.height = H * d; f.setTransform(d, 0, 0, d, 0, 0); rockets = []; sparks = []; }
    safeTop = parseFloat(cs.paddingTop) || 0;
    floor = 14 + (parseFloat(cs.paddingBottom) || 0);
    maxH = Math.min(SNOW_MAX, H * .11);
    const n = Math.ceil(W / STEP) + 1;
    h = Array.from({ length: n }, (_, i) => old.length ? old[Math.round(i / (n - 1) * (old.length - 1))] : limit(i) * .55);
    flakes = Array.from({ length: Math.round(Math.min(95, W * H / 3200) * (still ? .35 : 1)) }, () => newFlake(true));
    petals = Array.from({ length: still ? 3 : 9 }, () => newPetal(true));

    bulbs = [];                                       // dây đèn: 2 nhịp võng ở mép trên
    const span = W / 2, per = Math.max(4, Math.round(span / 36));
    for (let s = 0; s < 2; s++) {
      for (let k = 0; k < per; k++) {
        const u = (k + .5) / per;
        bulbs.push({ x: s * span + u * span, y: safeTop + 3 + 22 * 4 * u * (1 - u), i: bulbs.length });
      }
    }
  }

  function update(dt) {
    time += dt;
    const n = h.length;
    for (let i = 0; i < n; i++) {                     // dày dần
      const top = limit(i);
      if (h[i] < top) h[i] = Math.min(top, h[i] + dt * SNOW_SPEED * (.75 + .25 * Math.sin(i * .4)));
    }
    for (let i = 1; i < n - 1; i++) h[i] += (h[i - 1] + h[i + 1] - 2 * h[i]) * .05;   // san mềm

    flakes.forEach((f, i) => {
      f.vx *= .93; f.vy *= .93;
      f.y += (f.v + f.vy) * dt; f.x += f.vx * dt;
      const x = f.x + Math.sin(time * .8 + f.p) * 10;
      if (f.y >= surface(x)) {                        // chạm đất → đọng lại
        const c = col(x);
        for (let k = -2; k <= 2; k++) if (h[c + k] !== undefined && h[c + k] < limit(c + k)) h[c + k] += f.r * (.14 - Math.abs(k) * .04);
        flakes[i] = newFlake(false);
      }
    });
    petals.forEach((p, i) => {
      if (p.rest) { p.y = surface(p.x) - 1; if ((p.life -= dt) < 0) petals[i] = newPetal(false); return; }
      p.y += p.v * dt; p.x += Math.sin(time * 1.1 + p.p) * 18 * dt; p.rot += dt * 1.2;
      if (p.y >= surface(p.x)) { p.rest = true; p.life = rand(10, 22); }
    });
    chunks = chunks.filter((c) => (c.life -= dt) > 0);
    chunks.forEach((c) => { c.vy += 620 * dt; c.x += c.vx * dt; c.y += c.vy * dt; });
  }

  function path(dy) {
    const y = (i) => H - floor - h[i] + dy;
    g.beginPath(); g.moveTo(0, y(0));
    for (let i = 1; i < h.length; i++) g.quadraticCurveTo((i - 1) * STEP, y(i - 1), (i - .5) * STEP, (y(i - 1) + y(i)) / 2);
    g.lineTo(W + 4, y(h.length - 1));
  }
  function fillSnow(dy, style) { path(dy); g.lineTo(W + 4, H + 4); g.lineTo(0, H + 4); g.closePath(); g.fillStyle = style; g.fill(); }

  function draw() {
    g.clearRect(0, 0, W, H);

    g.strokeStyle = 'rgba(255,232,190,.45)'; g.lineWidth = 1.2; g.beginPath();
    g.moveTo(0, safeTop + 3); g.quadraticCurveTo(W / 4, safeTop + 47, W / 2, safeTop + 3); g.quadraticCurveTo(W * .75, safeTop + 47, W, safeTop + 3); g.stroke();
    bulbs.forEach((b) => {
      const [color, halo] = HALOS[b.i % HALOS.length];
      g.globalAlpha = .55 + .45 * Math.sin(time * 2.2 + b.i * 1.9);
      g.drawImage(halo, b.x - 11, b.y - 6, 22, 22);
      g.globalAlpha = 1; g.fillStyle = color; g.beginPath(); g.ellipse(b.x, b.y + 5, 3, 4.5, 0, 0, 7); g.fill();
    });

    flakes.forEach((f) => {
      g.globalAlpha = f.a;
      g.drawImage(FLAKE, f.x + Math.sin(time * .8 + f.p) * 10 - f.r * 1.5, f.y - f.r * 1.5, f.r * 3, f.r * 3);
    });
    g.globalAlpha = 1;

    fillSnow(-4, 'rgba(150,140,205,.3)');              // bóng viền cho tuyết nổi khối
    const gr = g.createLinearGradient(0, H - floor - maxH, 0, H);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#dfe7fb');
    fillSnow(0, gr);
    g.fillStyle = '#b9caf2';                           // hạt lấp lánh trên tuyết
    for (let i = 0; i < 16; i++) {
      const x = (i * 97.3) % W, y = surface(x) + 6 + (i * 13) % 22;
      if (y < H - 3) { g.globalAlpha = .4 + .6 * Math.abs(Math.sin(time * 1.3 + i)); g.fillRect(x, y - 2, 1, 5); g.fillRect(x - 2, y, 5, 1); }
    }
    g.globalAlpha = 1;

    petals.forEach((p) => {
      g.fillStyle = p.c; g.beginPath();
      g.ellipse(p.x, p.y, p.s, p.s * (p.rest ? .45 : .35 + .3 * Math.abs(Math.sin(time * 2 + p.p))), p.rest ? 0 : p.rot, 0, 7); g.fill();
    });
    g.fillStyle = '#fff'; g.strokeStyle = 'rgba(130,150,210,.45)'; g.lineWidth = 1;
    chunks.forEach((c) => { g.globalAlpha = Math.min(1, c.life * 2); g.beginPath(); g.arc(c.x, c.y, c.r, 0, 7); g.fill(); g.stroke(); });
    g.globalAlpha = 1;
  }

  /* ---------- NĂM MỚI: LỜI CHÚC + ĐÔI CHIBI ---------- */
  const content = scene.querySelector('.choose-content');
  if (content) content.insertAdjacentHTML('afterbegin', '<p class="ny-banner"><b>Chúc Mừng Năm Mới</b><strong>2027</strong></p>');

  /* que pháo bông cầm tay: (x, y) là đầu que đang cháy */
  const sparkler = (hx, hy, x, y, delay) => {
    const rays = Array.from({ length: 10 }, (_, i) => {
      const a = i * Math.PI / 5, r = i % 2 ? 13 : 21;
      return `M${(Math.cos(a) * 5).toFixed(1)} ${(Math.sin(a) * 5).toFixed(1)}L${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
    }).join('');
    return `<path d="M${hx} ${hy}L${x} ${y}" stroke="#d9c7b0" stroke-width="3" stroke-linecap="round"/>
      <g transform="translate(${x} ${y})"><g class="ny-spark" style="animation-delay:${delay}s">
      <circle r="17" fill="url(#tet-glow)"/><path d="${rays}" stroke="#ffe27a" stroke-width="2.4" stroke-linecap="round"/><circle r="4" fill="#fff"/></g></g>`;
  };

  /* mượn lại đôi chibi ở trang cuối (đổi id để không trùng) */
  const source = document.querySelector('#couple svg');
  if (source) {
    const couple = document.createElement('div');
    couple.className = 'ny-couple';
    couple.setAttribute('role', 'img');
    couple.setAttribute('aria-label', 'Đôi chibi ôm nhau cầm pháo bông đón năm mới');
    couple.innerHTML = source.outerHTML.replace(/pStripe2|gDress2|chibiBraid/g, (id) => id + '-ny');
    const svg = couple.firstElementChild;
    svg.setAttribute('viewBox', '-134 84 268 321');
    svg.setAttribute('preserveAspectRatio', 'xMidYMax meet');
    svg.insertAdjacentHTML('beforeend',
      sparkler(-74, 308, -110, 258, 0) +
      `<path d="M70 278Q80 306 100 306" stroke="#ffe0cc" stroke-width="12" stroke-linecap="round" fill="none"/>` +
      sparkler(100, 306, 114, 252, -.23) +
      `<circle cx="101" cy="305" r="8.5" fill="#ffe0cc" stroke="#f3bfa0" stroke-width="1.4"/>
       <circle cx="-74" cy="308" r="8.5" fill="#ffe0cc" stroke="#f3bfa0" stroke-width="1.4"/>`);
    scene.appendChild(couple);
  }

  /* ---------- PHÁO HOA (nằm sau chữ và thẻ) ---------- */
  const sky = document.createElement('canvas');
  sky.className = 'ny-fire'; sky.setAttribute('aria-hidden', 'true');
  scene.appendChild(sky);
  const f = sky.getContext('2d');
  const COLORS = ['#ffd45e', '#ff6f9f', '#ff6b5c', '#7fe6ff', '#a6ff9e', '#d8a6ff', '#ffffff'];
  const GLOW = COLORS.map((c) => sprite(c, .12));
  let rockets = [], sparks = [], nextShot = 0, shots = 0;

  function launch() {
    const side = shots % 2;                          // luân phiên trái / phải cho cân
    const ty = H * rand(.09, .42);
    rockets.push({
      x: W * (side ? rand(.56, .86) : rand(.14, .44)), y: H, ty, vx: rand(-18, 18),
      vy: -Math.sqrt(2 * 420 * (H - ty)),
      c: Math.random() * COLORS.length | 0, heart: shots % 4 === 2
    });
    shots++;
  }

  function explode(r) {
    const size = Math.max(70, Math.min(170, Math.min(W, H) * .27));
    const n = r.heart ? 46 : 58;
    const second = Math.random() < .5 ? (r.c + 1 + (Math.random() * 3 | 0)) % COLORS.length : r.c;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2;
      let vx, vy;
      if (r.heart) {                                 // pháo hoa hình trái tim
        vx = Math.pow(Math.sin(a), 3);
        vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16;
      } else {                                       // hai lớp tròn
        const k = i % 3 ? rand(.82, 1) : rand(.4, .55);
        vx = Math.cos(a) * k; vy = Math.sin(a) * k;
      }
      const max = rand(1.3, 1.9);
      sparks.push({ x: r.x, y: r.y, vx: vx * size * 2.2, vy: vy * size * 2.2, life: max, max,
        c: r.heart ? 1 : (i % 3 ? r.c : second) });
    }
  }

  function fireworks(dt) {
    if ((nextShot -= dt) <= 0) {
      launch();
      nextShot = still ? 4 : rand(.45, 1.15);
    }
    rockets = rockets.filter((r) => {
      r.vy += 420 * dt; r.x += r.vx * dt; r.y += r.vy * dt;
      if (r.vy < -30 && r.y > r.ty) return true;
      explode(r);
      return false;
    });
    const drag = Math.exp(-2.3 * dt);
    sparks = sparks.filter((s) => {
      s.vx *= drag; s.vy = s.vy * drag + 70 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      return (s.life -= dt) > 0;
    });

    f.clearRect(0, 0, W, H);
    f.globalCompositeOperation = 'lighter';
    f.lineCap = 'round';
    rockets.forEach((r) => {
      f.strokeStyle = 'rgba(255,226,160,.75)'; f.lineWidth = 2.2;
      f.beginPath(); f.moveTo(r.x, r.y); f.lineTo(r.x - r.vx * .07, r.y - r.vy * .07); f.stroke();
      f.globalAlpha = 1; f.drawImage(GLOW[r.c], r.x - 4, r.y - 4, 8, 8);
    });
    sparks.forEach((s) => {
      const t = s.life / s.max;
      const a = Math.min(1, t * 1.8) * (t < .35 ? .55 + .45 * Math.random() : 1);   // lấp lánh khi sắp tắt
      f.globalAlpha = a * .7; f.strokeStyle = COLORS[s.c]; f.lineWidth = 2;
      f.beginPath(); f.moveTo(s.x, s.y); f.lineTo(s.x - s.vx * .075, s.y - s.vy * .075); f.stroke();
      f.globalAlpha = a; f.drawImage(GLOW[s.c], s.x - 4.5, s.y - 4.5, 9, 9);
    });
    f.globalAlpha = 1;
    f.globalCompositeOperation = 'source-over';
  }

  /* ---------- 3) VUỐT ĐỂ DỌN ---------- */
  function sweep(x, y, dx) {
    flakes.forEach((f) => {                            // quạt luôn tuyết đang rơi
      if (Math.abs(f.x - x) < 45 && Math.abs(f.y - y) < 45) { f.vx += dx * 7; f.vy -= 30; }
    });
    if (y < H - floor - maxH - 70) return;             // chỉ dọn khi vuốt gần mặt đất
    const dir = Math.sign(dx) || (Math.random() < .5 ? -1 : 1);
    let removed = 0;
    for (let i = col(x - BROOM); i <= col(x + BROOM); i++) {
      const d = (i * STEP - x) / BROOM;
      if (Math.abs(d) >= 1) continue;
      const cut = h[i] * Math.min(1, (1 - d * d) * 1.5);
      h[i] -= cut; removed += cut;
    }
    petals.forEach((p) => { if (p.rest && Math.abs(p.x - x) < BROOM) { p.rest = false; p.y -= 30; p.x += dir * 40; } });
    if (removed < 3) return;
    const ahead = x + dir * (BROOM + 12);              // đùn một phần tuyết về phía trước như cây xẻng
    if (ahead > 0 && ahead < W) {
      const c = col(ahead), share = removed * .4 / 9;
      for (let k = -4; k <= 4; k++) if (h[c + k] !== undefined) h[c + k] = Math.min(maxH * 1.4, h[c + k] + share * (1.6 - Math.abs(k) * .27));
    }
    for (let k = Math.min(5, 1 + removed / 40 | 0); k > 0 && chunks.length < 180; k--) {
      chunks.push({ x: x + rand(-18, 18), y: H - floor - rand(4, 26), vx: dir * rand(30, 200), vy: rand(-260, -70), r: rand(1.5, 4.5), life: rand(.45, .9) });
    }
  }

  let prev = null;
  const point = (e) => { const b = cv.getBoundingClientRect(); return { x: (e.clientX - b.left) * W / b.width, y: (e.clientY - b.top) * H / b.height }; };
  scene.addEventListener('pointerdown', (e) => { prev = point(e); });
  scene.addEventListener('pointermove', (e) => {
    if (!prev) return;
    const p = point(e), dx = p.x - prev.x, dy = p.y - prev.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 3) return;
    const steps = Math.min(30, Math.ceil(dist / 10));
    for (let i = 1; i <= steps; i++) sweep(prev.x + dx * i / steps, prev.y + dy * i / steps, dx);
    prev = p;
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => scene.addEventListener(n, () => { prev = null; }));

  /* ---------- 4) CHỈ CHẠY KHI ĐANG Ở TRANG ĐẦU (đỡ tốn pin) ---------- */
  const meta = document.querySelector('meta[name="theme-color"]');
  const pink = meta && meta.content;
  let raf = 0, last = 0, offTimer = 0;
  function loop(now) {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now;
    update(dt); draw(); fireworks(dt);
  }
  function sync() {
    const on = scene.classList.contains('is-active');
    if (meta) meta.content = on ? '#19204a' : pink;    // màu thanh trình duyệt
    clearTimeout(offTimer);
    if (on && !raf) { resize(); last = performance.now(); raf = requestAnimationFrame(loop); }
    if (!on) offTimer = setTimeout(() => { cancelAnimationFrame(raf); raf = 0; prev = null; }, 900);
  }
  new MutationObserver(sync).observe(scene, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', () => { if (raf) resize(); });
  sync();
})();
