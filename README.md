# The Road to Doom

A focused MCU and multiverse watch tracker for viewers preparing for **Avengers: Doomsday** (December 18, 2026) and **Avengers: Secret Wars**.

Live site: [doomsdaywatch.lol](https://doomsdaywatch.lol/)

---

## Overview

Most MCU watchlists include dozens of unrelated spin-off series alongside core films. The Road to Doom keeps all theatrical MCU releases, key legacy crossovers, and only the narratively required series so viewers can track what matters without filler.

### Included Catalog (64 Titles)

- **MCU Films (39):** All theatrical releases from *Iron Man* (2008) through *The Fantastic Four: First Steps* (2025), *Spider-Man: Brand New Day* (2026), and *Avengers: Doomsday* (2026).
- **Required Series (7):**
  - *Loki* (Seasons 1 & 2) — TVA, Sacred Timeline, and God of Stories Loki
  - *WandaVision* (Season 1) — Scarlet Witch awakening, Darkhold, and White Vision
  - *The Falcon and the Winter Soldier* — Sam Wilson as Captain America, U.S. Agent, and Valentina
  - *What If...?* (Season 1) — Multiverse collapse mechanics and The Watcher
  - *Agatha All Along* — Billy Maximoff (Wiccan)
  - *VisionQuest* — Concluding the *WandaVision* trilogy and bridging directly into *Doomsday*
- **Sony Spider-Verse Legacy (5):** Sam Raimi's *Spider-Man* trilogy (2002–2007) and Marc Webb's *The Amazing Spider-Man* duology (2012–2014).
- **Fox X-Men & Deadpool Legacy (13):** Complete Fox mutant filmography from *X-Men* (2000) through *Logan*, *Deadpool 1–2*, and *The New Mutants* leading into *Deadpool & Wolverine*.

---

## Features

- **Release & Chronological Sorting:** Switch between theatrical release order (grouped by era or phase) and chronological story order with side-quest blocks before *No Way Home* and *Deadpool & Wolverine*.
- **Fast Track (11 Milestones) & Official Countdown Filter:** Dedicated timeline view for the direct narrative spine, plus a one-click filter for Disney+'s official *Countdown to Doomsday* collection.
- **Live Telemetry & Countdown:** Real-time countdown to December 18, 2026 alongside remaining runtime and completion tracking.
- **Stub Wall:** Generates printable ticket stubs for watched titles with custom ratings, watch dates, and notes.
- **Badges, Character Dossiers & Comic Lore:** 12 achievement badges, *Doomsday* character briefings, *Secret Wars* (1984 / 2015) background, and a spoiler-blur toggle.
- **Local Persistence & Audio:** Saves state in `localStorage` with JSON export/import and synthesized Web Audio feedback.

---

## Running Locally

No build step or package manager is required.

```bash
git clone https://github.com/Sarthakfullstack/Doomsdaywatch.git
cd Doomsdaywatch
python -m http.server 8000
```

Then open `http://localhost:8000` in any modern browser, or open `index.html` directly.

---

## Project Structure

- `index.html` — Application shell and layout
- `styles.css` — Graphite theme tokens, typography, and ticket stub styling
- `data.js` — Watchlist catalog, character dossiers, comic lore, and badge rules
- `app.js` — State persistence, sorting/filtering engine, Web Audio synth, and DOM rendering
- `favicon.png` — Site icon
- `CNAME` — Custom domain configuration (`doomsdaywatch.lol`)

---

## Creator

Built by **Sarthak Tiwari** (14-year-old developer).

<a href="https://buymeachai.ezee.li/Sarthakbroke" target="_blank" rel="noopener noreferrer">
  <img src="https://buymeachai.ezee.li/assets/images/buymeachai-button.png" alt="Buy Me A Chai" width="180">
</a>

---

## License

Released under the [MIT License](LICENSE).
