# Image prompts — Safwan P & Shada Yaseen invitation

Palette to keep in every image: blush pink #f3e4ea · olive green #4a5235 · sage #8b9a78 · ivory white.
Add this line to EVERY prompt: "No text, no letters, no people, no watermark, no border."
Save each result in `assets/images/` with the exact file name. JPG, under ~400 KB each (compress with squoosh.app or tinypng.com).
Reload the page — no code change needed.

---------------------------------------------------------------------
1) hero-bg.jpg — 1080 x 1920 (9:16 portrait)  [main invitation screen]
---------------------------------------------------------------------
Vertical 9:16 wedding invitation background, soft blush-pink backdrop (#f3e4ea). An ornate antique crystal chandelier
hangs at the top centre, drawn in delicate muted silver-grey fine-line style. Sheer ivory silk drapes fall in graceful
folds from the top corners down both left and right sides, framing the scene. Lush garlands of eucalyptus, olive leaves,
ivy and small white flowers (white roses, ranunculus, baby's breath) cascade across the top and along the curtain edges.
Small clusters of leaves and white blossoms on the left and right edges at mid-height, and a lush green leafy garland with
tiny white flowers along the bottom edge. The centre of the canvas, about 50 percent, stays empty soft blush pink so text
can be placed there. Dreamy watercolor mixed with soft photographic realism, soft diffused light, premium wedding
stationery, elegant and airy. No text, no letters, no people, no watermark, no border.

---------------------------------------------------------------------
2) envelope.jpg — 1080 x 1920 (9:16 portrait)  [opening screen, optional]
---------------------------------------------------------------------
Vertical 9:16, top-down view of a closed luxury blush-pink envelope on a soft blush-pink matte paper background.
The envelope is centred, fills about 80 percent of the width, with a pointed flap and subtle fold lines. In the exact
centre of the whole image sits a round sage-green wax seal with a small embossed heart, no letters. Soft natural shadow,
matte paper texture, minimal and elegant. The lower 25 percent of the image is empty. No text, no letters, no people,
no hands, no watermark.

(If you skip this image, a CSS envelope with a sage seal "S & S" is shown automatically.)

---------------------------------------------------------------------
3) drapes-soft.jpg — 1080 x 1920 (9:16 portrait)  [programme section background]
---------------------------------------------------------------------
Vertical 9:16, very soft high-key low-contrast pastel background. Pale blush-pink wall with sheer ivory silk curtains
hanging in soft folds along the far left and far right edges only (each about 15 percent of the width), with faint wispy
green leaves at the very top corners. The centre 70 percent is a calm, smooth, almost empty pale blush area so text stays
readable. Dreamy, airy, delicate. No text, no letters, no people, no watermark, no border.

