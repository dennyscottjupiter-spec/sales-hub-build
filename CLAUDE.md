# CLAUDE.md — Sales Hub

Project-level guidance for Claude Code when working in this repository.

## What this project is

**Sales Hub** is a static, single-page web app — a 15-tile playbook (v1.1) for corporate-publishing sales reps who need to out-sell AI-native rivals (Harvey, Hebbia, Causaly, Spellbook, ChatGPT) in 2026.

- Zero build step. Plain HTML / CSS / vanilla JS.
- No backend, no dependencies, no package manager.
- Open `index.html` in a browser and it runs.

## Architecture at a glance

```
sales-hub-build/
├── index.html              # Landing page — filters + tile grid
├── css/
│   └── styles.css          # All styling (CSS custom properties; navy + cyan theme)
├── js/
│   ├── tiles-data.js       # Single source of truth: window.TILES + window.ZONES
│   └── main.js             # Tile rendering, filters, copy-to-clipboard, scrollspy
└── tiles/                  # 15 per-tile pages (6 live, 9 stubs)
    ├── account-management.html
    ├── call-preparation.html
    ├── objection-handling.html
    ├── forecasting.html
    ├── risk-churn-control.html
    ├── ai-powered-prospecting.html
    └── ... (9 "coming soon" stubs)
```

### Key concepts

- **Tile** — a single sales topic (e.g., "Objection Handling"). Each tile is an entry in `window.TILES` AND a file in `tiles/<slug>.html`.
- **Zone** — a thematic grouping of tiles:
  - Zone 1 · Deal Execution (blue `#4F9BFF`)
  - Zone 2 · Revenue Intelligence (green `#3DDC97`)
  - Zone 3 · AI Fluency (orange `#FF9F45`)
  - Zone 4 · Enterprise Navigation (purple `#B388FF`)
- **Status** — `live` (deep-built page) or `stub` (coming-soon placeholder).
- **Roles** — `AM`, `CSM`, `SC` (Solution Consultant), `SSM` (Solution Sales Manager). Used by the role filter.
- **Verticals** — `PBT` (Pharma & Biotech) · `EECT` (Eng, Energy, Chemistry & Tech). Used by the vertical filter.
- **Master Prompt** — section `00` on every tile page. A persona-specific copy-pasteable prompt with `{{placeholder}}` variables and an anti-hallucination guardrail. Wired to the same `.prompt-copy` JS as the prompt library.

## How to run / develop

```bash
# Just open the landing page in a browser:
start index.html        # Windows
open  index.html        # macOS
xdg-open index.html     # Linux

# Or serve locally to avoid file:// quirks:
python3 -m http.server 8080
# → http://localhost:8080
```

No install, no `npm`, no watchers. Changes show on refresh (`Ctrl+Shift+R` to bust the CSS cache — see LEARNINGS [2026-04-24]).

## How to add a tile

1. Add an entry to `window.TILES` in `js/tiles-data.js` (copy an existing one; required keys: `slug`, `title`, `zone`, `icon`, `promise`, `status`, `roles`, `verticals`; live tiles also need `users` and `updated`).
2. Create `tiles/<slug>.html` — mirror the structure of an existing live tile (e.g., `tiles/call-preparation.html`).
3. Refresh `index.html`. The grid re-renders automatically from `window.TILES`.

That's the whole content pipeline — one data file + one HTML file per tile.

## Conventions

- **Vanilla everything.** Don't introduce a framework, bundler, or package.json. If a problem feels like it needs React, it almost certainly doesn't — this is a static catalog.
- **CSS custom properties live in `:root`** at the top of `styles.css`. Theme tweaks go there, not in component selectors.
- **One source of truth for tiles** — never hardcode tile lists in the landing markup; always read from `window.TILES`.
- **Slugs are kebab-case** and must match `tiles/<slug>.html` exactly.
- **Status filter** is implicit: `live` tiles are clickable real pages; `stub` tiles render with `.is-stub` styling.

## Filtering / search behavior

`main.js` runs three filters in series (all client-side):

1. `role` — tile is shown if its `roles[]` includes the selected role.
2. `vertical` — tile is shown if its `verticals[]` includes the selected vertical.
3. `search` — case-insensitive substring match against `title + promise`.

The empty state (`#empty-state`) shows when zero tiles match.

## Deep-page features (live tiles)

Live tile pages share two interactive widgets handled by `main.js`:

- **`.prompt-copy` buttons** — copy the sibling `.prompt-body` text to clipboard via `navigator.clipboard.writeText()`. Shows ✓ Copied for 1.6s.
- **Side-nav scrollspy** — any `.side-nav a[href^="#"]` link gets `.active` toggled based on scroll position of its target section.

If you add new live tiles, reuse these class names and the JS picks them up — no extra wiring.

## Don'ts (project-specific)

- ❌ Don't add a build step / npm / bundler. Static is a feature.
- ❌ Don't rename existing slugs — they're public URLs.
- ❌ Don't move tile data into per-page files; the landing page depends on the unified `window.TILES` array.
- ❌ Don't ship analytics/tracking pixels — no consent banner, no PII, keep it clean.

## See also

- `README.md` — human-facing overview for visitors / contributors.
- `README.html` — rendered offline-readable version of the README.
