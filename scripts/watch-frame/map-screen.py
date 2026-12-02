"""The watch map screen for the website images (docs/content.md, "Watch images").

The map is ours: a part of the map page of a printed itinerary
(sources/map-babi-lom.png). On it go the controls the watch app draws, as in
the Connect IQ simulator: the zoom band with + and - at the left, the dot of
the position in the middle and the scale at the bottom.

    python scripts/watch-frame/map-screen.py   ->  scripts/watch-frame/screens/map.png
"""
import os

from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
SIZE = 454           # the round screen of the Venu 4 45 mm
S = 4                # drawn 4x larger, then made smaller: smooth edges
BLUE = (74, 145, 230)
DOT = (74, 90, 102)
FONT = 'C:/Windows/Fonts/segoeui.ttf'


def main():
    base = Image.open(os.path.join(HERE, 'sources', 'map-babi-lom.png')).convert('RGB').resize((SIZE, SIZE))
    big = base.resize((SIZE * S, SIZE * S), Image.LANCZOS).convert('RGBA')
    over = Image.new('RGBA', big.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(over)
    c = SIZE * S / 2

    # Zoom band: a part of a ring at the left edge, from 150 to 210 degrees.
    outer, inner = c + 10 * S, 170 * S
    d.pieslice((c - outer, c - outer, c + outer, c + outer), 150, 210, fill=BLUE)
    d.pieslice((c - inner, c - inner, c + inner, c + inner), 150, 210, fill=(0, 0, 0, 0))
    mask = Image.new('L', big.size, 0)
    ImageDraw.Draw(mask).pieslice((c - outer, c - outer, c + outer, c + outer), 150, 210, fill=255)
    ImageDraw.Draw(mask).pieslice((c - inner, c - inner, c + inner, c + inner), 150, 210, fill=0)
    band = Image.new('RGBA', big.size, BLUE + (255,))
    over = Image.composite(band, over, mask)
    d = ImageDraw.Draw(over)
    w = 5 * S
    for y in (177, 278):
        d.line(((22 * S, y * S), (46 * S, y * S)), fill='white', width=w)
    d.line(((34 * S, 165 * S), (34 * S, 189 * S)), fill='white', width=w)

    # The position: a dark dot with a white ring.
    for r, col in ((12, 'white'), (9, DOT)):
        d.ellipse((c - r * S, c - r * S, c + r * S, c + r * S), fill=col)

    # Scale: about 3.6 m per screen pixel here.
    font = ImageFont.truetype(FONT, 28 * S)
    text = '200 m'
    tw = d.textlength(text, font=font)
    halo = dict(stroke_width=3 * S, stroke_fill=(255, 255, 255, 200))
    d.text((c - tw / 2, 362 * S), text, font=font, fill=BLUE, **halo)
    bar = 56 * S
    d.line(((c - bar / 2, 404 * S), (c + bar / 2, 404 * S)), fill='white', width=8 * S)
    d.line(((c - bar / 2, 404 * S), (c + bar / 2, 404 * S)), fill=BLUE, width=4 * S)

    out = Image.alpha_composite(big, over).resize((SIZE, SIZE), Image.LANCZOS)
    round_mask = Image.new('L', (SIZE * S, SIZE * S), 0)
    ImageDraw.Draw(round_mask).ellipse((0, 0, SIZE * S - 1, SIZE * S - 1), fill=255)
    out.putalpha(round_mask.resize((SIZE, SIZE), Image.LANCZOS))
    out.save(os.path.join(HERE, 'screens', 'map.png'))


if __name__ == '__main__':
    main()
