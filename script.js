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
  d.addEventListener('close', () => d.querySelectorAll('audio').forEach(a => a.pause()));
});
