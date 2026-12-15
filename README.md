# ReelKit ▶

**Free Hinglish toolkit for short-form creators** — reel hooks, ready-to-post
captions with hashtags, a script timer, and a teleprompter. No sign-up, no
API key, no server: everything runs in your browser.

[![CI](https://github.com/hainice3/reelkit/actions/workflows/ci.yml/badge.svg)](https://github.com/hainice3/reelkit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

## Why ReelKit?

Most creator tools are built for English. Indian creators who speak Hinglish
(Hindi in Roman script) end up translating templates that never sound natural.
ReelKit is Hinglish-first: hooks, captions and calls-to-action written the way
creators actually talk on camera.

## Features

- **🎯 Hook Generator** — 5 scroll-stopping opening lines for your topic,
  across AI & Tech, Study, Motivation, Facts, and Business categories.
- **✍️ Caption Generator** — ready-to-post caption with a comment-keyword CTA
  (e.g. “Comment karo FREE”) and a category hashtag set.
- **⏱️ Script Timer** — paste your script and instantly see the word count,
  estimated speaking time, and whether it fits a 30/45/60/90-second reel.
- **📜 Teleprompter** — full-screen auto-scrolling script reader with speed
  control, so you can record without memorising lines.
- **🌙 Dark / light theme**, mobile-friendly, and your script draft is saved
  locally in your browser.
- **🔒 Private by design** — no accounts, no tracking, no data leaves your
  device.

## Quick start

No build step and no dependencies. Clone and open:

```bash
git clone https://github.com/hainice3/reelkit.git
cd reelkit
# open index.html in any modern browser, or serve it:
npx serve .
```

Or deploy it free on GitHub Pages: **Settings → Pages → Deploy from branch →
`main` / root**.

## Use the core library

The logic lives in [`src/reelkit-core.js`](src/reelkit-core.js) and works in
both the browser and Node:

```js
const ReelKit = require("./src/reelkit-core.js");

ReelKit.generateHooks("ChatGPT ke free features", "ai-tech");
// → ["ChatGPT ke free features use karne wale 90% log ye galti karte hain", …]

ReelKit.scriptFit("Namaste doston, aaj hum baat karenge…", 45);
// → { words: 7, seconds: 3, targetSeconds: 45, status: "short" }

ReelKit.generateCaption({ topic: "AI tools", category: "ai-tech", cta: "FREE" });
// → caption text with CTA and hashtags
```

## Run the tests

```bash
npm test
```

Tests use Node's built-in test runner — nothing to install.

## Project structure

```
reelkit/
├── index.html            # the web app
├── styles.css
├── app.js                # UI wiring
├── src/
│   └── reelkit-core.js   # pure logic (browser + Node)
├── test/
│   └── reelkit-core.test.js
└── .github/workflows/ci.yml
```

## Roadmap

- [ ] More categories (comedy, fitness, cooking, travel)
- [ ] Devanagari Hindi mode alongside Hinglish
- [ ] Save and reuse hook/caption history
- [ ] PWA install + full offline support

## Contributing

Issues and pull requests are welcome — especially new Hinglish hook templates
and categories. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) — free to use, modify and share.
