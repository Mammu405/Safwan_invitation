#!/usr/bin/env python3
"""
Remove a flat background colour from an image and save a transparent PNG.

  python3 remove_bg.py in.jpg out.png --bg ff00ff --hi 140      # AI image generated on flat magenta  (recommended)
  python3 remove_bg.py in.jpg out.png                            # auto: background = colour of the 4 corners
  python3 remove_bg.py in.jpg out.png --bg ff00ff --width 1400   # also resize

  --lo  (default 8)    pixels closer than this to the background become fully transparent
  --hi  (default 60)   pixels farther than this become fully opaque.
                       Magenta background: use about 140.  Olive/dark-green background: use about 50-60.
                       If a coloured halo remains, raise --hi a little;  if the edges look eaten away, lower it.
  --trim               crop away empty transparent borders
  --min-island 3       delete stray floating pieces smaller than 3% of the biggest piece

Needs:  pip install pillow numpy
Tip: generate the picture on a perfectly flat single-colour background that is NOT used in the artwork
     (magenta #ff00ff for white/ivory flowers + green leaves — no pink flowers), then run this script.
"""
import argparse
import numpy as np
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument('inp'); ap.add_argument('out')
ap.add_argument('--bg', help='background colour hex (default: average of the 4 corners)')
ap.add_argument('--lo', type=float, default=8); ap.add_argument('--hi', type=float, default=60)
ap.add_argument('--width', type=int, default=0); ap.add_argument('--trim', action='store_true')
ap.add_argument('--min-island', type=float, default=0, help='delete separate floating pieces smaller than this %% of the biggest piece (needs scipy), e.g. 3')
a = ap.parse_args()

im = Image.open(a.inp).convert('RGB')
if a.width:
    im = im.resize((a.width, round(im.size[1]*a.width/im.size[0])), Image.LANCZOS)
c = np.asarray(im).astype(np.float32)
if a.bg:
    h = a.bg.lstrip('#'); B = np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], np.float32)
else:
    k = 12
    B = np.mean([x.reshape(-1, 3).mean(0) for x in (c[:k,:k], c[:k,-k:], c[-k:,:k], c[-k:,-k:])], axis=0)
print('background colour:', B.round())

d = np.abs(c - B).max(axis=2)                          # how far each pixel is from the background
alpha = np.clip((d - a.lo) / max(a.hi - a.lo, 1), 0, 1)  # proportional alpha: soft edges stay soft
if a.min_island > 0:
    from scipy import ndimage
    lab, n = ndimage.label(ndimage.binary_dilation(alpha > 0.15, iterations=6))   # dilate so thin stems stay connected
    if n > 1:
        sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
        keep = [i + 1 for i, v in enumerate(sizes) if v >= sizes.max() * a.min_island / 100]
        removed = n - len(keep)
        alpha = alpha * np.isin(lab, keep)
        print('removed', removed, 'floating piece(s)')
al = alpha[..., None]
fg = np.where(al > 0.02, (c - (1 - al) * B) / np.maximum(al, 0.02), c)   # take the background tint out of edge pixels
fg = np.clip(fg, 0, 255)
out = Image.fromarray(np.dstack([fg, alpha * 255]).astype(np.uint8), 'RGBA')
if a.trim:
    box = out.getchannel('A').point(lambda v: 255 if v > 12 else 0).getbbox()
    if box: out = out.crop(box)
out.save(a.out, optimize=True)
print('saved', a.out, out.size)
