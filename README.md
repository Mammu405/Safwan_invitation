# Safwan P & Shada Yaseen — Wedding Invitation

Static site (no server needed) .

```
index.html
css/style.css        colours + layout (palette at the top, :root)
js/main.js           EDIT CONFIG at the top: map links, countdown date, optional RSVP endpoint
assets/images/       hero-bg.jpg, drapes-soft.jpg, couple-polaroid.jpg,
                     transparent PNGs: floral-swag.png, leaf-garland.png, corner-spray.png, divider.png, wreath.png,
                     petals.png (sprite of 8 real petals, 4 x 2),
                     envelope-poster.jpg (first frame of the video), envelope.jpg (spare still)
assets/audio/        music.mp4 (or .mp3 / .m4a / .ogg) — your background music
assets/video/        envelope-open.mp4 (tap-to-open animation, 7s, no audio)
```

## Before publishing
1. The supplied music file is included at assets/audio/music.mp4.
1. Images are already added. Optional upgrades in IMAGE_PROMPTS.md (better envelope, opening video).
2. Map links are set. RSVP submissions show a confirmation without opening WhatsApp.
3. Check the Nikah time in `nikahDate` (currently 4:00 PM IST on 19 Dec 2026 for the countdown).

## Hosting
Upload the whole folder to Netlify / Vercel / GitHub Pages / Cloudflare Pages / any cPanel host (index.html at the root).
After hosting, change `og:image` in index.html to the full URL (https://your-domain/assets/images/hero-bg.jpg) so WhatsApp link previews show the image.
Fonts load from Google Fonts, so guests need internet for the exact typography.

## Page order
Envelope (tap) -> Bismillah card -> Names (hero) -> Couple photo -> Countdown -> Programme -> Venues -> RSVP -> Dua + closing

## Notes
- If you replace the envelope video, also replace assets/images/envelope-poster.jpg with its first frame
  (ffmpeg -i envelope-open.mp4 -frames:v 1 envelope-poster.jpg) so there is no jump when it starts.
- Text of the Bismillah card and the closing Dua is in index.html (search "bism" and "dua").

## Blending & animation
- Section edges are clean straight lines. Natural-shaped transparent PNGs sit across them so there is no hard cut:
  `leaf-garland.png` (hero), `floral-swag.png` (pink -> green seams), `divider.png` (green -> pink seam),
  `corner-spray.png` (RSVP corners), `wreath.png` (around the names at the end).
- To make more transparent PNGs: IMAGE_PROMPTS.md section C + tools/remove_bg.py (add --min-island 8 to delete stray floating bits).
- Animations: staggered name reveal, falling petals (real petal images), chandelier sparkles, swaying flowers,
  countdown tick, self-drawing timeline, card/photo entrances, button shine. All switch off for visitors who enabled "reduce motion".

## UX features
- Floating "Confirm presence" button (hides near the RSVP), scroll-progress line, "Add to calendar" (.ics),
  RSVP name check + status message.
- Personalised links:  https://your-domain/?to=Ahmed%20and%20Family  ->  "Dear Ahmed and Family," and the RSVP name is pre-filled.

## Music
The supplied file is at `assets/audio/music.mp4` (`.mp3`, `.m4a`, or `.ogg` also work). It starts fading in when the guest taps the envelope,
and a round speaker button (bottom-right) mutes / unmutes it. Music pauses automatically when the guest leaves the tab.
Keep the file small (about 2-4 MB, 128 kbps) so it loads fast on mobile data.

## RSVP to Google Sheet
With a configured endpoint, the Submit button saves each reply as a new row in YOUR Google Sheet and shows a "Submitted successfully" popup.
Setup (3 minutes): open `tools/google-sheet-rsvp.gs` and follow the steps at the top, then paste the web-app URL into
`rsvpEndpoint` in `js/main.js`. Without an endpoint, Submit shows a confirmation only; responses are not stored remotely.
