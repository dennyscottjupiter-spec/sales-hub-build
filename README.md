# Sales Hub — AI-Readiness for Corporate Publishing Sales

> The sales floor that **out-thinks AI** — not the one it replaces.

A static, zero-dependency web app: 15 sales tiles organized into 4 strategic zones, built for reps selling into **PBT (Pharma & Biotech)** and **EECT (Eng, Energy, Chemistry & Tech)** while Harvey, Hebbia, Causaly, and ChatGPT reshape every buyer's expectations. Each tile ships with a copy-pasteable **Master Prompt** — a persona-specific daily starting point.

![Status](https://img.shields.io/badge/status-v1.1-00E0FF) ![Stack](https://img.shields.io/badge/stack-vanilla_HTML_CSS_JS-4F9BFF) ![Build](https://img.shields.io/badge/build-none_required-3DDC97)

---

## TL;DR

- 📦 **What it is** — a static catalog of sales playbooks, served as plain HTML.
- 🛠️ **Stack** — vanilla HTML + CSS + JS. No framework. No bundler. No `npm install`.
- 🚀 **Run it** — double-click `index.html`, or `python3 -m http.server 8080`.
- 🧩 **Extend it** — add an entry to `js/tiles-data.js` and a file in `tiles/`.

---

## The 4 Zones

| Zone | Theme                 | Color    | Example tiles                                              |
| ---- | --------------------- | -------- | ---------------------------------------------------------- |
| Z1   | Deal Execution        | 🔵 Blue   | Account Management, Call Preparation, Objection Handling   |
| Z2   | Revenue Intelligence  | 🟢 Green  | Forecasting, Risk & Churn Control, Pipeline Hygiene        |
| Z3   | AI Fluency            | 🟠 Orange | AI-Powered Prospecting, Prompt Engineering, AI-Augmented Demos |
| Z4   | Enterprise Navigation | 🟣 Purple | Multi-Stakeholder Mapping, Legal & Compliance, Champion Building |

---

## The 15 Tiles (v1.1)

All 15 tiles ship with a **Master Prompt** (section 00) — a persona-specific, copy-pasteable prompt with `{{placeholder}}` variables and an anti-hallucination guardrail.

| # | Tile | Zone | Status | Roles | Master Prompt Persona |
|---|------|------|--------|-------|-----------------------|
| 1 | Account Management | Z1 | ✅ live | AM · CSM · SSM | AM |
| 2 | Call Preparation | Z1 | ✅ live | SC · SSM · AM | SSM |
| 3 | Objection Handling | Z1 | ✅ live | SC · SSM · AM | SSM |
| 4 | Negotiation & Closing | Z1 | 🟡 stub | SSM · AM | SSM |
| 5 | Forecasting | Z2 | ✅ live | SSM · AM | SSM |
| 6 | Risk & Churn Control | Z2 | ✅ live | AM · CSM | CSM |
| 7 | Pipeline Hygiene | Z2 | 🟡 stub | SC · SSM | SSM |
| 8 | Win/Loss Analysis | Z2 | 🟡 stub | SSM · AM | SSM |
| 9 | AI-Powered Prospecting | Z3 | ✅ live | SC · SSM | SC |
| 10 | Prompt Engineering for Sales | Z3 | 🟡 stub | SC · SSM · AM | SC |
| 11 | AI-Augmented Demos | Z3 | 🟡 stub | SC | SC |
| 12 | Competitive AI Intel | Z3 | 🟡 stub | SSM · AM · SC | SSM |
| 13 | Multi-Stakeholder Mapping | Z4 | 🟡 stub | SSM · AM | AM |
| 14 | Legal & Compliance | Z4 | 🟡 stub | SSM · AM | SSM |
| 15 | Champion Building | Z4 | 🟡 stub | SSM · AM · CSM | AM |

**Live = deep-built page with prompts, KPIs, and playbook.**
**Stub = navigable placeholder, slated for production.**

---

## Quick Start

### 1. Open it

The simplest path — no server, no install:

```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

### 2. (Optional) Serve it locally

If your browser blocks something on `file://` (rare for this project, but possible for clipboard APIs in strict modes):

```bash
python3 -m http.server 8080
# Then open http://localhost:8080
```

That's it. No dependencies. No build step.

---

## Project Structure

```
sales-hub-build/
├── index.html              # Landing page — hero, filters, tile grid
├── css/
│   └── styles.css          # Theme tokens + all styling
├── js/
│   ├── tiles-data.js       # window.TILES (15 entries) + window.ZONES (4)
│   └── main.js             # Render grid, filter, copy prompts, scrollspy
├── tiles/
│   ├── account-management.html       ✅ live
│   ├── call-preparation.html         ✅ live
│   ├── objection-handling.html       ✅ live
│   ├── forecasting.html              ✅ live
│   ├── risk-churn-control.html       ✅ live
│   ├── ai-powered-prospecting.html   ✅ live
│   └── ... 10 more stubs
├── CLAUDE.md               # AI agent instructions
├── README.md               # ← you are here
└── README.html             # Offline-readable rendered version
```

---

## How filtering works

The landing page filters the tile grid in real time, fully client-side:

- **Role select** — `AM / CSM / SC / SSM` — keeps only tiles whose `roles[]` includes the selection.
- **Vertical select** — `PBT / EECT` — same logic on `verticals[]`.
- **Search box** — case-insensitive substring match against tile `title + promise`.

All three filters compose. Reset link clears them all.

---

## How to add a tile

Two steps. Total time: ~3 minutes.

### Step 1 — Add it to the data file

`js/tiles-data.js`:

```js
{
  slug: 'discovery-calls',        // kebab-case; must match the file in tiles/
  title: 'Discovery Calls',
  zone: 1,                         // 1 | 2 | 3 | 4
  icon: '◐',                       // a single unicode glyph
  promise: 'Pull pain in 12 minutes flat. No happy-ears.',
  status: 'live',                  // 'live' | 'stub'
  roles: ['SC', 'SSM'],            // AM | CSM | SC | SSM
  verticals: ['PBT', 'EECT'],      // PBT | EECT
  users: 0,                        // optional, live only
  updated: '2026-05-15',           // optional, live only
}
```

### Step 2 — Create the page

`tiles/discovery-calls.html` — copy the structure of an existing live tile (e.g., `tiles/call-preparation.html`). Use `<button class="prompt-copy">Copy</button>` next to `<pre class="prompt-body">` blocks for free clipboard support.

Refresh `index.html`. Done.

---

## Theming

All design tokens live at the top of `css/styles.css` under `:root`:

```css
--bg: #0A1628;          /* navy floor */
--bg-card: #142745;     /* tiles */
--accent: #00E0FF;      /* electric cyan */
--zone-1: #4F9BFF;      /* Deal Execution */
--zone-2: #3DDC97;      /* Revenue Intelligence */
--zone-3: #FF9F45;      /* AI Fluency */
--zone-4: #B388FF;      /* Enterprise Navigation */
```

Change a token, refresh, ship.

---

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari current). Uses:

- CSS custom properties
- Flexbox / Grid
- `navigator.clipboard.writeText()` (requires `https://` or `localhost` — not `file://` in strict-mode browsers)

No polyfills, no transpiling.

---

## Philosophy

> **Static beats stack.** A sales-enablement catalog doesn't need React — it needs to load instantly, render everywhere, and survive a decade of browser churn. Every line of build tooling you skip today is a line you don't owe maintenance to in 2031.

This repo is deliberately small. If a feature would require a dependency, prefer to skip the feature or implement it in 20 lines of vanilla JS.

---

## Roadmap

Short version: ship the remaining 9 stubs as live tiles, one zone at a time.

- **Z1 close-out** — Negotiation & Closing
- **Z2 next** — Pipeline Hygiene, Win/Loss Analysis
- **Z3 next** — Prompt Engineering for Sales, AI-Augmented Demos, Competitive AI Intel
- **Z4 next** — Multi-Stakeholder Mapping, Legal & Compliance, Champion Building

---

## License

Internal sales-enablement asset. Treat as proprietary unless otherwise noted.

---

*Built for reps, by reps · Corporate Publishing · v1.1 · 2026*
