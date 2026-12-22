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

## 22 Dec 2026: login off (user: "turn off login for this one")
- middleware.js now only sends /login to the deck; the logout button is gone. The deck, creator photos and videos are
  open to anyone with the link. Viewer tracking needs a login, so no visits reach /admin. To lock again, restore
  middleware.js from 0b06b0f and put the logout button back.
- Login page fix (for when it's back): with the email box focused, autofill showed the browser's light blue under
  white text. Added an autofill + focus rule and a dark colour scheme for the inputs.

## 22 Dec 2026: team feedback (Stefy, Saurabh on WhatsApp), local
- Opener: February 2027's calendar behind the glass; breaking it rings the 10th in red; the next click zooms into the
  10th and the line ("On 10th of February… the internet will…") comes in over a ghost of it.
- Teaser: "a night before on social media" in red, so the slide isn't all white.
- Meet and greet: the lines on the left, SRK on stage with ten creators on the right (`meet-srk.webp`, a square crop
  of image112 from hidden slide 70, the team's own "SRK × Thums Up" render; that slide is an older Toofani version,
  not the budget).
- Activations: the infinite wall picture had "Activate Windows" baked in; replaced with the clean copy from the
  Thunder Land site (`photo-infinite-wall.webp`). The photographer (billboard) picture stays, as Saurabh asked.
- Distribution: page cards like the creators (profile picture, name, @handle, followers). The deck names the pages
  only; handles, pictures and counts are ours, from public trackers on 22 Dec (instastatistics, Qoruz, YouTube):
  Log Kya Sochenge 7.1M, Laughter Colours 4.1M, The Indian Sarcasm 3.5M, Instant Bollywood 45.9M, Viral Bhayani 16M,
  Manav Manglani 8.6M, Filmygyan 32.7M, Moviefied (@movifiedbollywood) 874K, Ultra Bollywood 48.1M YouTube
  subscribers (no Instagram account found). Flag to the team to confirm.
- Checked: 1920 and 1280 shots, phone (opener, meet, distribution), smoke PASS on the dev server (50 clicks).
- Video partner recommendations (Saurabh: "already existing photographer wala slide rehne dena", i.e. keep the old
  site's slide): copied from Thunder Land as is (@ww.filmss reel, Neofox Media Sunburn film), after Distribution,
  label "Shooting the night". 36 slides now.

## 22 Dec 2026: client feedback, first five fixes (team: "yeh karde tab tak"), local
- Sound: the glass-break noise is gone; thunder is the only sound (opener and chapter strikes). The unused zap and
  ding sounds went with it.
- Run of show: the client's times (19:00 arrival → 21:40 DJ, after party). SRK is on stage 20:20 – 21:20, about an
  hour (moments 05–09), not 1.5 hours.
- Immersive ad launch: production time is set-up 2–3 days and the VR video 40 days (was "2–3 days").
- Ranveer and the creator's take play side by side, frame by frame: Ranveer's clip ran 48 frames (1.92 s) ahead, so
  `extract-deck.py` trims those off (TRIM); both are now 17.76 s, cut for cut, and the slide keeps the right video on
  the left one's clock (gap measured at ≤ 0.002 s through a loop).
- Timeline: plan + cost approval 28 Dec; VR storyboard (hard deadline) and creator list approval 4 Jan.
- Waiting on the revised deck (Saurabh) for the rest: the revised Thunderverse flow and new slides, the Toofani moment
  as a VT, no stage performance, Thums Up news first in post-event PR, no long-form content the week after, and
  whether Ultra Bollywood is a clipper page.
- Distribution, clipper pages (Stefy): Filmygyan, Moviefied and Ultra Bollywood out; WPF @watchperfectfilms 127K,
  Peak Cinema @peakcinema.on 107K, Thalaiver Version @thalaiver_versions 226K in. Pictures and counts from the
  profile screenshots the team sent (WPF 126K there; the link preview said 127K).
- Title slide: "India's Top 50 creators" (was "50 top"); "Shah Rukh Khan" spelt the client's way everywhere.
- Toofani moment, unlocked (team: "photo nikaal ke video daalna hai"): the hammer photo is out; the team's VT
  (`521c220b….mp4`, 25 s portrait, a creator on a high striker) plays in its place, muted like every video here.
- Reble, KR$NA, Dabzee: "What happens" now reads "The host invites the artist for a quick act to set the vibe."
- New slide after the title, "What is Thunderverse?" (team): their "The Ultimate Launch" art (bottle caps: 50 creators
  + 50 years of Thums Up + the film launch = The Thunderverse). Split into layers (art with the caps and the sum
  painted out, each cap, the sum) so each cap lands on a click; then "= The Thunderverse" wipes in with "Where
  creators don't just watch the launch, they live it." 37 slides now.
- Packaging: the team's two new pictures. The bottle-on-the-board one is cropped to the bottle over the glowing top,
  which leaves out the pedestal's old "Thums Up Thunderland" logo and the image generator's sparkle mark.
- Host: a second options slide (team): Sahil Shah (278K) and Gursimran Khamba (208K), with their styles and photos as
  sent. 38 slides now.
- Social seeding (team's new copy): "T–1 night: the tease" (IRL stories, SRK sneak peeks, packaging reveal, X trend
  seed, conversation peg, embargo) and "Drop day: the storm" (Thums Up news first, as the client asked; masthead,
  conversation pegs, X trend, UGC leg, the 50 hand casts). The week after: long-form Chair Conversations dropped
  (client: no long-form); the aftermovie stays, as the team's text didn't cover that column.
- Immersive ad launch (team: "thoda 3D effect"): the picture leans in 3D like a wrap-around wall, swings in on
  arrival, follows the pointer, and straightens when pointed at so the hover zoom still opens it flat.
- Sound (team): thunder only when the glass breaks on the opener; the lightning on other slides is silent now.
- Thunderverse VR (team): frames 4 and 5 swapped, 6–9 removed (and their pictures), 10 straight after: six frames now.
- Immersive 3D, fix (team: "nahi dikh raha kuch difference"): the lean was wiped on phones and with Windows animation
  effects off (the entrance tween on the figure puts back its saved transform when it starts). The pose now sits on
  the inner .frame, so it shows everywhere (gentler on phones). Zoom removed on this picture (team: "zoom nikaal").
- Immersive picture comes alive (team: "lights, some smoke… kuch kar"): its truss lights twinkle, four beams sweep,
  the fountains spark, the haze drifts and the LED wall flashes (CSS layer; beams, haze and flash off with reduced motion).
- Toofani unlocked (team: copy the deck text): first line added, "We play an AV on how the creators were selected in
  each weight category…" (read from the screenshot; not in the deck file on disk).
- Timeline (team): rehearsals in Kochi "One day prior" → "Three days prior".
- VR frame 3 (team): new picture, hands reaching toward the decades (1977 to now); Gemini sparkle painted out.
- VR (team: "remove the 2nd and use the 3rd… both are same img"): corridor picture (vr-02) removed; steps 2 and 3 both show the hands picture. Six lines kept.
- Toofani unlocked (team: "video nikaal de, let's add an image here"): the VT is replaced by the team's five-step picture (10 groups, the challenge, score reveal, 10 winners, all 10 with SRK). Zoom kept so the captions can be read.
- Login ON again (user, 22 Dec: "make it email otp just like we did in others"): middleware.js restored from before 3e8268c, logout button back. Viewers write to the shared DB as site "srk" and show on thums-up-thunder-land /admin under All.
