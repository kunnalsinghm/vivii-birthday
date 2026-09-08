# Viviii's Birthday Countdown 💌

A single-page, no-build, no-cost romantic countdown site. Pure HTML/CSS/JS —
no frameworks, no build step, no environment variables. Deploys straight to
Vercel's free tier.

```
viviii-birthday/
├── index.html      the page
├── style.css        all styling
├── script.js        countdown, modal, and audio logic
├── assets/
│   ├── photo.jpg    <- replace with your photo
│   └── song.wav      <- replace with your song
└── README.md
```

## 1. Run it locally

No build tools needed — it's static HTML. Two easy options:

**Option A — just open it**
Double-click `index.html` to open it in your browser. Everything works
except that some browsers restrict `<audio>` from loading local files this
way, so Option B is more reliable.

**Option B — a tiny local server (recommended)**
From inside the `viviii-birthday` folder, run one of these (whichever you
have installed) and then visit `http://localhost:8000`:

```bash
# Python 3 (built into macOS/Linux, easy install on Windows)
python3 -m http.server 8000

# or Node
npx serve .
```

## 2. Where to put her photo

Replace the placeholder file at:

```
assets/photo.jpg
```

Just save your photo with the exact same filename (`photo.jpg`) in that
same folder, overwriting the placeholder. If your photo is a `.png` or
`.jpeg` instead, either rename it to `photo.jpg`, or open `index.html` and
change this line to match your filename:

```html
<img src="assets/photo.jpg" alt="A favorite photo of us" id="our-photo">
```

## 3. Where to put your song

Replace the placeholder file at:

```
assets/song.wav
```

with your own audio, saved with the exact same filename. If your file is
an `.mp3` instead of `.wav`, open `index.html` and update this line to
match your filename:

```html
<audio id="our-song" src="assets/song.wav" preload="none" loop></audio>
```

e.g. change `assets/song.wav` to `assets/song.mp3`.

**Important note on copyright:** the placeholder song is a short original
synthesized melody (not a real copyrighted track) so the play button works
out of the box. If you use a copyrighted song you own a copy of, that's
fine for a private/personal page like this — just don't publish someone
else's music publicly without the right to do so.

The song never autoplays — it only starts when she taps "Our Song," and
tapping again pauses it.

## 4. Where to edit the birthday message

Open `index.html` and find the `Message Modal` section — edit the text
inside `<div class="modal__body" id="message-body">`:

```html
<div class="modal__body" id="message-body">
  <p>My Viviii,</p>
  <p>Every year I get to celebrate you feels like a gift to me...</p>
  ...
</div>
```

Each `<p>` tag is one paragraph — add, remove, or rewrite as many as you
like.

## 5. Where to change her name

Her name appears in two places in `index.html`:

- The page title: `<title>Countdown to Viviii's Special Day</title>`
- The headline: `<span class="hero__name">Viviii's</span>`

And once in `script.js`'s comments/labels if you want to personalize
further (optional).

To change the date it counts down to, open `script.js` and edit the two
lines at the top:

```js
var BIRTHDAY_MONTH = 11; // November
var BIRTHDAY_DAY = 30;
```

The countdown always targets the next upcoming occurrence of that date —
so it'll still work correctly next year too.

## 6. Deploy to Vercel for free

No environment variables, no backend, no build command required.

**Easiest way — Vercel's web dashboard:**
1. Go to [vercel.com](https://vercel.com) and sign up / log in (free).
2. Click **Add New → Project**.
3. Choose **"Deploy without Git"** and drag-and-drop the whole
   `viviii-birthday` folder onto the upload area — or push the folder to
   a new GitHub repo first and import that repo instead.
4. Leave the framework preset as **"Other"** (no build command, no output
   directory needed — it's already static files).
5. Click **Deploy**. In under a minute you'll get a live URL like
   `viviii-birthday.vercel.app` you can send her.

**Or with the Vercel CLI:**
```bash
npm install -g vercel
cd viviii-birthday
vercel
```
Follow the prompts (accept the defaults) and it'll give you a live link.

## What was tested

- All three buttons (Message, Our Pic, Our Song) open/trigger correctly.
- The Message modal opens, is readable, closes via the × button, the
  Escape key, or clicking outside it.
- The Photo modal opens and displays the image the same way.
- The song button toggles play/pause correctly and updates its icon/label.
- Audio has `preload="none"` and no `autoplay` attribute — it never plays
  until tapped.
- Layout is responsive from small phones (2-column countdown grid) up to
  desktop (4-column).
- All asset paths are relative (`assets/...`), so it works identically
  locally and once deployed on Vercel with zero configuration.
