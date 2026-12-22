# Thums Up: The Thunderverse (SRK, Kochi): pitch site

50 years of Thums Up ft. Shah Rukh Khan and 50 creators, Grand Hyatt Kochi, 9/10 Feb 2027. Same format as the
Thunder Land site (`D:/ecco/thums-up`, Storm Night look), rebuilt from `D:\ecco\Thums Up 50 SRK Kochi - Black Red.pptx`,
visible slides 1–55 only. Hidden slides 56–76 (budget included) are never used.
Planned URL: https://thums-up-srk.vercel.app (not deployed yet).

```
npm run dev -- --port 5191 --strictPort   # http://localhost:5191 (also /storm)
npm run build && npm run preview          # pitch-day build: http://localhost:4191
URL=http://localhost:5191 npm run smoke   # desktop click-through + phone
```

## Presenting
- Clicker, → / Space / Enter: next click; ←: back. Home / End: first / last slide.
- **P**: presenter bar (on by default on localhost or with `?present`).
- Slide 1: click to break the glass. VR storyboard: one frame per click. Meet and greet, social seeding: one line or column per click.
- The cards on "The evening at a glance" and the cohort cards jump to their slides.

## Where things live
- `index.html`: every slide's markup.
- `src/data/content.js`: run of show, cohorts, creators (handle, followers), hosts, the Toofani asks.
- `src/sections/slides.js`: per-slide builds; `open.js`: break the glass.
- `src/styles/base.css`: layout; `src/variants/storm.*`: palette, type, motion.
- `scripts/extract-deck.py "<deck.pptx>" "<ffmpeg>"`: re-pulls images and videos (maps follow this deck's media numbering).
- `scripts/deck-diff.py "<old>.pptx" "<new>.pptx"`: what changed between two downloads.
- `docs/progress.md`: rulings, copy fixes, flags for the team.
