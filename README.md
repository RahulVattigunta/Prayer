# A Card for Alyssa

A keepsake greeting card — a deck of stationery cards you step through by tap,
swipe, or arrow key. Built as a static site with [Vite](https://vite.dev).

## Running it

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install     # once
npm run dev     # start the dev server, opens http://localhost:5173
```

The dev server hot-reloads: save any file under `src/` and the page updates
without a refresh.

### The other scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload, opens your browser |
| `npm run host` | Same, but also reachable from your phone on the same WiFi |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the built `dist/` locally, to check it before deploying |

### Viewing it on your phone

```bash
npm run host
```

Vite prints a **Network** address (something like `http://192.168.1.20:5173`).
Open that on your phone — same WiFi, no cable needed. This is the one worth
using, since the card is designed for a phone screen first.

## Layout

```
index.html              markup + the SVG botanical library (sprig, bud, rose, wreath)
src/
  main.js               wires the modules to the DOM
  content.js            every word written for Alyssa — the story, verses, petal lines
  js/
    deck.js             card navigation: buttons, swipe, arrow keys
    paper.js            generates the paper grain texture at runtime
    petals.js           the drifting petals on the canvas layer
    characters.js       draws the two of you, with swappable expressions
    story.js            plays the conversation, including the choice
    verses.js           the scripture card
    peony.js            the flower you pull petals from
    breathe.js          the bloom that opens and closes with your breath
    candles.js          the candle tally
    heart.js            the closing heart
    utils.js            SVG helpers and the shared petal path
  styles/
    main.css            imports the rest, in cascade order
    tokens.css          colours, type, motion — change the look here
    base.css            reset, page ground, petal layer
    typography.css      type scale and the ornamental rule
    card.css            the card stock and the deck
    components.css      everything you can touch
```

## Changing the words

All the copy lives in two places:

- **`src/content.js`** — the story beats, the six scripture verses, and the six
  petal lines.
- **`index.html`** — the cover, the greeting, the letter, and the closing card.

### The story card

`STORY` in `src/content.js` is a list of beats played one tap at a time. A beat
is either a spoken line:

```js
{ who: 'her', mood: 'worried', text: "Ugh. It's today." }
```

or a fork, where she picks what she says and he answers accordingly before the
conversation rejoins the main thread:

```js
{
  prompt: 'What do you tell him?',
  choices: [
    { label: '…', say: { who: 'her', … }, reply: { who: 'him', … } },
    …
  ]
}
```

Available moods are `neutral`, `soft`, `warm`, `smile`, `beam`, `worried`,
`sheepish`, `brave`, and `surprised` — see `MOODS` in `src/js/characters.js`.
Add, cut, or rewrite beats freely; the card plays whatever is in the list.

The letter is signed `— praying for you` near the bottom of `index.html`;
change that line to sign it however you like.

## Changing the look

`src/styles/tokens.css` holds every colour and typeface as a custom property.
Adjusting `--plum`, `--blush`, and `--sage` there re-tints the whole card.

The card is deliberately single-theme: it's a piece of printed stationery, so
it looks the same on every device rather than following a dark-mode setting.
It also honours `prefers-reduced-motion` — the drifting petals stop and the
transitions collapse for anyone who asks their device for less movement.

## Hosting it

### GitHub Pages (free, and the link never expires)

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.
It needs one setting turned on first, once:

**Settings → Pages → Build and deployment → Source: _GitHub Actions_**

Merge this branch into `main` and the workflow runs. The card lands at
`https://<user>.github.io/Prayer/` — `vite.config.js` already sets Vite's
`base` to `/Prayer/` for production builds, so the assets resolve.

Watch the run under the repository's **Actions** tab; the deploy step prints
the live URL when it finishes.

### One file, no host at all

```bash
npm run build:single
```

Writes `dist/card-standalone.html` — the whole card, CSS and JS inlined, in a
single file. Open it by double-clicking, put it on any static host, or send it
as an attachment. The only thing it fetches is the Google Fonts stylesheet, and
it degrades to its fallback faces without it.

The same command also writes `dist/card-embed.html`, which is the same content
without the `<html>`/`<head>`/`<body>` wrapper, for hosts that supply their own
document skeleton.

### Anywhere else

`npm run build` writes a plain static `dist/`. Netlify, Vercel, Cloudflare
Pages, or any web server will serve it — set the build command to `npm run
build` and the publish directory to `dist`. If the site is served from a domain
root rather than a subpath, change `base` in `vite.config.js` to `'/'`.

## Fonts

Three faces load from Google Fonts: Gilda Display (headings), EB Garamond
(body), Petit Formal Script (her name and the signature). Each has a real
fallback stack, so the card still reads correctly if the network blocks them.
