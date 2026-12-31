/* =========================================================
   PHẦN MÙA ĐÔNG: tim băng → cực quang → hộp quà Giáng sinh
   ========================================================= */
window.Winter = (() => {
  'use strict';

  /* ✏️ 6 LỜI ƯỚC TRÊN BẦU TRỜI – sửa chữ ở đây (x, y là vị trí ngôi sao, tính theo %) */
  const WISHES = [
    { x: 16, y: 30, title: 'Điều lun nhớ 1', text: 'Mùa đông nào cũng có nhau và ôm nhau' },
    { x: 38, y: 19, title: 'Điều lun nhớ 2', text: 'Cùng nhau yêu thương và vun vén cho nhau từng điều nhỏ nhặt' },
    { x: 68, y: 25, title: 'Điều lun nhớ 3', text: 'Mỗi lần giận nhau, tụi mình nhường nhau 1 xíu. Hong được đi ngủ để người còn lại tổn thương' },
    { x: 83, y: 46, title: 'Điều lun nhớ 4', text: 'Cùng cố gắng học và làm, để sau này có một tương lại hạnh phúc cùng nhau.' },
    { x: 27, y: 54, title: 'Điều lun nhớ 5', text: 'Luôn ở bên nhau, hong bao giờ xa nhau' },
  ];

  /* ✏️ LỜI NHẮN BAY LÊN TỪ HỘP QUÀ – mỗi ảnh lấy lần lượt một câu */
  const NOTES = [
    'Lạnh quó vợ iu ♡',
    'Anh chở đi chơi noel nheee ♡',
    'Mìn lại gặp nheo ♡',
    'Bó hoa cho bông hoa xinh nhất của anh ♡',
    'Mê bé đóa ♡',
    'Tụi mình chu che ♡',
    'Yêu em hong tả xiết ♡',
    'Vợ iu năng động ♡',
    'Em chinh anh yêu em ♡',
    'Hun chíu hui nee ♡',
    'Bé cưng <3333 ♡',
    'Quà nhỏ cho em bé ♡',
    'Gặp nhao học pài ♡',
    'Gặp nữa diiii ♡',
    'Chiều dạo ăn bánh xèo cùng béee ♡',
    'Hiiiiiii ♡',
    'Vợ lấp lánhhhhhh ♡',
    'Người đâu ban vợ nhận hoa ♡',
    'Đâu là hoa thiệc taa ♡',
    'Bông hoa mạnh phẻ ♡',
    'Mếu dới anhhh ♡',
    'Cưng nhau mãi ♡',
    'Bùn có vợ bên cạnh ♡',
    'Dui dẻ thé thui ♡',
    'Chăm hoa ra hoa ♡',
    'Em bé này của mình ♡',
    'Ngôn ngữ iu của tụi mình <3333 ♡',
    'Đẹp đôi dọ ♡',
    'Tan nát tim anh ♡',
    'Nhém Nhỉnh nhắm ♡',
    'Bé vợ thích hoa ♡',
    'Dận anh đâu ♡',
    'Mượn tay vợ xí ♡',
  ];
  const PHOTO_COUNT = 33;                       // ảnh: images/winter/01.jpg … 33.jpg

  const $ = (s) => document.querySelector(s);
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (a, b) => a + Math.random() * (b - a);

  /* vòng lặp vẽ canvas dùng chung */
  function painter(cv, setup, draw) {
    const ctx = cv.getContext('2d');
    let raf = 0, W = 0, H = 0;
    function size() {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      setup(W, H);
    }
    function loop(t) { ctx.clearRect(0, 0, W, H); draw(ctx, t / 1000, W, H); if (!still) raf = requestAnimationFrame(loop); }
    window.addEventListener('resize', () => { if (raf) size(); });
    return {
      start() { cancelAnimationFrame(raf); size(); raf = requestAnimationFrame(loop); },
      stop() { cancelAnimationFrame(raf); raf = 0; },
    };
  }

  function sprite(color, flake) {
    const c = document.createElement('canvas'); c.width = c.height = 48;
    const g = c.getContext('2d'); g.translate(24, 24);
    const glow = g.createRadialGradient(0, 0, 0, 0, 0, 22);
    glow.addColorStop(0, color); glow.addColorStop(.3, color + 'aa'); glow.addColorStop(1, color + '00');
    g.fillStyle = glow; g.beginPath(); g.arc(0, 0, flake ? 13 : 22, 0, 7); g.fill();
    if (flake) {
      g.strokeStyle = color; g.lineWidth = 2.4; g.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        g.rotate(Math.PI / 3); g.beginPath();
        g.moveTo(0, 0); g.lineTo(0, -21); g.moveTo(0, -12); g.lineTo(-6, -18); g.moveTo(0, -12); g.lineTo(6, -18); g.stroke();
      }
    }
    return c;
  }

  function makeSnow(W, H, n) {
    return Array.from({ length: n }, () => ({ x: rand(0, W), y: rand(0, H), r: rand(3, 11), v: rand(12, 38), p: rand(0, 7) }));
  }
  function drawSnow(g, list, img, t, W, H) {
    list.forEach((f) => {
      const y = (f.y + f.v * t) % (H + 20) - 10, x = f.x + Math.sin(t * .7 + f.p) * 14;
      g.drawImage(img, x - f.r, y - f.r, f.r * 2, f.r * 2);
    });
  }

  /* ---------- 1) TRÁI TIM BĂNG XOAY ---------- */
  const ice = ['#4a9be8', '#6fc0f5', '#a5dcfb', '#e0f4ff'].map((c) => sprite(c, false));
  const crystals = ['#a9dcff', '#e8f7ff'].map((c) => sprite(c, true));
  const snowBlue = sprite('#dff1ff', true);
  let pts = [], snowA = [];

  /* Trái tim 3D: đường viền tim chuẩn, phồng ra hai mặt như chiếc gối */
  const shades = ['#2f7fd6', '#4fa6ea', '#77c6f8', '#b4e4ff', '#ffffff'].map((c) => sprite(c, false));
  const outline = (u) => ({                     // u chạy 0…2π quanh mép tim
    x: Math.sin(u) ** 3 * 1.12,
    y: (13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u) + 2.5) / 14.3,
  });
  const ring = Array.from({ length: 1440 }, (_, i) => {     // bán kính mép tim theo góc, để rải hạt đều
    const o = outline(i / 1440 * Math.PI * 2);
    return { a: Math.atan2(o.y, o.x), r: Math.hypot(o.x, o.y) };
  }).sort((m, n) => m.a - n.a);
  const inside = () => {
    const a = rand(-Math.PI, Math.PI), r = (ring.find((q) => q.a >= a) || ring[0]).r;
    return { x: Math.cos(a) * r, y: Math.sin(a) * r };
  };
  function buildHeart() {
    pts = Array.from({ length: 3000 }, (_, i) => {
      const edge = i < 800;                     // mép tim dày hạt cho rõ dáng
      const o = edge ? outline(i / 800 * Math.PI * 2) : inside();
      const k = edge ? rand(.975, 1.01) : Math.sqrt(Math.random());
      const side = Math.random() < .5 ? -1 : 1, h = Math.sqrt(Math.max(0, 1 - k * k));
      const len = Math.hypot(o.x * k, o.y * k, h * 1.4) || 1;
      return {
        x: o.x * k, y: o.y * k, z: side * .5 * h,           // .5 = độ phồng của tim
        nx: o.x * k / len, ny: o.y * k / len, nz: side * h * 1.4 / len,
        edge, s: edge ? rand(2.6, 4.4) : rand(2.2, 4.2), p: rand(0, 7), big: !edge && Math.random() < .015,
      };
    });
  }
  const heartPainter = painter($('#iceCanvas'),
    (W, H) => { if (!pts.length) buildHeart(); snowA = makeSnow(W, H, Math.round(W / 22)); },
    (g, t, W, H) => {
      drawSnow(g, snowA, snowBlue, t, W, H);
      const R = Math.min(W * .34, H * .23), cx = W / 2, cy = H * .53;
      const spin = t * .8, a = spin - .42 * Math.sin(2 * spin);      // xoay đủ 360°, chậm lại ở mặt chính; .8 = tốc độ
      const ca = Math.cos(a), sa = Math.sin(a), beat = 1 + Math.sin(t * 2.2) * .02;
      const glow = g.createRadialGradient(cx, cy, 0, cx, cy, R * 1.9);
      glow.addColorStop(0, 'rgba(150,210,255,.36)'); glow.addColorStop(1, 'rgba(150,210,255,0)');
      g.fillStyle = glow; g.fillRect(cx - R * 2, cy - R * 2, R * 4, R * 4);
      pts.map((p) => ({ p, x: p.x * ca + p.z * sa, z: -p.x * sa + p.z * ca, nx: p.nx * ca + p.nz * sa, nz: -p.nx * sa + p.nz * ca }))
        .sort((m, n) => m.z - n.z)
        .forEach(({ p, x, z, nx, nz }) => {
          const k = 3.6 / (3.6 - z), px = cx + x * R * k * beat, py = cy - p.y * R * k * beat;
          const front = nz > 0, lit = Math.max(0, -.45 * nx + .6 * p.ny + .66 * nz);      // ánh sáng từ trên bên trái
          let tone = p.edge ? 1 : lit > .88 ? 4 : lit > .66 ? 3 : lit > .4 ? 2 : 1;
          if (!p.edge && Math.abs(nz) < .3) tone = 0;
          const tw = Math.sin(t * 3 + p.p);
          if (tw > .96) tone = 4;
          const r = p.s * k * (R / 190 + .28) * (p.big ? 2.6 : 1);
          g.globalAlpha = p.edge ? .95 : front ? .95 : .16;
          g.drawImage(p.big ? crystals[tone % 2] : shades[tone], px - r, py - r, r * 2, r * 2);
        });
      g.globalAlpha = 1;
    });

  /* ---------- TINH THỂ BĂNG RƠI, CHẠM THÌ VỠ + VỆT BĂNG THEO NGÓN TAY ---------- */
  function touchFx(scene) {
    const cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5';
    scene.appendChild(cv);
    scene.style.touchAction = 'none';           // để vuốt không bị trình duyệt giành mất
    let falling = [], bits = [], before = 0, last = null;
    const fresh = (W, H, anywhere) => ({ x: rand(20, W - 20), y: anywhere ? rand(0, H * .8) : rand(-120, -30), r: rand(9, 17), v: rand(35, 80), p: rand(0, 7), spin: rand(-1, 1) });
    function add(x, y, vx, vy, r, life, g, flake) {
      if (bits.length > 420) bits.shift();
      bits.push({ x, y, vx, vy, r, life, max: life, g, img: flake ? crystals[(Math.random() * 2) | 0] : ice[(Math.random() * 4) | 0], a: rand(0, 7) });
    }
    function shatter(f, i, W, H) {
      for (let n = 0; n < 26; n++) {
        const a = rand(0, Math.PI * 2), sp = rand(40, 210);
        add(f.x, f.y, Math.cos(a) * sp, Math.sin(a) * sp - 40, rand(2.5, 7), rand(.7, 1.4), 220, n % 5 === 0);
      }
      falling[i] = fresh(W, H);
    }
    function hit(x, y) {
      falling.forEach((f, i) => { if (Math.hypot(f.x - x, f.y - y) < f.r + 22) shatter(f, i, cv.clientWidth, cv.clientHeight); });
    }
    function point(e) { const b = cv.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; }
    function trail(x, y) { add(x + rand(-8, 8), y + rand(-8, 8), rand(-25, 25), rand(-10, 45), rand(6, 13), rand(.5, 1), 60, Math.random() < .7); }
    scene.addEventListener('pointerdown', (e) => {
      last = point(e); hit(last.x, last.y);
      for (let n = 0; n < 6; n++) trail(last.x, last.y);
    });
    scene.addEventListener('pointermove', (e) => {
      const p = point(e);
      if (last) {
        const n = Math.min(12, Math.ceil(Math.hypot(p.x - last.x, p.y - last.y) / 12));
        for (let i = 1; i <= n; i++) { const x = lerp(last.x, p.x, i / n), y = lerp(last.y, p.y, i / n); trail(x, y); hit(x, y); }
      }
      last = p;
    });
    const lift = () => { last = null; };
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => scene.addEventListener(n, lift));

    const paint = painter(cv,
      (W, H) => { falling = Array.from({ length: Math.max(8, Math.round(W / 90)) }, () => fresh(W, H, true)); },
      (g, t, W, H) => {
        const dt = Math.min(.05, t - before || 0); before = t;
        falling.forEach((f, i) => {
          f.y += f.v * dt;
          if (f.y > H + 30) { falling[i] = fresh(W, H); return; }
          g.save(); g.translate(f.x + Math.sin(t + f.p) * 3, f.y); g.rotate(t * f.spin);
          g.drawImage(crystals[0], -f.r, -f.r, f.r * 2, f.r * 2); g.restore();
        });
        bits = bits.filter((b) => (b.life -= dt) > 0);
        bits.forEach((b) => {
          b.vy += b.g * dt; b.x += b.vx * dt; b.y += b.vy * dt;
          g.globalAlpha = b.life / b.max;
          g.drawImage(b.img, b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
        });
        g.globalAlpha = 1;
      });
    return { start() { bits = []; before = 0; last = null; paint.start(); }, stop() { paint.stop(); } };
  }
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- 2) CỰC QUANG + NGÔI SAO ƯỚC ---------- */
  let stars = [], snowB = [];
  const snowWhite = sprite('#ffffff', false);
  const auroraPainter = painter($('#auroraCanvas'),
    (W, H) => {
      stars = Array.from({ length: Math.round(W * H / 5000) }, () => ({ x: rand(0, W), y: rand(0, H * .85), r: rand(.4, 1.5), p: rand(0, 7) }));
      snowB = makeSnow(W, H, Math.round(W / 28));
    },
    (g, t, W, H) => {
      g.fillStyle = '#fff';
      stars.forEach((s) => { g.globalAlpha = .45 + Math.sin(t * 1.6 + s.p) * .35; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill(); });
      g.globalAlpha = 1; g.globalCompositeOperation = 'lighter';
      [['95,255,190', .30, 0], ['90,200,255', .46, 2.1], ['185,135,255', .22, 4.2]].forEach(([rgb, base, ph]) => {
        for (let x = 0; x <= W; x += 6) {
          const u = x / W;
          const y = H * base + Math.sin(u * 6 + t * .35 + ph) * H * .08 + Math.sin(u * 13 - t * .5 + ph) * H * .03;
          const h = H * (.2 + .08 * Math.sin(u * 9 + t * .6 + ph));
          const a = .11 + .08 * Math.sin(u * 31 + t * 1.1 + ph) * Math.sin(u * 7 - t * .4);
          const gr = g.createLinearGradient(0, y - h, 0, y + h * .25);
          gr.addColorStop(0, `rgba(${rgb},0)`); gr.addColorStop(.78, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
          g.fillStyle = gr; g.fillRect(x, y - h, 6.6, h * 1.25);
        }
      });
      g.globalCompositeOperation = 'source-over';
      drawSnow(g, snowB, snowWhite, t, W, H);
    });

  const sky = $('#wishStars'), card = $('#wishCard'), count = $('#wishCount');
  const seen = new Set();
  WISHES.forEach((w, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'wstar'; b.textContent = '✦';
    b.style.cssText = `left:${w.x}%;top:${w.y}%;animation-delay:${i * .4}s`;
    b.setAttribute('aria-label', `Mở ${w.title}`);
    b.addEventListener('click', () => {
      seen.add(i); b.classList.add('seen');
      $('#wishTitle').textContent = w.title; $('#wishText').textContent = w.text;
      const wishImage = $('#wishImage');
      if (wishImage && w.image) { wishImage.src = 'images/winter/' + w.image; wishImage.alt = 'Ảnh cho ' + w.title; }
      card.classList.add('show');
      count.textContent = seen.size === WISHES.length ? 'Mình cùng nhau biến từng điều thành thật nha ♡' : `Đã mở ${seen.size}/${WISHES.length} ngôi sao`;
    });
    sky.appendChild(b);
  });
  card.addEventListener('click', () => card.classList.remove('show'));

  /* ---------- 3) HỘP QUÀ GIÁNG SINH ---------- */
  const gift = $('#scene-gift'), box = $('#giftBox'), flyers = $('#flyers'), zoom = $('#zoom');
  let timer = 0, next = 0, snowC = [];
  const order = Array.from({ length: PHOTO_COUNT }, (_, i) => i + 1).sort(() => Math.random() - .5);
  const giftPainter = painter($('#giftCanvas'),
    (W, H) => { snowC = makeSnow(W, H, Math.round(W / 14)); },
    (g, t, W, H) => drawSnow(g, snowC, snowBlue, t, W, H));

  /* Ảnh bay lên theo từng cột, cùng một tốc độ, nên không tấm nào đè lên hình hay chữ của tấm khác */
  const SPEED = 52;                              // ✏️ px/giây, nhỏ hơn = bay chậm hơn
  function launch() {                            // trả về số mili-giây chờ tới tấm kế tiếp
    if (document.hidden || zoom.classList.contains('show')) return 500;
    const i = next++, n = order[i % PHOTO_COUNT], note = NOTES[n - 1];
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'flyer';
    el.innerHTML = `<img src="images/winter/${String(n).padStart(2, '0')}.jpg" alt="Kỷ niệm mùa đông ${n}"><span></span>`;
    el.querySelector('span').textContent = note;
    flyers.appendChild(el);
    const W = gift.clientWidth, w = el.offsetWidth;
    const h = w * 4 / 3 + 56;                    // ảnh 3:4 + tối đa 2 dòng chữ
    const cols = Math.max(2, Math.min(5, Math.floor(W / (w + 24))));
    const col = i % cols;
    const x = (col + .5) * W / cols - W / 2, r = rand(-3, 3);
    const start = flyers.clientHeight - parseFloat(getComputedStyle(el).bottom);   // đáy tấm ảnh lúc xuất phát
    const travel = Math.max(90, start - Math.max(h, el.offsetHeight) - 6);
    const at = (k, scale, opacity, offset) => ({
      transform: `translate(calc(-50% + ${x * Math.min(1, scale)}px), ${-travel * k}px) scale(${scale}) rotate(${r * scale}deg)`, opacity, offset,
    });
    const a = el.animate([at(0, .15, 0, 0), at(.18, 1, 1, .18), at(.84, 1, 1, .84), at(1, 1, 0, 1)],
      { duration: travel / SPEED * 1000, easing: 'linear', fill: 'forwards' });
    a.onfinish = () => el.remove();
    el.addEventListener('click', () => {
      $('#zoomImg').src = el.querySelector('img').src; $('#zoomNote').textContent = note;
      zoom.classList.add('show'); flyers.getAnimations({ subtree: true }).forEach((m) => m.pause());
    });
    return (h + 16) / SPEED / cols * 1000;
  }
  const tick = () => { timer = setTimeout(tick, launch()); };
  zoom.addEventListener('click', () => { zoom.classList.remove('show'); flyers.getAnimations({ subtree: true }).forEach((m) => m.play()); });

  box.addEventListener('click', () => {
    if (gift.classList.contains('open')) return;
    gift.classList.add('open');
    setTimeout(() => { if (gift.classList.contains('open')) tick(); }, 700);
  });

  const winterFx = touchFx($('#scene-winter')), giftFx = touchFx(gift);

  /* ---------- KHÔNG KHÍ GIÁNG SINH (dùng chung cho 3 trang mùa đông) ---------- */
  const xmas = (() => {
    const svg = (cls, box, body, extra = '') => `<svg class="${cls}" viewBox="${box}" aria-hidden="true" ${extra}>${body}</svg>`;
    const LIGHTS = ['#ffd45e', '#ff5d6c', '#7fe6b0', '#8fd6ff'];

    /* dây thông + đèn + nơ đỏ trên mép trên */
    const sag = (x) => 7 + 76 * (x / 180) * (1 - x / 180);
    const needles = Array.from({ length: 31 }, (_, i) => {
      const x = i * 6, y = sag(x);
      return `<path d="M${x - 7} ${y - 6}L${x} ${y}L${x + 7} ${y - 5}M${x - 6} ${y + 7}L${x} ${y}L${x + 8} ${y + 6}" stroke="${i % 2 ? '#2f8a55' : '#1f7355'}"/>`;
    }).join('');
    const swag = (n) => svg('xm-swag', '0 0 180 52', `
      <g fill="none" stroke-width="3.2" stroke-linecap="round">${needles}</g>
      ${[28, 62, 96, 130, 162].map((x, i) => `<g class="xm-bulb" style="color:${LIGHTS[(i + n) % 4]};animation-delay:${-(i + n * 3) * .37}s">
        <circle cx="${x}" cy="${sag(x) + 10}" r="8" fill="currentColor" opacity=".25"/>
        <ellipse cx="${x}" cy="${sag(x) + 10}" rx="3.4" ry="4.8" fill="currentColor"/></g>`).join('')}
      <g fill="#d7263d"><path d="M0 8C-13-3-15 17 0 10C15 17 13-3 0 8Z"/><path d="M-2 11l-7 14 6-2 3 5 2-16ZM2 11l7 14-6-2-3 5-2-16Z"/></g>
      <circle cy="9" r="3.4" fill="#ffd45e"/>`);
    const garland = `<div class="xm-garland">${Array.from({ length: 13 }, (_, n) => swag(n)).join('')}</div>`;

    /* cây thông nhỏ phủ tuyết */
    const pine = (x, y, s, color = '#1f6b52') => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-4" y="-10" width="8" height="12" fill="#6b4332"/>
      ${[[-10, 28], [-30, 23], [-49, 17]].map(([b, w]) => `<path d="M${-w} ${b}Q0 ${b + 7} ${w} ${b}L0 ${b - 30}Z" fill="${color}"/>
        <path d="M${-w} ${b}q7-1 10-6q4 6 9 1" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`).join('')}
    </g>`;
    const dots = (list) => list.map(([x, y], i) => `<circle class="xm-bulb" cx="${x}" cy="${y}" r="2.6" fill="${LIGHTS[i % 4]}" style="color:${LIGHTS[i % 4]};animation-delay:${-i * .41}s"/>`).join('');

    /* góc trái: cây thông + người tuyết */
    const left = svg('xm-corner xm-corner--left', '0 0 160 150', `
      ${pine(34, 130, 1.5)} ${pine(72, 122, .9, '#2f8a63')}
      ${dots([[22, 108], [46, 112], [30, 84], [40, 66], [16, 118], [52, 96]])}
      <g transform="translate(108 0)">
        <path d="M-19 96l-18-14m7 5l-1-9M19 96l18-16m-7 6l9 0" stroke="#6b4332" stroke-width="2.6" stroke-linecap="round" fill="none"/>
        <circle cy="115" r="24" fill="#fff"/><circle cy="80" r="17" fill="#fff"/>
        <path d="M-15 92Q0 101 15 92L16 98Q0 108-16 98Z" fill="#d7263d"/><path d="M8 100l9 20-9 3-6-21Z" fill="#d7263d"/>
        <rect x="-11" y="50" width="22" height="18" rx="2" fill="#2b2c4a"/><rect x="-17" y="65" width="34" height="5" rx="2.5" fill="#2b2c4a"/><rect x="-11" y="61" width="22" height="4" fill="#d7263d"/>
        <circle cx="-6" cy="77" r="2.2" fill="#2b2c4a"/><circle cx="6" cy="77" r="2.2" fill="#2b2c4a"/><path d="M0 81l13 4-13 2Z" fill="#ff9a2e"/>
        <circle cy="112" r="2.6" fill="#2b2c4a"/><circle cy="123" r="2.6" fill="#2b2c4a"/>
      </g>
      <ellipse cx="72" cy="140" rx="84" ry="10" fill="#f3f8ff"/>`);

    /* góc phải: ngôi nhà sáng đèn */
    const right = svg('xm-corner xm-corner--right', '0 0 160 150', `
      <g class="xm-smoke" fill="#fff"><circle cx="101" cy="42" r="6"/><circle cx="108" cy="28" r="8"/><circle cx="118" cy="13" r="10"/></g>
      <rect x="94" y="52" width="14" height="28" fill="#8e3b46"/><rect x="91" y="49" width="20" height="7" rx="3.5" fill="#fff"/>
      <ellipse cx="72" cy="116" rx="70" ry="44" fill="#ffcf6b" opacity=".16"/>
      <rect x="34" y="88" width="80" height="50" fill="#a5525a"/>
      <path d="M22 93L74 52L126 93Z" fill="#6f2f45"/>
      <path d="M22 93L74 52L126 93q-7 6-13 0q-4-6-9-6L74 63L44 87q-5 0-9 6q-6 6-13 0Z" fill="#fff"/>
      <g class="xm-window"><rect x="42" y="102" width="20" height="18" rx="3" fill="#ffd978"/><rect x="88" y="102" width="20" height="18" rx="3" fill="#ffd978"/><circle cx="74" cy="82" r="6" fill="#ffd978"/></g>
      <path d="M52 102v18M42 111h20M98 102v18M88 111h20" stroke="#8e3b46" stroke-width="2"/>
      <path d="M65 138v-25q10-10 20 0v25Z" fill="#5a3540"/>
      <circle cx="75" cy="118" r="5.5" fill="none" stroke="#2f8a55" stroke-width="3.6"/><circle cx="75" cy="124" r="2.2" fill="#d7263d"/>
      ${dots([[34, 92], [47, 82], [60, 72], [88, 72], [101, 82], [114, 92]])}
      ${pine(136, 138, 1.15)}
      <ellipse cx="86" cy="142" rx="84" ry="10" fill="#f3f8ff"/>`);

    const hills = svg('xm-hills', '0 0 400 100', `
      <path d="M0 40C60 14 130 20 200 46C270 70 330 20 400 28V100H0Z" fill="#aebfe4"/>
      <path d="M0 62C70 42 130 70 210 74C290 76 335 46 400 56V100H0Z" fill="#f3f8ff"/>`, 'preserveAspectRatio="none"');

    const far = [[27, 1], [31, .7], [66, .75], [70, 1.05]].map(([x, s]) =>
      svg('xm-far', '-30 -80 60 84', pine(0, 0, 1, '#3d6f86'), `style="left:${x}%;--s:${s}"`)).join('');

    /* xe tuần lộc bay ngang trời */
    const deer = (x, nose) => `<g transform="translate(${x} 36)">
      <ellipse rx="15" ry="7"/><path d="M8-3L17-16L23-13L14 3Z"/><ellipse cx="23" cy="-15" rx="7" ry="4.4" transform="rotate(20 23 -15)"/>
      <path d="M19-19l-4-10m2 5l-6-2M22-19l3-10m-2 6l6-2M9 4l10 8h7M4 5l7 12M-9 4l-10 10M-12 1l-13 7M-14-2l-6-4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      ${nose ? '<circle cx="30" cy="-13" r="2.8" fill="#ff5d6c"/>' : ''}</g>`;
    const sleigh = `<div class="xm-sleigh">${svg('', '0 0 220 70', `<g fill="currentColor">
      <path d="M52 30Q110 46 190 27" fill="none" stroke="currentColor" stroke-width="1"/>
      <circle cx="22" cy="31" r="11"/><path d="M8 29C6 46 15 52 30 52H56C66 52 71 44 70 34L58 42H30C21 42 17 37 17 29Z"/>
      <path d="M8 61H62C74 61 78 53 72 49M20 52v9M52 52v9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="44" cy="34" r="10"/><circle cx="47" cy="21" r="6"/><path d="M41 18Q42 7 33 9Q48 2 53 17Z"/><circle cx="33" cy="9" r="3"/>
      <path d="M46 31l12 1" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
      ${deer(105, false)}${deer(170, true)}</g>
      <g fill="#fff"><circle cx="2" cy="50" r="1.8"/><circle cx="-12" cy="56" r="1.3"/><circle cx="-26" cy="52" r="1"/></g>`)}</div>`;

    const moon = `<i class="xm-moon"></i>`;

    /* cây thông lớn sau hộp quà */
    const tiers = [[252, 98, 74], [208, 84, 70], [164, 70, 64], [122, 54, 58], [84, 38, 56]];
    const bigTree = svg('xm-tree', '0 0 220 270', `
      <rect x="98" y="244" width="24" height="26" rx="3" fill="#6b4332"/>
      ${tiers.map(([y, w, h], i) => `<path d="M${110 - w} ${y}Q110 ${y + 18} ${110 + w} ${y}Q${110 + w * .3} ${y - h * .45} 110 ${y - h}Q${110 - w * .3} ${y - h * .45} ${110 - w} ${y}Z" fill="${i % 2 ? '#1f7355' : '#1a644c'}"/>
        <path d="M${110 - w} ${y}q${w * .2} 0 ${w * .34} -10q${w * .14} 14 ${w * .34} 8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>`).join('')}
      <g fill="none" stroke="#ffe9b0" stroke-width="1.4" opacity=".75"><path d="M80 90Q112 112 138 98M62 130Q112 162 164 132M46 172Q108 212 182 170M30 216Q108 262 196 214"/></g>
      ${dots([[86, 95], [104, 101], [122, 102], [137, 98], [68, 135], [88, 146], [112, 150], [136, 146], [158, 135], [54, 178], [78, 192], [104, 197], [132, 195], [158, 186], [176, 174], [40, 222], [64, 236], [92, 242], [122, 242], [150, 236], [178, 224]])}
      ${[[96, 72, '#d7263d'], [130, 122, '#ffd45e'], [82, 122, '#8fd6ff'], [150, 164, '#d7263d'], [70, 166, '#ffd45e'], [172, 206, '#8fd6ff'], [48, 206, '#d7263d']]
        .map(([x, y, col]) => `<circle cx="${x}" cy="${y}" r="7" fill="${col}"/><circle cx="${x - 2}" cy="${y - 2.4}" r="1.8" fill="#fff" opacity=".8"/>`).join('')}
      <circle class="xm-star-glow" cx="110" cy="28" r="24" fill="#ffd45e" opacity=".25"/>
      <path d="M110 8l6 13 14 2-10 10 2 15-12-7-12 7 2-15-10-10 14-2Z" fill="#ffd45e" stroke="#fff3c4" stroke-width="2" stroke-linejoin="round"/>`);

    const html = (extra) => `<div class="xm" aria-hidden="true">${moon}${sleigh}${hills}${far}${extra}${left}${right}${garland}</div>`;
    [['#iceCanvas', ''], ['#auroraCanvas', ''], ['#giftCanvas', bigTree]]
      .forEach(([cv, extra]) => $(cv).insertAdjacentHTML('afterend', html(extra)));
  })();

  /* ---------- giao tiếp với script.js ---------- */
  const showNav = (id, ms) => setTimeout(() => $(`#${id} .nav-heart`).classList.add('show'), ms);
  let winterT = 0, auroraT = 0;
  return {
    winter: {
      enter() { heartPainter.start(); winterFx.start(); winterT = showNav('scene-winter', 2500); },
      leave() { heartPainter.stop(); winterFx.stop(); clearTimeout(winterT); $('#scene-winter .nav-heart').classList.remove('show'); },
    },
    aurora: {
      enter() { auroraPainter.start(); auroraT = showNav('scene-aurora', 4000); },
      leave() {
        auroraPainter.stop(); clearTimeout(auroraT); $('#scene-aurora .nav-heart').classList.remove('show');
        card.classList.remove('show'); seen.clear(); count.textContent = 'Chạm vào từng ngôi sao ✦';
        sky.querySelectorAll('.wstar').forEach((s) => s.classList.remove('seen'));
      },
    },
    gift: {
      enter() { giftPainter.start(); giftFx.start(); },
      leave() { giftPainter.stop(); giftFx.stop(); clearTimeout(timer); next = 0; flyers.textContent = ''; zoom.classList.remove('show'); gift.classList.remove('open'); },
    },
  };
})();
