/* =========================================================
   TRANG TRÍ "KỶ NIỆM MỘT NĂM"
   cành hoa, bó hoa, dây cờ tim, bóng bay, lấp lánh
   (chỉ thêm lớp nền phía sau, không đụng vào nội dung)
   ========================================================= */
(() => {
  'use strict';
  const HEART = 'M0 10C-4 7-12 1-12-5C-12-10-8-12-5-12C-2-12 0-10 0-8C0-10 2-12 5-12C8-12 12-10 12-5C12 1 4 7 0 10Z';
  const heart = (x, y, s, fill, r = 0, extra = '') =>
    `<path d="${HEART}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="${fill}" ${extra}/>`;

  /* hoa 5 cánh */
  const bloom = (x, y, s, fill, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${
    [0, 72, 144, 216, 288].map((a) => `<path d="M0 0C-7-3-9-12-3-13Q0-11 3-13C9-12 7-3 0 0Z" transform="rotate(${a})" fill="${fill}" stroke="#fff" stroke-width=".9"/>`).join('')
  }<circle r="3.2" fill="#ffd98a"/><circle r="1.3" fill="#e0457b"/></g>`;

  /* hoa hồng cuộn */
  const rose = (x, y, s, a, b) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="17" fill="${a}"/>
    <path d="M-12 2C-10-11 9-13 12-1C13 9 1 13-5 8C-10 3-5-6 2-5C8-4 7 4 2 4C-1 4-2 1 0 0" fill="none" stroke="${b}" stroke-width="2.6" stroke-linecap="round"/></g>`;

  const leaf = (x, y, r, s = 1, fill = '#a9d3b4') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
    <path d="M0 0C9-11 27-10 36 0C26 10 9 11 0 0Z" fill="${fill}"/><path d="M3 0H30" stroke="#fff" stroke-width="1" opacity=".7"/></g>`;

  const limb = (d, w) => `<path d="${d}" fill="none" stroke="#b9808c" stroke-width="${w}" stroke-linecap="round"/>`;

  const hang = (x, y, len, s, fill, delay) => `<g class="ld-hang" style="animation-delay:${delay}s">
    <path d="M${x} ${y}v${len}" stroke="#e59ab3" stroke-width="1.1"/>${heart(x, y + len + 8 * s, s, fill)}</g>`;

  const corner = (side) => `<svg class="ld-corner ld-corner--${side}" viewBox="0 0 220 200">
    ${limb('M-8 22C30 28 62 18 96 26S150 30 176 16', 5)}${limb('M-8 14C24 40 30 76 22 108S18 142 28 160', 4.2)}${limb('M22 36C42 52 60 56 78 52', 2.6)}
    ${hang(104, 27, 34, .8, '#ff8fb4', 0)}${hang(150, 25, 18, .6, '#ffb3cd', -1.2)}${hang(62, 54, 46, .66, '#ff6f9f', -2)}
    ${leaf(44, 24, -38)}${leaf(108, 28, 24, .85)}${leaf(24, 92, 16)}${leaf(20, 130, 142, .8)}${leaf(70, 52, 30, .75)}${leaf(160, 22, -22, .7)}
    ${bloom(18, 24, 1.75, '#ff9dbd', 12)}${bloom(52, 18, 1.15, '#ffc6d9', 40)}${bloom(20, 62, 1.25, '#ffd0e0', -18)}${bloom(48, 42, .9, '#ff86ae', 8)}
    ${bloom(90, 24, 1.05, '#ffb3cd', 22)}${bloom(126, 27, .72, '#ff9dbd')}${bloom(176, 16, .82, '#ffc6d9', 30)}${bloom(24, 112, .95, '#ff9dbd', 50)}
    ${bloom(28, 160, .7, '#ffc6d9')}${bloom(80, 52, .78, '#ffd9c7', 14)}
  </svg>`;

  const bouquet = (side) => `<svg class="ld-bouquet ld-bouquet--${side}" viewBox="0 0 200 160">
    ${leaf(30, 130, -96, 2)}${leaf(36, 138, -58, 2.1, '#bfe0c6')}${leaf(48, 146, -24, 2.2)}${leaf(52, 156, -4, 2.4, '#bfe0c6')}${leaf(18, 130, -122, 1.6, '#bfe0c6')}
    ${rose(38, 122, 1.55, '#ff8fb4', '#e0457b')}${rose(86, 140, 1.2, '#ffc6d9', '#ff6f9f')}${rose(22, 84, .95, '#ffd9c7', '#f08f78')}
    ${bloom(70, 100, 1.45, '#ffb3cd', 18)}${bloom(122, 146, 1.05, '#ff9dbd', 36)}${bloom(46, 62, .85, '#ffd0e0')}${bloom(104, 114, .7, '#fff', 10)}${bloom(12, 152, 1.3, '#ffc6d9')}
    ${heart(92, 76, .62, '#ff6f9f', 18)}${heart(140, 122, .46, '#ff8fb4', -16)}
  </svg>`;

  const garland = () => {
    const n = 11, colors = ['#ff8fb4', '#fff', '#ffb3cd', '#ffd9c7'];
    const y = (u) => 4 + 4 * 26 * u * (1 - u);
    let flags = '';
    for (let i = 0; i < n; i++) {
      const u = (i + .5) / n;
      flags += `<g class="ld-hang" style="animation-delay:${-i * .35}s">${heart(u * 720, y(u) + 11, .92, colors[i % colors.length], 0, 'stroke="#ff8fb4" stroke-width="1.4"')}</g>`;
    }
    return `<svg class="ld-garland" viewBox="0 0 720 52"><path d="M0 4Q360 56 720 4" fill="none" stroke="#e59ab3" stroke-width="1.6"/>${flags}</svg>`;
  };

  const balloons = (side) => {
    const one = (x, y, s, fill) => `${heart(x, y, s, fill)}<ellipse cx="${x - 5 * s}" cy="${y - 6 * s}" rx="${2.6 * s}" ry="${1.6 * s}" transform="rotate(-35 ${x - 5 * s} ${y - 6 * s})" fill="#fff" opacity=".7"/>`;
    return `<svg class="ld-balloons ld-balloons--${side}" viewBox="0 0 100 160">
      <path d="M32 46Q44 90 52 140M70 36Q56 88 52 140M54 76Q48 108 52 140" fill="none" stroke="#e59ab3" stroke-width="1"/>
      ${one(30, 32, 2.1, '#ff9dbd')}${one(70, 24, 1.8, '#ffd0e0')}${one(55, 64, 1.55, '#ff6f9f')}
      <path d="M52 140C40 130 38 146 52 140C66 146 64 130 52 140L44 156M52 140l8 16" fill="#ff8fb4" stroke="#ff8fb4" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  };

  const sparks = (list, color) => list.map(([x, y, s], i) =>
    `<i class="ld-spark" style="left:${x}%;top:${y}%;--s:${s}px;--c:${color[i % color.length]};--d:${2.4 + (i % 4) * .5}s;--dl:${-i * .47}s"></i>`).join('');

  const tufts = (xs) => xs.map(([x, s], i) => `<svg class="ld-tuft" viewBox="0 0 60 40" style="left:${x}%;scale:${s}">
    ${leaf(30, 39, -155, .7)}${leaf(30, 39, -26, .7)}
    <path d="M30 40Q24 26 17 20M30 40V12M30 40Q37 28 45 23" fill="none" stroke="#8fc19d" stroke-width="1.8"/>
    ${bloom(17, 20, .62, i % 2 ? '#ffc6d9' : '#ff9dbd')}${bloom(30, 12, .78, i % 2 ? '#ff9dbd' : '#ffd0e0', 20)}${bloom(45, 23, .55, '#ffb3cd', 40)}</svg>`).join('');

  const SPOTS = [[12, 30, 14], [86, 24, 18], [7, 58, 11], [92, 47, 13], [22, 76, 16], [78, 72, 11], [68, 12, 12], [31, 16, 10], [95, 66, 15], [4, 42, 16]];
  const PINK = ['#ff8fb4', '#fff', '#ffb3cd'];

  const add = (id, html) => {
    const scene = document.getElementById(id);
    if (scene) scene.insertAdjacentHTML('afterbegin', `<div class="love-decor" aria-hidden="true">${html}</div>`);
  };

  add('scene-welcome', garland() + corner('l') + corner('r') + balloons('l') + balloons('r') + bouquet('l') + bouquet('r') + sparks(SPOTS, PINK));
  add('scene-time', corner('l') + corner('r') + bouquet('l') + bouquet('r') + sparks(SPOTS, PINK));
  add('scene-tree', corner('l') + corner('r') + bouquet('l') + bouquet('r') + tufts([[9, 1], [19, .72], [81, .8], [91, 1.05]]) + sparks(SPOTS.slice(0, 7), PINK));
  add('scene-letter', corner('l') + corner('r') + bouquet('l') + bouquet('r') + sparks(SPOTS.slice(0, 6), PINK));
  add('scene-music', corner('l') + corner('r') + bouquet('l') + bouquet('r') + sparks(SPOTS, PINK) +
    '<div class="music-notes">' + '<i>♪</i><i>♫</i><i>♬</i>'.repeat(2) + '</div>');
  add('scene-final', tufts([[8, .9], [17, .6], [83, .65], [92, .95]]) +
    sparks([[10, 9, 9], [87, 7, 11], [23, 22, 7], [78, 19, 8], [6, 36, 8], [94, 33, 7], [14, 55, 10], [88, 58, 9], [32, 6, 6], [68, 4, 7], [5, 70, 7], [95, 74, 8]],
      ['#ffd3e4', '#ff9dbd', '#fff']));
})();

/* Trang thư: chạm vào một ảnh trong vòng xoay → xem ảnh lớn */
(() => {
  'use strict';
  const gallery = document.getElementById('gallery');
  if (!gallery) return;
  const view = document.createElement('div');
  view.className = 'photo-view';
  view.innerHTML = '<img alt="" /><button type="button" aria-label="Đóng ảnh">×</button>';
  document.body.appendChild(view);
  const big = view.querySelector('img');
  let card = null, x = 0, y = 0, openedAt = 0;
  const close = () => view.classList.remove('open');

  gallery.addEventListener('pointerdown', (e) => {
    card = e.target.closest('.mcard'); x = e.clientX; y = e.clientY;
  });
  gallery.addEventListener('pointerup', (e) => {
    if (card && Math.hypot(e.clientX - x, e.clientY - y) < 8) {   // chạm, không phải vuốt
      const img = card.querySelector('img');
      big.src = img.src; big.alt = img.alt;
      openedAt = performance.now();
      view.classList.add('open');
    }
    card = null;
  });
  gallery.addEventListener('pointercancel', () => { card = null; });
  view.addEventListener('click', () => { if (performance.now() - openedAt > 350) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
})();
