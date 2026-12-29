const CHAPTERS = [
 [
  "Our little beginnings 🌷",
  "Revisit the place where our story began.",
  "Read our old JEE conversations together.",
  "Laugh at our first awkward texts.",
  "Revisit our 11:41 PM, 14th July beginning.",
  "Save all our favourite stickers.",
  "Make a scrapbook of our memories.",
  "Recreate our old conversations.",
  "Take a picture together and compare it with our first one.",
  "Celebrate all our little milestones.",
  "Never run out of random conversations."
 ],
 [
  "Food dates & kitchen adventures 🍕",
  "Have our cold coffee party.",
  "Make cold coffee together.",
  "You sitting on the kitchen slab while I make Maggie.",
  "You filming me while I cook.",
  "Make our famous fried Maggie.",
  "Pizza after our home inauguration.",
  "Cook an entire dinner together.",
  "Feed each other using the same spoon.",
  "Try every Italian pizza we can find.",
  "Visit your dream little pizza place.",
  "Make a list of our favourite restaurants.",
  "Go on midnight pizza dates.",
  "Have ice cream after dinner.",
  "Try making rose-flavoured rousogulla.",
  "Have a food date where we order everything."
 ],
 [
  "Our cosy little world 🫂",
  "Sleep on my chest.",
  "Have endless cuddles.",
  "Big spoon, little spoon.",
  "Fall asleep while spooning.",
  "Wake up with morning cuddles.",
  "Forehead kisses before sleeping.",
  "Random puchis.",
  "Hold hands while walking.",
  "Have a long hug after meeting.",
  "Stay under one blanket on cold nights.",
  "Watch movies while cuddling.",
  "Have lazy mornings with no plans.",
  "Let you steal all the blanket.",
  "Fall asleep listening to each other's heartbeat.",
  "Have long post-cuddle conversations."
 ],
 [
  "Mountains, stars & magical nights ✨",
  "Spend a night inside a tent in the mountains.",
  "Keep each other warm under one blanket.",
  "Have a bonfire outside our tent.",
  "Watch stars lying beside each other.",
  "Watch the Northern Lights together.",
  "Wake up to a mountain sunrise.",
  "Have coffee overlooking snow-covered mountains.",
  "Stay in a room while it's raining outside.",
  "Go trekking together.",
  "Take midnight walks in the mountains.",
  "Watch snowfall together.",
  "Build a tiny snowman.",
  "Have hot chocolate after a cold day.",
  "Have a little mountain picnic.",
  "Take pictures of every beautiful sky."
 ],
 [
  "Paris & the world 🌍",
  "Our Paris summer trip — 2032.",
  "Spend seven beautiful days exploring Paris.",
  "See the Eiffel Tower together.",
  "Have a Seine river cruise.",
  "Watch the Eiffel Tower sparkle at night.",
  "Explore little Parisian cafés.",
  "Have croissants for breakfast.",
  "Take cute pictures on Paris streets.",
  "Wear matching outfits.",
  "Have a special Paris dinner.",
  "Explore little bookstores.",
  "Go to Europe for an F1 race.",
  "You getting a chance to drive.",
  "Visit Switzerland together.",
  "Explore a new country together."
 ],
 [
  "Little adventures 🚗",
  "Go on a long road trip.",
  "Take a train journey together.",
  "Study together during a train journey.",
  "Sleep together during a long journey.",
  "Go on random drives with music playing.",
  "Watch sunsets from beautiful viewpoints.",
  "Walk barefoot on a beach.",
  "Have a little picnic.",
  "Go horse riding together.",
  "Explore a new city without Google Maps.",
  "Visit Christmas markets.",
  "Watch fireworks together.",
  "Go to an amusement park.",
  "Have a photo booth session.",
  "Collect tickets and souvenirs from every trip."
 ],
 [
  "Your dreams, my wishes ❤️",
  "See you become an IFS officer.",
  "Celebrate the day you achieve that dream.",
  "Watch you win your debates.",
  "See you achieve your academic goals.",
  "Support each other's career dreams.",
  "Build things we've always talked about.",
  "Go running together.",
  "Play tennis together.",
  "Try a new sport together.",
  "Enjoy horse riding together.",
  "Celebrate every little achievement.",
  "Be there during difficult days.",
  "Remind each other how capable we are.",
  "Travel the world together.",
  "Watch each other grow into the people we dream of becoming."
 ],
 [
  "Our silly little chapter 🤭",
  "Make each other blush with compliments.",
  "Have a who-laughs-first contest.",
  "Invent a secret handshake.",
  "Write each other surprise notes.",
  "Swap playlists for a whole day.",
  "Cook something new and rate it honestly.",
  "Have a board game rematch.",
  "Try to draw each other.",
  "Learn a silly dance together.",
  "Take the goofiest selfie ever."
 ],
 [
  "Our little home 🏡",
  "Build our own little home.",
  "Decorate our favourite corner together.",
  "Have pizza as our first meal there.",
  "Make a cosy bedroom.",
  "Have a balcony with plants.",
  "Cook breakfast together on lazy Sundays.",
  "Have our own movie nights.",
  "Dance in the living room.",
  "Buy little things for our home.",
  "Have friends over for dinner.",
  "Celebrate festivals together.",
  "Make our home our favourite place in the world."
 ],
 [
  "Our campervan diaries 🚐",
  "Rent a cute campervan and go on a long road trip.",
  "Wake up to mountains outside our van window.",
  "Cook Maggie inside our tiny travel van.",
  "Park somewhere under a sky full of stars.",
  "Drive with our favourite songs playing.",
  "Sleep together in the van after a long day.",
  "Watch sunsets from the back of our van.",
  "Make our little van feel like home."
 ],
 [
  "Just us, being us ♡",
  "Have a pillow fight and act like kids.",
  "Make a playlist of songs that remind us of each other.",
  "Grow old, look back at this list and laugh about all the things we've done."
 ]
];