---------------------------------------------------------------------
4) green-florals.jpg — 1080 x 720 (3:2 landscape)  [top of the green sections]
---------------------------------------------------------------------
Horizontal 3:2 banner on a solid deep olive-green background (#4a5235). A lush arrangement of white and ivory blossoms
(white roses, peonies, ranunculus, lisianthus, baby's breath) with eucalyptus, olive branches and trailing ivy hanging
down from the top edge across the whole width. Painterly watercolor with soft realism. The bottom third of the image is
plain flat olive green (#4a5235) so it blends into the page. No text, no letters, no people, no watermark, no border.

---------------------------------------------------------------------
Tips
---------------------------------------------------------------------
- If the AI draws text/letters, regenerate or add "absolutely no text or typography" again.
- If the centre is crowded in (1) or (3), add: "keep the centre 50 percent completely empty".
- Use the same AI tool + the same palette words for all four so they match.
- Optional music: put a licensed/royalty-free MP3 at assets/audio/music.mp3 (the music button appears automatically).

=====================================================================
UPGRADE A — Better envelope image (replace assets/images/envelope.jpg)
=====================================================================
Vertical 9:16 luxury wedding invitation flat-lay, shot from directly above. A closed handmade blush-pink cotton-paper
envelope (#e8c9c6), rotated about 4 degrees, centred, filling about 78 percent of the width, with a crisp pointed flap,
visible deckled paper fibres and a gentle embossed texture. At the exact centre of the whole image sits a hand-pressed
sage-green wax seal (#9aa88a) with a small embossed heart inside a thin double ring, satin highlights. A small sprig of
eucalyptus and olive leaves with two tiny white ranunculus and a few baby's breath stems rests against the lower-left
corner of the envelope, and a thin ivory silk ribbon trails from beneath it. Background: soft blush-pink linen paper.
Warm morning window light from the top-left, soft long gentle shadows and faint dappled leaf shadows across the surface.
Ultra-realistic editorial still-life photography, 85mm macro, shallow depth of field, premium stationery, muted palette
of blush, sage green and ivory. Keep the top 20 percent and the bottom 25 percent of the image empty.
No text, no letters, no people, no hands, no watermark.

=====================================================================
UPGRADE B — Envelope opening VIDEO  (assets/video/envelope-open.mp4)
=====================================================================
Tool: Gemini Veo / Flow / Runway / Kling — "image to video". Upload envelope.jpg as the FIRST frame.
(If the tool supports a last frame, upload hero-bg.jpg as the LAST frame.)  Format 9:16, 6-8 seconds, no audio.

Prompt:
Animate the provided image, vertical 9:16, 8 seconds, cinematic, slow and smooth. Start exactly as the image: a closed
blush-pink envelope with a sage-green wax seal at the centre. 0-2s: the camera slowly pushes in toward the seal while soft
light shimmers across the paper. 2-4s: the wax seal gently cracks open and the pointed flap lifts smoothly, hinged at
the top, revealing an ivory card glowing with soft warm light inside. 4-6s: the ivory card slides up out of the envelope
while a few delicate white rose petals and tiny sparkles drift through the air. 6-8s: the card expands to fill the whole
frame and dissolves into bright, soft blush-ivory light so the last frame is almost plain blush-ivory.
No text, no letters, no people, no hands, no camera shake, no sound.

After generating, compress it (keeps the page fast):
  ffmpeg -i input.mp4 -vf "scale=720:-2" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart envelope-open.mp4
Target: under 3 MB. Put it at assets/video/envelope-open.mp4 — no code change needed. If the file is missing,
the page uses the simple fade-open automatically.

=====================================================================
C) TRANSPARENT PNG DECORATIONS  (these blend the page seams — all optional)
=====================================================================
HOW TO MAKE A TRANSPARENT PNG
  Option 1: if your AI tool can output a transparent background (e.g. ChatGPT image: "transparent background"), use that.
  Option 2 (Gemini etc.): generate on a flat magenta background, then run the included tool:
      python3 tools/remove_bg.py garland.jpg assets/images/leaf-garland.png --bg ff00ff --hi 150 --trim --width 1400
      (needs:  pip install pillow numpy).  Any remove-background website also works.
  Rules for the artwork: NO pink/magenta/red tones inside the flowers (use white/ivory flowers + green leaves),
  nothing cropped by the image edges (except where stated), flat background with no shadow/gradient.
  Save the result with the exact file name in assets/images/ — the page picks it up automatically.
  If the AI leaves a stray floating bit, add  --min-island 8  to the command to delete it.
  (leaf-garland.png and corner-spray.png are already installed from your generated images.)

---------------------------------------------------------------------
C1) leaf-garland.png — 2400 x 800 (landscape)   [overlaps the seam under the hero]
---------------------------------------------------------------------
Horizontal wedding leaf garland swag on a perfectly flat solid pure magenta (#FF00FF) background. A lush, full garland of
eucalyptus, olive branches and ivy with small white flowers (white ranunculus, baby's breath) running across the full
width, thickest in the centre and gently tapering at both ends, with a few thin ivy vines trailing downward. Complete
natural silhouette on every side, nothing cropped by the image edges. Painterly watercolor with soft realism, sage and
olive greens with ivory-white flowers. No pink or magenta tones in the artwork, no shadows or gradients on the
background, no text, no people, no frame.

---------------------------------------------------------------------
C2) corner-spray.png — 1200 x 1200 (square)   [top-left and top-right corners of the RSVP section; mirrored automatically]
---------------------------------------------------------------------
A floral corner spray for the TOP-LEFT corner of a page, on a perfectly flat solid pure magenta (#FF00FF) background.
The stems enter from the top-left corner of the image and flow diagonally toward the centre: white ranunculus and
peonies, eucalyptus, olive leaves, ivy and baby's breath, with a few trailing vines. The free end is natural and open
(not cropped), the rest of the image stays flat magenta. Painterly watercolor with soft realism, sage green leaves, ivory
white flowers. No pink or magenta tones in the artwork, no shadows or gradients on the background, no text, no people.

(Already installed from your generated images: leaf-garland, corner-spray, floral-swag, divider, wreath, petals.)

(Chandelier sparkles are drawn by the page itself — no image needed.)
