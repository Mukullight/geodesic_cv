"""Book Explorer's screenshot shows covers the app loads from Google Books. This paints original art over them.

    python3 application/bookshelf/app_shot.py ORIGINAL.jpg OUT.jpg     (needs Pillow and google-chrome)
"""
import random
import subprocess
import sys
import tempfile
from pathlib import Path

import covers
from PIL import Image, ImageChops, ImageDraw

INK = [('#2B2350', '#B79CFF', '#5AB0F5'), ('#F1EDFF', '#6B4EE6', '#1F6FC4'), ('#14304F', '#7CC4FF', '#C9B6FF'), ('#B79CFF', '#2B2350', '#FFFFFF'), ('#1B1733', '#8F7BE8', '#7CE0D3')]
LEFT, RIGHT = [(177, 283), (298, 404), (420, 527)], [(1069, 1175), (1195, 1299), (1319, 1423)]
SPOTS = [(x, 320, r, 505) for x, r in LEFT] + [(x, 593, r, 778) for x, r in LEFT] + [(x, 339, r, 525) for x, r in RIGHT] + [(x, 590, r, 776) for x, r in RIGHT]
LOW = [(x, 860, r, 931) for x, r in LEFT] + [(x, 841, r, 931) for x, r in RIGHT]   # third row, behind the tab bar
BARS, HERO = [(181, 841, 526, 893), (1071, 841, 1420, 893)], (606, 70, 993, 625)
ART = ['strings', 'contour', 'maze', 'graph', 'arches', 'waves', 'rosette', 'lattice', 'surface', 'field', 'primes', 'orbit']


def panel(name, k, w, h):
    ground, a, b = INK[k % len(INK)]
    art = ''.join(getattr(covers, name)(random.Random(k + 5), a, b, ground))
    return f'<svg style="position:absolute;left:{k * 400}px;top:0" width="{w}" height="{h}" viewBox="0 0 300 {300 * h / w:.0f}"><rect width="300" height="900" fill="{ground}"/><svg y="{(300 * h / w - 236) / 2:.0f}" width="300" height="236">{art}</svg></svg>'


def main(src, dst):
    im = Image.open(src).convert('RGB')
    sizes = [(387, 555)] + [(110, 190)] * 11 + [(110, 190)]
    names = [ART[0]] + ART[1:] + [ART[0]]
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        page = Path(tmp) / 'art.html'
        page.write_text('<body style="margin:0">' + ''.join(panel(n, k if k < 12 else 12, *s) for k, (n, s) in enumerate(zip(names, sizes))))
        subprocess.run(['google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars', f'--user-data-dir={tmp}/c', '--window-size=5300,560', f'--screenshot={tmp}/a.png', page.as_uri()], check=True, stderr=subprocess.DEVNULL, timeout=40)
        sheet = Image.open(f'{tmp}/a.png').convert('RGB')
    cut = lambda k: sheet.crop((k * 400, 0, k * 400 + sizes[k][0], sizes[k][1]))
    hero = cut(0)

    def round_mask(size, r):
        m = Image.new('L', (size[0] * 4, size[1] * 4), 0)
        ImageDraw.Draw(m).rounded_rectangle((0, 0, size[0] * 4 - 1, size[1] * 4 - 1), r * 4, fill=255)
        return m.resize(size, Image.LANCZOS)
    for k, (x, y, r, b) in enumerate(SPOTS):
        size = (r - x, b - y)
        art = (hero if k == 0 else cut(k)).resize(size, Image.LANCZOS)
        im.paste(art, (x, y), round_mask(size, 7))
    bars = Image.new('L', im.size, 255)
    for bar in BARS:
        ImageDraw.Draw(bars).rounded_rectangle(bar, 26, fill=0)
    for k, (x, y, r, b) in enumerate(LOW):
        im.paste(Image.new('RGB', (r - x, b - y), INK[(k * 2 + 1) % 5][0]), (x, y), bars.crop((x, y, r, b)))
    # the large cover on the middle phone: keep the phone's rounded corners, the status bar and the play button
    x, y, r, b = HERO
    size, twin = (r - x, b - y), im.crop((159, y, 159 + r - x, y + 40)).convert('L')   # the left phone has the same status bar on a plain ground
    corner = Image.new('L', size, 255)
    corner.paste(twin.point(lambda v: 255 if v > 26 else 0), (0, 0))
    art = hero.resize(size, Image.LANCZOS)
    glyphs = twin.point(lambda v: max(0, min(255, int((v - 62) * 1.5))))
    art.paste(Image.new('RGB', twin.size, 'white'), (0, 0), glyphs)
    im.paste(art, (x, y), corner)
    play = Image.new('RGBA', (208, 208), (0, 0, 0, 0))
    d = ImageDraw.Draw(play)
    d.ellipse((4, 4, 203, 203), fill='white')
    d.polygon([(76, 58), (76, 150), (156, 104)], fill='#B39BFA')
    play = play.resize((52, 52), Image.LANCZOS)
    im.paste(play, (924, 556), play)
    im.save(dst, quality=88)


if __name__ == '__main__':
    main(*sys.argv[1:3])
