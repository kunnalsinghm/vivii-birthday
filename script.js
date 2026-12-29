const MONTH = 3, DAY = 13; // birthday

function tick() {
  const now = new Date();
  const today = now.getMonth() === MONTH - 1 && now.getDate() === DAY;
  let target = new Date(now.getFullYear(), MONTH - 1, DAY);
  if (target < now) target.setFullYear(now.getFullYear() + 1);
  const t = today ? 0 : Math.floor((target - now) / 1000);
  const values = { d: t / 86400, h: t / 3600 % 24, m: t / 60 % 60, s: t % 60 };
  for (const id in values) document.getElementById(id).textContent = String(Math.floor(values[id])).padStart(2, '0');

  // add ?preview to the address to test the birthday surprise
  const unlocked = today || location.search === '?preview';
  document.getElementById('locked').hidden = unlocked;
  document.getElementById('open').hidden = !unlocked;
  if (today) document.querySelector('.date').textContent = 'Happy birthday, Viviii ♡';
  if (today) document.getElementById('title').innerHTML = 'Happy birthday,<br><em>Viviii</em> ♡';
}
tick();
setInterval(tick, 1000);

document.querySelectorAll('[data-open]').forEach(b =>
  b.addEventListener('click', () => document.getElementById(b.dataset.open).showModal()));
document.querySelectorAll('dialog').forEach(d => {
  d.querySelector('.x').addEventListener('click', () => d.close());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => d.querySelectorAll('audio,video').forEach(a => a.pause()));
});

// Our story opens a pop-up; Countdown returns to the top
document.querySelector('a[href="#story"]').addEventListener('click', e => { e.preventDefault(); document.getElementById('story-box').showModal(); });

// butterflies, glowing dust, block clouds, click hearts
const cv = document.getElementById('fx'), g = cv.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd = (a, b) => a + Math.random() * (b - a);
const dust = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: rnd(1, 3), s: rnd(.008, .03), p: rnd(0, 6) }));
const flies = Array.from({ length: 8 }, (_, i) => ({ kind: i % 4, x: rnd(.1, .9), y: rnd(.15, .75), p: rnd(0, 6), size: rnd(7, 12), c: ['#ff6fb5', '#ffd1ec', '#c58cff'][i % 3] }));
const clouds = [[.1, .17, .006], [.45, .1, .004], [.7, .3, .008], [.9, .52, .005]];
const wings = [1, 2, 3, 4].map(n => Object.assign(new Image(), { src: `assets/fly${n}.webp` }));
let hearts = [];
addEventListener('pointerdown', e => {
  if (e.target.closest('dialog')) return;
  for (let i = 0; i < 12; i++) hearts.push({ x: e.clientX, y: e.clientY, vx: rnd(-90, 90), vy: rnd(-160, -30), life: 1 });
});
function glow(x, y, r, a) {
  const f = g.createRadialGradient(x, y, 0, x, y, r);
  f.addColorStop(0, `rgba(255,225,240,${a})`); f.addColorStop(1, 'rgba(255,160,210,0)');
  g.fillStyle = f; g.fillRect(x - r, y - r, r * 2, r * 2);
}
let last = 0;
function draw(ms) {
  const t = ms / 1000, dt = Math.min(t - last, .05); last = t;
  const W = innerWidth, H = innerHeight, d = devicePixelRatio || 1;
  if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = W * d; cv.height = H * d; }
  g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
  const z = Math.max(.7, Math.min(W / 1900, H / 900)); // effect size follows the screen
  if (!still) {
    const b = document.body.getBoundingClientRect(), k = b.width / 1672;
    if (W > 900) { // glow on the big heart, sun and lantern
      glow(b.left + 1195 * k, b.top + 185 * k, 130 * k, .22 + .15 * Math.sin(t * 2));
      glow(b.left + 1022 * k, b.top + 342 * k, 90 * k, .2 + .08 * Math.sin(t * 1.3));
      glow(b.left + 1482 * k, b.top + 492 * k, 55 * k, .3 + .1 * Math.sin(t * 7) * Math.sin(t * 3));
    }
    g.fillStyle = 'rgba(255,240,250,.35)';
    g.save(); g.beginPath();
    if (W > 900) { g.rect(b.left + 780 * k, b.top + 80 * k, W, 180 * k); g.rect(0, 0, b.left, H * .5); } else g.rect(0, 0, W, H);
    g.clip();
    for (const [x, y, s] of clouds) {
      const cx = ((x + t * s) % 1.2 - .1) * W, cy = W > 900 ? b.top + (90 + y * 220) * k : y * H, u = Math.max(8, W / 160);
      for (const [i, j, w] of [[1, 0, 3], [0, 1, 6], [2, 2, 3]]) g.fillRect(cx + i * u, cy + j * u, w * u, u);
    }
    g.restore();
    for (const p of dust) glow(((p.x + Math.sin(t * .4 + p.p) * .015) % 1) * W, ((p.y - t * p.s) % 1 + 1) % 1 * H, p.r * 4 * z, .5 + .4 * Math.sin(t * 2 + p.p));
    for (const f of flies) {
      const x = (f.x + .09 * Math.sin(t * .23 + f.p) + .03 * Math.sin(t * .9 + f.p * 2)) * W;
      const y = (f.y + .08 * Math.sin(t * .31 + f.p * 3) + .012 * Math.sin(t * 3 + f.p)) * H;
      const img = wings[f.kind];
      if (img.complete && img.naturalWidth) {
        const size = f.size * 5.5 * z, ratio = img.naturalHeight / img.naturalWidth;
        g.save(); g.translate(x, y); g.rotate(Math.sin(t + f.p) * .3);
        g.scale(.35 + .65 * Math.abs(Math.sin(t * 8 + f.p)), 1); // wing flap
        g.drawImage(img, -size / 2, -size * ratio / 2, size, size * ratio);
        g.restore();
      }
    }
  }
  g.font = `${22 * z}px serif`; g.fillStyle = '#e0337f';
  hearts = hearts.filter(h => (h.life -= dt) > 0);
  for (const h of hearts) { h.x += h.vx * z * dt; h.y += h.vy * z * dt; h.vy += 120 * dt; g.globalAlpha = h.life; g.fillText('♥', h.x, h.y); }
  g.globalAlpha = 1;
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);

// tap a gallery photo to see it large
document.querySelectorAll('.gallery img').forEach(i => i.addEventListener('click', () => {
  const v = document.getElementById('viewer');
  v.querySelector('img').src = i.src;
  v.showModal();
}));

// envelope: sealed, then cover note, then the letter
const show = id => ['sealed', 'cover', 'full'].forEach(x => document.getElementById(x).hidden = x !== id);
document.querySelector('.seal').onclick = () => show('cover');
document.querySelector('#cover .go').onclick = () => { show('full'); document.getElementById('letter').scrollTop = 0; };
document.getElementById('letter').addEventListener('close', () => show('sealed'));