const KEY = 'vivii-list';
let saved = { done: {}, extra: [] };
try { saved = Object.assign(saved, JSON.parse(localStorage.getItem(KEY))); } catch {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch {} };
const box = document.getElementById('chapters');
const make = (tag, text) => Object.assign(document.createElement(tag), { textContent: text || '' });
function row(id, text, number) {
  const label = make('label'), tick = make('input');
  tick.type = 'checkbox'; tick.checked = !!saved.done[id];
  tick.onchange = () => { saved.done[id] = tick.checked; store(); count(); };
  label.append(tick, make('span', number + '. ' + text));
  return label;
}
function count() {
  const all = box.querySelectorAll('input');
  document.getElementById('count').textContent = box.querySelectorAll('input:checked').length + ' of ' + all.length + ' done ♡';
}
function render() {
  const open = [...box.querySelectorAll('details')].map(d => d.open);
  box.textContent = '';
  let n = 0;
  const add = (title, rows) => {
    const d = make('details'); d.append(make('summary', title), ...rows);
    d.open = open[box.children.length] ?? !box.children.length;
    box.append(d);
  };
  CHAPTERS.forEach(([title, ...items]) => add(title, items.map(t => { n++; return row(n, t, n); })));
  if (saved.extra.length) add('Our new plans 💫', saved.extra.map(x => {
    const r = row(x.id, x.text, ++n), del = make('button', '×');
    del.setAttribute('aria-label', 'Remove');
    del.onclick = e => { e.preventDefault(); saved.extra = saved.extra.filter(y => y !== x); store(); render(); };
    r.append(del); return r;
  }));
  count();
}
function addPlan() {
  const input = document.getElementById('plan'), text = input.value.trim();
  if (!text) return;
  saved.extra.push({ id: 'x' + Date.now(), text }); store(); input.value = ''; render();
  box.lastElementChild.open = true;
}
document.getElementById('add').onclick = addPlan;
document.getElementById('plan').onkeydown = e => { if (e.key === 'Enter') addPlan(); };
render();
