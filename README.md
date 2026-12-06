# Pane Perfetto v5.0

**Pane Perfetto** is an artisanal Italian bread & pizza baker's math calculator, fermentation planner (*Tabella di Marcia*), and offline-capable Progressive Web App (PWA) available in both **Italian (IT)** and **English (EN)** with **°F / °C** support.

---

## Features

- **4 Classic Italian Style Presets**
  - **Pane Classico** (65% hydration, Dutch Oven thermal protocol)
  - **Ciabatta** (80% hydration, gentle coil folds, stone + steam)
  - **Focaccia** (75% hydration, 5% EVOO, automatic *salamoia* brine emulsion)
  - **Pizza** (62% hydration, ~260g *panetti*, Ooni / Baking Steel protocol)
- **4 Fermentation Methods**
  - **Direct Dough** (*Diretto*)
  - **Biga (45% hydration)** & **Poolish (100% hydration)** with customizable flour share (15–50%), separate pre-ferment temperature, and lead hours
  - **Sourdough (*Lievito Madre*)** supporting both stiff *Pasta Madre* (50% hydration) and liquid *Li.Co.Li.* (100% hydration) with adjustable inoculation (10–35%)
- **Flour Blend & Editable Salt %**
  - Optional secondary flour blends (Whole Wheat, *Semola Rimacinata*, Stone-Ground *Tipo 1*, Rye) with mass-conserving baker's percentages and smart hydration tips
- **Desired Dough Temperature (DDT) Water Calculator**
  - Calculates exact mixing water temperature from Target DDT, Room Temp, Flour Temp, Pre-ferment Temp (when applicable), and Mixer Friction (Hand / Spiral / Stand)
- **Interactive *Tabella di Marcia* & Kitchen Companion**
  - Forward (**Start Time**) or Reverse (**Target Bake Finish Time**) scheduling
  - Checkable steps with progress bar, built-in countdown timers with Web Audio chime, **Screen Wake Lock** ("Keep Awake"), one-click **`.ics` calendar export**, **Copy Recipe**, and **Print Sheet**
  - Local **Saved Presets** and **Baker's Notebook & Log** persisted in `localStorage`
- **Bilingual *Vocabolario ed Etimologia Latina***
  - Classical & Vulgar Latin etymology cards with macrons in both Italian and English

---

## Project Structure

```text
pane-perfetto/
├── index.html
├── manifest.json
├── sw.js
├── css/
│   └── styles.css
├── js/
│   ├── app.js          # App bootstrap, event wiring, SW registration
│   ├── ui.js           # DOM rendering, bilingual sync, copy formatter
│   ├── styles.js       # 4 style presets, flour blends, temp formatters
│   ├── calculator.js   # Baker's math, yeast kinetics, sourdough, DDT, warnings
│   ├── schedule.js     # Chronological Tabella di Marcia generator
│   ├── ics.js          # RFC 5545 .ics calendar export
│   ├── lexicon.js      # Bilingual Italian/Latin baking lexicon
│   ├── storage.js      # localStorage persistence & v4 -> v5 migration
│   └── timers.js       # Countdown timer controller & Screen Wake Lock
├── icons/
│   ├── icon-192x192.png
│   └── icon-512x512.png
└── tests/
    ├── calculator.test.js
    ├── schedule.test.js
    └── ics.test.js
```

---

## Running Locally & Testing

Pane Perfetto v5.0 is a zero-build ES-module web app with zero runtime dependencies.

```bash
# Run unit tests (requires Node 20+/22+)
npm test

# Serve locally on http://localhost:8080
npm run serve
```

## Deploying to GitHub Pages

1. Push/merge to `main`.
2. In GitHub repository **Settings → Pages**, set **Source** to **Deploy from a branch**, branch **`main`**, folder **`/ (root)`**.
3. All asset, manifest, and Service Worker paths use relative `./` URLs so the app works seamlessly at `https://<username>.github.io/Pane-Perfetto/`.
