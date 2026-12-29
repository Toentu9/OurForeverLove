/* =========================================================
   PHẦN MÙA ĐÔNG: tim băng → cực quang → hộp quà Giáng sinh
   ========================================================= */
window.Winter = (() => {
  'use strict';

  /* ✏️ 6 LỜI ƯỚC TRÊN BẦU TRỜI – sửa chữ ở đây (x, y là vị trí ngôi sao, tính theo %) */
  const WISHES = [
    { x: 12, y: 18, title: 'Điều ước 1', text: 'Viết lời chúc của bạn ở đây ♡', image: '01.jpg' },
    { x: 30, y: 14, title: 'Điều ước 2', text: 'Viết lời chúc của bạn ở đây ♡', image: '02.jpg' },
    { x: 50, y: 20, title: 'Điều ước 3', text: 'Viết lời chúc của bạn ở đây ♡', image: '03.jpg' },
    { x: 70, y: 14, title: 'Điều ước 4', text: 'Viết lời chúc của bạn ở đây ♡', image: '04.jpg' },
    { x: 88, y: 20, title: 'Điều ước 5', text: 'Viết lời chúc của bạn ở đây ♡', image: '05.jpg' },
    { x: 20, y: 31, title: 'Điều ước 6', text: 'Viết lời chúc của bạn ở đây ♡', image: '06.jpg' },
    { x: 40, y: 29, title: 'Điều ước 7', text: 'Viết lời chúc của bạn ở đây ♡', image: '07.jpg' },
    { x: 60, y: 33, title: 'Điều ước 8', text: 'Viết lời chúc của bạn ở đây ♡', image: '08.jpg' },
    { x: 80, y: 30, title: 'Điều ước 9', text: 'Viết lời chúc của bạn ở đây ♡', image: '09.jpg' },
    { x: 10, y: 44, title: 'Điều ước 10', text: 'Viết lời chúc của bạn ở đây ♡', image: '10.jpg' },
    { x: 30, y: 43, title: 'Điều ước 11', text: 'Viết lời chúc của bạn ở đây ♡', image: '11.jpg' },
    { x: 50, y: 47, title: 'Điều ước 12', text: 'Viết lời chúc của bạn ở đây ♡', image: '12.jpg' },
    { x: 70, y: 44, title: 'Điều ước 13', text: 'Viết lời chúc của bạn ở đây ♡', image: '13.jpg' },
    { x: 90, y: 46, title: 'Điều ước 14', text: 'Viết lời chúc của bạn ở đây ♡', image: '14.jpg' },
    { x: 18, y: 59, title: 'Điều ước 15', text: 'Viết lời chúc của bạn ở đây ♡', image: '15.jpg' },
    { x: 38, y: 57, title: 'Điều ước 16', text: 'Viết lời chúc của bạn ở đây ♡', image: '16.jpg' },
    { x: 58, y: 61, title: 'Điều ước 17', text: 'Viết lời chúc của bạn ở đây ♡', image: '17.jpg' },
    { x: 78, y: 58, title: 'Điều ước 18', text: 'Viết lời chúc của bạn ở đây ♡', image: '18.jpg' },
    { x: 10, y: 73, title: 'Điều ước 19', text: 'Viết lời chúc của bạn ở đây ♡', image: '19.jpg' },
    { x: 30, y: 72, title: 'Điều ước 20', text: 'Viết lời chúc của bạn ở đây ♡', image: '20.jpg' },
    { x: 50, y: 76, title: 'Điều ước 21', text: 'Viết lời chúc của bạn ở đây ♡', image: '21.jpg' },
    { x: 70, y: 72, title: 'Điều ước 22', text: 'Viết lời chúc của bạn ở đây ♡', image: '22.jpg' },
    { x: 90, y: 74, title: 'Điều ước 23', text: 'Viết lời chúc của bạn ở đây ♡', image: '23.jpg' },
    { x: 20, y: 87, title: 'Điều ước 24', text: 'Viết lời chúc của bạn ở đây ♡', image: '24.jpg' },
    { x: 40, y: 85, title: 'Điều ước 25', text: 'Viết lời chúc của bạn ở đây ♡', image: '25.jpg' },
    { x: 60, y: 89, title: 'Điều ước 26', text: 'Viết lời chúc của bạn ở đây ♡', image: '26.jpg' },
    { x: 80, y: 85, title: 'Điều ước 27', text: 'Viết lời chúc của bạn ở đây ♡', image: '27.jpg' },
    { x: 12, y: 53, title: 'Điều ước 28', text: 'Viết lời chúc của bạn ở đây ♡', image: '28.jpg' },
    { x: 48, y: 11, title: 'Điều ước 29', text: 'Viết lời chúc của bạn ở đây ♡', image: '29.jpg' },
    { x: 88, y: 60, title: 'Điều ước 30', text: 'Viết lời chúc của bạn ở đây ♡', image: '30.jpg' },
    { x: 32, y: 19, title: 'Điều ước 31', text: 'Viết lời chúc của bạn ở đây ♡', image: '31.jpg' },
    { x: 68, y: 83, title: 'Điều ước 32', text: 'Viết lời chúc của bạn ở đây ♡', image: '32.jpg' },
    { x: 52, y: 68, title: 'Điều ước 33', text: 'Viết lời chúc của bạn ở đây ♡', image: '33.jpg' },
  ];

  /* ✏️ LỜI NHẮN BAY LÊN TỪ HỘP QUÀ – mỗi ảnh lấy lần lượt một câu */
  const NOTES = [
    'Giáng sinh an lành nha vợ ♡', 'Lạnh thì qua đây anh ôm', 'Cười lên là anh tan chảy', 'Thương em nhiều hơn hôm qua',
    'Đi đâu cũng muốn đi cùng em', 'Cảm ơn em đã ở đây', 'Mùa nào cũng là mùa thương em', 'Mãi như vầy nha',
    'Em là món quà của anh', 'Nhớ em, dù mới gặp',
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
  const ice = ['#1d5fb8', '#2f86d6', '#55b4ee', '#8fd6fa'].map((c) => sprite(c, false));
  const crystals = ['#2a73c9', '#4aa8e8'].map((c) => sprite(c, true));
  const snowBlue = sprite('#8ec5ee', true);
  let pts = [], snowA = [];

  /* Trái tim 3D: đường viền tim chuẩn, phồng ra hai mặt như chiếc gối */
  const shades = ['#0b3f8c', '#1660bd', '#2a82d8', '#4fb0ee', '#8ed6ff'].map((c) => sprite(c, false));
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
      glow.addColorStop(0, 'rgba(110,190,250,.34)'); glow.addColorStop(1, 'rgba(110,190,250,0)');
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
    const fresh = (W, H, anywhere) => ({ x: rand(20, W - 20), y: anywhere ? rand(0, H * .8) : rand(-120, -30), r: rand(13, 23), v: rand(35, 80), p: rand(0, 7), spin: rand(-1, 1) });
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
      [['#122a4a', .86, 0], ['#d9ecfa', .92, 2]].forEach(([c, base, ph]) => {   // đồi tuyết
        g.fillStyle = c; g.beginPath(); g.moveTo(0, H);
        for (let x = 0; x <= W + 10; x += 10) g.lineTo(x, H * base + Math.sin(x / W * 7 + ph) * H * .025);
        g.lineTo(W, H); g.fill();
      });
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
      $('#wishImage').src = 'images/winter/' + w.image; $('#wishImage').alt = 'Ảnh cho ' + w.title;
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

  function launch() {
    if (document.hidden || zoom.classList.contains('show')) return;
    const i = next++, n = order[i % PHOTO_COUNT], note = NOTES[i % NOTES.length];
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'flyer';
    el.innerHTML = `<img src="images/winter/${String(n).padStart(2, '0')}.jpg" alt="Kỷ niệm mùa đông ${n}"><span></span>`;
    el.querySelector('span').textContent = note;
    flyers.appendChild(el);
    const W = gift.clientWidth, H = gift.clientHeight, w = el.offsetWidth;
    const lanes = [.14, .72, .38, .9, .04, .58];
    const x = lanes[i % lanes.length] * (W - w) - (W - w) / 2, r = rand(-9, 9);
    const a = el.animate([
      { transform: `translate(-50%, 0) scale(.15) rotate(0deg)`, opacity: 0 },
      { transform: `translate(calc(-50% + ${x * .8}px), ${-H * .22}px) scale(1) rotate(${r}deg)`, opacity: 1, offset: .25 },
      { transform: `translate(calc(-50% + ${x}px), ${-H * .66}px) scale(1) rotate(${-r}deg)`, opacity: 0 },
    ], { duration: 9500, easing: 'linear' });
    a.onfinish = () => el.remove();
    el.addEventListener('click', () => {
      $('#zoomImg').src = el.querySelector('img').src; $('#zoomNote').textContent = note;
      zoom.classList.add('show'); flyers.getAnimations({ subtree: true }).forEach((m) => m.pause());
    });
  }
  zoom.addEventListener('click', () => { zoom.classList.remove('show'); flyers.getAnimations({ subtree: true }).forEach((m) => m.play()); });

  box.addEventListener('click', () => {
    if (gift.classList.contains('open')) return;
    gift.classList.add('open');
    setTimeout(() => { if (!gift.classList.contains('open')) return; launch(); timer = setInterval(launch, 1700); }, 450);
  });

  const winterFx = touchFx($('#scene-winter')), giftFx = touchFx(gift);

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
      leave() { giftPainter.stop(); giftFx.stop(); clearInterval(timer); next = 0; flyers.textContent = ''; zoom.classList.remove('show'); gift.classList.remove('open'); },
    },
  };
})();
