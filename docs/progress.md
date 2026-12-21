# Progress: The Thunderverse

## 22 Dec 2026: first build (local only)
- New site, same format as Thunder Land. The old site and its link stay as they are (different event, link already with the client).
- Built from `Thums Up 50 SRK Kochi - Black Red.pptx`, slides 1–55 → 35 site slides. Name and URL: `thums-up-srk`.
- Checked: every slide at 1920×945, dense slides at 1280×720, phone at 390 px (scroll mode, no sideways scroll),
  click-through (glass, VR 10 frames, meet, seeding, link cards), `npm run smoke` PASS against the dev server.

### Left out
- Hidden slides 56–76, including the budget slide (61).
- The "[₹X]" budget line on deck 39, and the team notes.

### Copy fixes
- "Our's" → "Ours"; "Why Rebel?" → "Why Reble?"; "until the we feel" → "until we feel"; "TCC" → "TCCC";
  "come through" → "come true"; "signatured" → "signed"; small grammar fixes in the Toofani asks.

### Flags for the team (site follows the deck)
- "TOP 22: Pop culture" lists 20 names, so the cohorts add to 48, not 50.
- Listed Instagram followers add to about 117M; deck 5 says "170M+".
- The two in-ad videos (deck 45) have black bars baked in.
- The packaging (sip) and venue desk pictures show "Thunderland" in small print.

## 22 Dec 2026: published (user: "push and give me url vercel")
- Repo: github.com/rahultsbi/thums-up-srk (public, made by the user). First commit d06025f.
- Vercel project `thums-up-srk`, live at **https://thums-up-srk.vercel.app** (also /storm).
  - Not Git-connected: Vercel can't link rahultsbi repos ("need admin or write access", as with TACO). Deploy with
    `vercel deploy --prod` from this folder after each push.
  - Login on: same Neon DB and Outlook SMTP as the other Thums Up sites (values copied from tsbi-events' development
    env), own `SESSION_SECRET`. Rows are `site = 'srk'`; they show on thums-up-thunder-land.vercel.app/admin as "srk".
- Checked: smoke PASS on the production build (vite preview :4191). Live: pages redirect to /login, media get a 401,
  the login APIs answer (bad email 400; verify reaches the DB); with a session the deck, photos and videos load.
