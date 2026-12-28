"""Draws an original cover for every book in books.yml, so no publisher's artwork is needed.

    python3 application/bookshelf/covers.py SITE OUT_DIR [PAGE.md]

SITE picks the type and colours (see SITES). With PAGE.md, the list inside that page's
<div class="shelf"> is written again from books.yml too. Each cover is one SVG: a drawing of the
book's subject, with the title and author set as outlines. Titles and names are facts,
not artwork; the drawings are made here from maths and copy no publisher's design.
Needs fonttools and PyYAML. Fonts come from Google Fonts (SIL Open Font License).
"""
import math
import random
import sys
import tempfile
import urllib.request
from html import escape
from math import cos, exp, pi, sin
from pathlib import Path

import yaml
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

HERE = Path(__file__).resolve().parent
CACHE = Path(tempfile.gettempdir()) / 'bookshelf-fonts'
W, H, ART = 300, 430, 236
GF = 'https://raw.githubusercontent.com/google/fonts/main/ofl/'
FONTS = {
    'cormorant': 'cormorant/Cormorant%5Bwght%5D.ttf', 'karla': 'karla/Karla%5Bwght%5D.ttf',
    'rakkas': 'rakkas/Rakkas-Regular.ttf', 'archivo': 'archivo/Archivo%5Bwdth,wght%5D.ttf',
    'instrument': 'instrumentsans/InstrumentSans%5Bwdth,wght%5D.ttf',
    'newsreader': 'newsreader/Newsreader%5Bopsz,wght%5D.ttf', 'geist': 'geist/Geist%5Bwght%5D.ttf',
    'host': 'hostgrotesk/HostGrotesk%5Bwght%5D.ttf', 'inter': 'intertight/InterTight%5Bwght%5D.ttf',
}
# title font and weight, author font and weight, size of the title, then (ground, text, line, second line) schemes
SITES = {
    'geodesic': ('cormorant', 600, 'karla', 500, 35, [
        ('#154D39', '#FFFFFF', '#9FE3C3', '#E8C5A2'), ('#EBE3D9', '#1A1A1A', '#154D39', '#B4572F'),
        ('#0E3A2A', '#F6EBDD', '#E8C5A2', '#6FBF9C'), ('#E8C5A2', '#2A1C14', '#154D39', '#8C3F22'), ('#6E4C4B', '#FFF6EC', '#E8C5A2', '#BFD3C9')]),
    'painted': ('rakkas', 400, 'archivo', 500, 33, [
        ('#1E272B', '#F3F6F4', '#A9B6B5', '#F0532F'), ('#F3F6F4', '#12171A', '#425054', '#E2401F'),
        ('#A92B10', '#F9EFE9', '#F6C4B4', '#12171A'), ('#A9B6B5', '#12171A', '#1E272B', '#A92B10'), ('#425054', '#F3F6F4', '#E3E8E5', '#FF8A6B')]),
    'cooperative': ('instrument', 600, 'instrument', 400, 27, [
        ('#0F2B28', '#FCFCFC', '#00DC96', '#A5FED6'), ('#00DC96', '#0F0F0F', '#0F2B28', '#FCFCFC'),
        ('#E4E8EB', '#0F0F0F', '#0F2B28', '#00A06C'), ('#A5FED6', '#0F2B28', '#0F2B28', '#008A5E'), ('#56637D', '#FCFCFC', '#A5FED6', '#E4E8EB')]),
    'exa': ('newsreader', 400, 'geist', 400, 31, [
        ('#1018EB', '#FFFFFF', '#C9CCFF', '#83FF89'), ('#F1F1F1', '#0F0F0F', '#1018EB', '#0F0F0F'),
        ('#05086B', '#FFFFFF', '#83FF89', '#C9CCFF'), ('#83FF89', '#05086B', '#05086B', '#1018EB'), ('#C9CCFF', '#05086B', '#1018EB', '#0F0F0F')]),
    'ae': ('host', 500, 'host', 400, 28, [
        ('#0E0E10', '#FFFFFF', '#D9D9DE', '#FF6B3D'), ('#F1EFEA', '#0E0E10', '#0E0E10', '#E04E1B'),
        ('#E04E1B', '#FFFFFF', '#FFE0D3', '#0E0E10'), ('#D5DAE1', '#0E0E10', '#2A3A55', '#E04E1B'), ('#2A3A55', '#FFFFFF', '#D5DAE1', '#FF9A78')]),
    'apollo': ('inter', 500, 'inter', 400, 28, [
        ('#1A1919', '#FFFFFF', '#C5C5C5', '#E8A25C'), ('#FFFFFF', '#171717', '#171717', '#B4651D'),
        ('#D8D6D2', '#171717', '#2E2D2D', '#B4651D'), ('#4F4F4F', '#FFFFFF', '#EDEDEC', '#F2BC85'), ('#E8C39A', '#171717', '#2E2D2D', '#8A3F0C')]),
}

SITES['neon'] = ('inter', 600, 'inter', 400, 28, [
    ('#0A0A0A', '#E9FFE4', '#39FF14', '#FFFFFF'), ('#E9FFE4', '#0A0A0A', '#0F4A05', '#26A00D'), ('#0F4A05', '#FFFFFF', '#9BFF87', '#FFFFFF'),
    ('#39FF14', '#0A0A0A', '#0F4A05', '#0A0A0A'), ('#232323', '#FFFFFF', '#BDBDBD', '#39FF14')])
NOTE = ('The covers are original designs made for this site, not the publishers’ artwork. Each link goes to a free copy '
        'from the author or publisher where there is one, and otherwise to a library catalogue or the publisher.')


# ------------------------------------------------------------------ type
class Face:
    """Sets text as outlines, with the font's own kerning."""

    def __init__(self, name, weight):
        CACHE.mkdir(exist_ok=True)
        f = CACHE / f'{name}.ttf'
        if not f.exists():
            f.write_bytes(urllib.request.urlopen(GF + FONTS[name], timeout=60).read())
        font = TTFont(f)
        if 'fvar' in font:
            axes = {a.axisTag: a.defaultValue for a in font['fvar'].axes}
            font = instancer.instantiateVariableFont(font, {**axes, 'wght': weight})
        self.glyphs, self.cmap, self.hmtx = font.getGlyphSet(), font.getBestCmap(), font['hmtx']
        self.em, self.pairs = font['head'].unitsPerEm, []
        gpos = font['GPOS'].table if 'GPOS' in font else None
        if gpos:
            wanted = {i for r in gpos.FeatureList.FeatureRecord if r.FeatureTag == 'kern' for i in r.Feature.LookupListIndex}
            for i in sorted(wanted):
                for t in gpos.LookupList.Lookup[i].SubTable:
                    t = getattr(t, 'ExtSubTable', t)
                    if t.LookupType == 2:
                        self.pairs.append((set(t.Coverage.glyphs), t))

    def kern(self, a, b):
        for cover, t in self.pairs:
            if a not in cover:
                continue
            if t.Format == 1:
                for r in t.PairSet[t.Coverage.glyphs.index(a)].PairValueRecord:
                    if r.SecondGlyph == b:
                        return getattr(r.Value1, 'XAdvance', 0) or 0
            else:
                v = t.Class1Record[t.ClassDef1.classDefs.get(a, 0)].Class2Record[t.ClassDef2.classDefs.get(b, 0)].Value1
                return getattr(v, 'XAdvance', 0) or 0
        return 0

    def run(self, text):
        x, out, last = 0, [], None
        for ch in text:
            g = self.cmap.get(ord(ch)) or self.cmap[ord('?')]
            x += self.kern(last, g) if last else 0
            out.append((g, x))
            x, last = x + self.hmtx[g][0], g
        return out, x

    def width(self, text, size):
        return self.run(text)[1] * size / self.em

    def draw(self, text, x, y, size, fill):
        k, d = size / self.em, ''
        for g, at in self.run(text)[0]:
            pen = SVGPathPen(self.glyphs, ntos=lambda v: str(round(v)))
            self.glyphs[g].draw(TransformPen(pen, (1, 0, 0, -1, at, 0)))
            d += pen.getCommands()
        return f'<path transform="translate({x:.1f} {y:.1f}) scale({k:.5f})" fill="{fill}" d="{d}"/>'

    def wrap(self, text, size, room):
        lines = ['']
        for word in text.split():
            trial = (lines[-1] + ' ' + word).strip()
            if self.width(trial, size) <= room or not lines[-1]:
                lines[-1] = trial
            else:
                lines.append(word)
        return lines


# ------------------------------------------------------------------ drawing
def P(pts, close=False):
    return 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + ('Z' if close else '')


def line(pts, c, w=1.2, o=1, fill='none', close=False):
    return f'<path d="{P(pts, close)}" fill="{fill}" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"' + (f' opacity="{o:.2f}"' if o < 1 else '') + '/>'


def lines(sets, c, w=1.2, o=1):
    return f'<path d="{"".join(P(s) for s in sets)}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"' + (f' opacity="{o:.2f}"' if o < 1 else '') + '/>'


def area(pts, c, o=1):
    return f'<path d="{P(pts, True)}" fill="{c}"' + (f' opacity="{o:.2f}"' if o < 1 else '') + '/>'


def dot(x, y, r, c, o=1, ring=None):
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{c}"' + (f' stroke="{ring}" stroke-width="1.3"' if ring else '') + (f' opacity="{o:.2f}"' if o < 1 else '') + '/>'


def box(x, y, w, h, c, o=1, r=0, ring=None, sw=1.3):
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}"' + (f' rx="{r}"' if r else '') + f' fill="{c}"' + (f' stroke="{ring}" stroke-width="{sw}"' if ring else '') + (f' opacity="{o:.2f}"' if o < 1 else '') + '/>'


def span(a, b, n):
    return [a + (b - a) * i / (n - 1) for i in range(n)]


# every drawing fills a 300 x 236 panel; r is a random source fixed by the book, a and b are the two line colours, g the ground
def strings(r, a, b, g):
    out = []
    for i in range(26):
        t = i / 25
        out.append(line([(x, 118 + (84 * sin(x / 48 + t * 2.6) * cos(t * pi)) + 22 * sin(x / 19 + t * 5) * t) for x in range(0, 301, 6)], b if i % 5 == 0 else a, 1.1, .35 + .65 * t))
    return out


def heat(r, a, b, g):
    cx, cy, out, s = r.uniform(110, 190), r.uniform(90, 140), [], 20
    for j in range(12):
        for i in range(15):
            x, y = i * s + s / 2, j * s + 8
            v = exp(-((x - cx) ** 2 + (y - cy) ** 2) / 4200) + .55 * exp(-((x - cx + 90) ** 2 + (y - cy - 60) ** 2) / 1500)
            k = 2 + 15 * min(1, v + r.random() * .12)
            out.append(box(x - k / 2, y - k / 2, k, k, b if v > .62 else a, .35 + .65 * min(1, v + .1)))
    return out


def maze(r, a, b, g):
    n, m, s, seen, walls, todo = 12, 9, 25, {(0, 0)}, set(), [(0, 0)]
    came = {}
    while todo:
        x, y = todo[-1]
        near = [(x + dx, y + dy) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)) if 0 <= x + dx < n and 0 <= y + dy < m and (x + dx, y + dy) not in seen]
        if not near:
            todo.pop()
            continue
        c = r.choice(near)
        seen.add(c), walls.add(frozenset(((x, y), c)))
        came[c] = (x, y)
        todo.append(c)
    segs = []
    for x in range(n):
        for y in range(m):
            if x < n - 1 and frozenset(((x, y), (x + 1, y))) not in walls:
                segs.append([((x + 1) * s, y * s + 6), ((x + 1) * s, (y + 1) * s + 6)])
            if y < m - 1 and frozenset(((x, y), (x, y + 1))) not in walls:
                segs.append([(x * s, (y + 1) * s + 6), ((x + 1) * s, (y + 1) * s + 6)])
    path, c = [], (n - 1, m - 1)
    while c in came or c == (0, 0):
        path.append((c[0] * s + s / 2, c[1] * s + s / 2 + 6))
        if c == (0, 0):
            break
        c = came[c]
    return [lines(segs, a, 1.5, .75), line(path, b, 4), dot(*path[0], 7, b), dot(*path[-1], 7, g, 1, b)]


def net(r, a, b, g):
    sizes = [r.randint(4, 7) for _ in range(r.choice([4, 5]))]
    cols = [[(x, 118 + (i - (n - 1) / 2) * 30) for i in range(n)] for x, n in zip(span(38, 262, len(sizes)), sizes)]
    out, hot = [], [r.randrange(n) for n in sizes]
    for k in range(len(cols) - 1):
        out.append(lines([[p, q] for p in cols[k] for q in cols[k + 1]], a, .8, .42))
    out.append(line([c[h] for c, h in zip(cols, hot)], b, 3))
    for c, h in zip(cols, hot):
        out += [dot(*p, 7.5, b if i == h else g, 1, b if i == h else a) for i, p in enumerate(c)]
    return out


def runs(r, a, b, g):
    out = [line([(28, 20), (28, 208), (280, 208)], a, 1.2, .6)]
    for i in range(16):
        k, f, w = r.uniform(.012, .045), r.uniform(20, 120), r.uniform(1, 5)
        out.append(line([(x, 208 - f * .9 - (178 - f) * exp(-k * (x - 28)) + w * sin(x * .3 + i) * exp(-.012 * (x - 28))) for x in range(28, 281, 5)][::1], a, 1, .55))
    out.append(line([(x, 200 - 172 * exp(-.04 * (x - 28))) for x in range(28, 281, 5)], b, 3))
    return out


def boundary(r, a, b, g):
    f = lambda x: 118 + 46 * sin(x / 44) - (x - 150) * .22
    out = [area([(0, 236)] + [(x, f(x)) for x in range(0, 301, 6)] + [(300, 236)], a, .14)]
    for _ in range(120):
        x, y = r.uniform(12, 288), r.uniform(10, 226)
        d = y - f(x)
        if abs(d) > 13:
            out.append(dot(x, y, 4, a) if d > 0 else box(x - 3.6, y - 3.6, 7.2, 7.2, 'none', 1, 0, b, 1.6))
    return out + [line([(x, f(x)) for x in range(0, 301, 6)], b, 2.6), lines([[(x, f(x) + s) for x in range(0, 301, 6)] for s in (-11, 11)], b, .9, .6)]


def clusters(r, a, b, g):
    out = []
    for i, (cx, cy, s) in enumerate([(82, 74, 24), (212, 66, 19), (150, 168, 27), (252, 172, 14), (48, 182, 13)]):
        c = b if i % 2 else a
        out += [f'<ellipse cx="{cx}" cy="{cy}" rx="{s * k:.0f}" ry="{s * k * .82:.0f}" fill="none" stroke="{c}" stroke-width="1" opacity="{o}"/>' for k, o in ((1.1, .8), (1.75, .5), (2.4, .28))]
        out += [dot(r.gauss(cx, s * .8), r.gauss(cy, s * .66), 2.8, c) for _ in range(s + 8)]
    return out


def contour(r, a, b, g):
    out = []
    for i in range(1, 17):
        k = i * 11
        out.append(line([(186 + k * 1.15 * cos(t) * (1 + .16 * sin(2 * t + .6)) - k * .18, 104 + k * .8 * sin(t) * (1 + .12 * cos(3 * t))) for t in span(0, 2 * pi, 60)], a, 1.1, 1 - i * .045))
    pts, x, y = [], 24, 214
    for i in range(12):
        pts.append((x, y))
        x, y = x + (186 - x) * .3 + (14 if i % 2 else -10) * .82 ** i, y + (104 - y) * .3 + (9 if i % 2 else -12) * .82 ** i
    return out + [line(pts, b, 2.4)] + [dot(*p, 3.6, b) for p in pts] + [dot(186, 104, 6, g, 1, b)]


def words(r, a, b, g):
    out, y = [], 18
    while y < 226:
        x = 22
        while x < 270:
            w = r.choice([14, 22, 30, 38, 52])
            if x + w > 280:
                break
            hot = r.random() < .16
            out.append(box(x, y, w, 9, b if hot else a, 1 if hot else .55, 4.5))
            if hot:
                out.append(line([(x + w / 2, y + 10), (x + w / 2, y + 17)], b, 1.4))
            x += w + 8
        y += 22
    return out


def fuzzy(r, a, b, g):
    n = r.choice([3, 4])
    out, w = [line([(20, 206), (280, 206)], a, 1.3)], 260 / (n - 1)
    for i in range(n):
        c = 20 + i * w
        pts = [(max(20, c - w), 206 if c - w >= 20 else 206), (c, 40), (min(280, c + w), 206)]
        out += [area(pts, b if i % 2 else a, .22), line(pts, b if i % 2 else a, 2)]
    x = r.uniform(110, 190)
    out.append(f'<path d="M{x:.0f} 206V28" stroke="{a}" stroke-width="1.3" stroke-dasharray="3 5"/>')
    for i in range(n):
        v = max(0, 1 - abs(x - 20 - i * w) / w)
        if v:
            out.append(dot(x, 206 - 166 * v, 5.5, g, 1, b))
    return out


def orbit(r, a, b, g):
    out = []
    for i in range(1, 10):
        k = i * .1
        pts, x, y = [], 1 + k * 1.9, 1.0
        for _ in range(900):
            x, y = x + .012 * x * (1 - y), y + .012 * y * (x - 1)
            pts.append((40 + x * 66, 214 - y * 64))
        out.append(line(pts[::9], b if i == 5 else a, 2.6 if i == 5 else 1.1, 1 if i == 5 else .75))
    return out + [dot(106, 150, 4, b)]


def complete(r, a, b, g):
    n = 13
    p = [(150 + 100 * cos(i / n * 2 * pi - pi / 2), 118 + 100 * sin(i / n * 2 * pi - pi / 2)) for i in range(n)]
    out = [lines([[p[i], p[j]] for i in range(n) for j in range(i)], a, .8, .6)]
    out.append(line([p[(i * 5) % n] for i in range(n + 1)], b, 2.2))
    return out + [dot(*q, 5, g, 1, b) for q in p]


def truth(r, a, b, g):
    out = []
    for i in range(8):
        for j in range(3):
            v = i >> (2 - j) & 1
            out.append(box(34 + j * 34, 14 + i * 27, 24, 19, a if v else 'none', .85, 0, a))
        p, q, s = i >> 2 & 1, i >> 1 & 1, i & 1
        for j, v in enumerate(((not p) or q, (p and q) or s, (p != q) != s)):
            out.append(dot(176 + j * 40, 23.5 + i * 27, 9.5, b if v else 'none', 1, b))
    return out + [line([(145, 8), (145, 228)], a, 1, .7)]


def lattice(r, a, b, g):
    ux, uy, vx, vy = r.choice([(44, -13, 17, -40), (38, 14, -19, -42), (47, -7, 26, -33)])
    at = lambda i, j: (128 + i * ux + j * vx, 142 + i * uy + j * vy)
    out = [lines([[at(i, -9), at(i, 9)] for i in range(-9, 10)] + [[at(-9, j), at(9, j)] for j in range(-9, 10)], a, 1, .6)]
    out.append(area([at(0, 0), at(1, 0), at(1, 1), at(0, 1)], b, .35))
    for p, q, c in ((at(0, 0), at(2, 0), b), (at(0, 0), at(0, 2), b), (at(0, 0), at(2, 2), a)):
        t = math.atan2(q[1] - p[1], q[0] - p[0])
        out += [line([p, q], c, 3), area([q, (q[0] - 13 * cos(t - .4), q[1] - 13 * sin(t - .4)), (q[0] - 13 * cos(t + .4), q[1] - 13 * sin(t + .4))], c)]
    return out + [dot(*at(0, 0), 5, g, 1, b)]


def rosette(r, a, b, g):
    out, n = [], 12
    for k, (rad, off, c, w) in enumerate(((88, 34, a, 1.2), (66, 44, b, 1.6), (46, 26, a, 1.2), (30, 28, b, 1.4))):
        for i in range(n):
            t = i / n * 2 * pi + k * pi / n
            cx, cy = 150 + (rad - off * .4) * cos(t) * .8, 118 + (rad - off * .4) * sin(t) * .8
            out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{off}" fill="none" stroke="{c}" stroke-width="{w}" opacity=".8"/>')
    return out


def primes(r, a, b, g):
    out, x, y, dx, dy, step, n = [], 0, 0, 1, 0, 1, 1
    prime = lambda v: v > 1 and all(v % d for d in range(2, int(v ** .5) + 1))
    while step < 26:
        for _ in range(2):
            for _ in range(step):
                px, py = 150 + x * 12, 118 + y * 12
                if -4 < px < 304 and 2 < py < 234:
                    out.append(dot(px, py, 4, b) if prime(n) else dot(px, py, 1.3, a, .7))
                x, y, n = x + dx, y + dy, n + 1
            dx, dy = -dy, dx
        step += 1
    return out


def hasse(r, a, b, g):
    lv = [bin(i).count('1') for i in range(16)]
    spot, seen = {}, [0] * 5
    for i in range(16):
        k = lv[i]
        spot[i] = (150 + (seen[k] - (math.comb(4, k) - 1) / 2) * 46, 212 - k * 47)
        seen[k] += 1
    out = [lines([[spot[i], spot[i | 1 << d]] for i in range(16) for d in range(4) if not i >> d & 1], a, 1.2, .75), line([spot[i] for i in (0, 2, 6, 7, 15)], b, 3)]
    return out + [dot(*p, 6.5, b if i in (0, 2, 6, 7, 15) else g, 1, b if i in (0, 2, 6, 7, 15) else a) for i, p in spot.items()]


def conformal(r, a, b, g):
    f = lambda z: (z * z)
    to = lambda z: (150 + z.real * 46, 118 - z.imag * 46)
    us, vs = [], []
    for k in span(-1.9, 1.9, 15):
        us.append([to(f(complex(k, t))) for t in span(0, 1.9, 34)])
    for k in span(0, 1.9, 9):
        vs.append([to(f(complex(t, k))) for t in span(-1.9, 1.9, 60)])
    return [lines(us, a, 1.2, .85), lines(vs, b, 1.4)]


def waves(r, a, b, g):
    out, ph = [], r.uniform(0, 3)
    for i in range(7):
        k = i + 1
        out.append(line([(x, 34 + i * 23 + 12 / k ** .35 * sin(x / 300 * 2 * pi * k + ph)) for x in range(0, 301, 4)], a, 1.2, .8))
    return out + [line([(x, 206 + sum(17 / k * sin(x / 300 * 2 * pi * k + ph) for k in range(1, 8, 2))) for x in range(0, 301, 3)], b, 3)]


def field(r, a, b, g):
    segs, f = [], lambda x, y: ((y - 118) / 60, -sin((x - 150) / 40) - (y - 118) / 210)
    for i in range(16):
        for j in range(12):
            x, y = 10 + i * 18.7, 16 + j * 18.7
            u, v = f(x, y)
            n = math.hypot(u, v) or 1
            segs.append([(x - 6 * u / n, y - 6 * v / n), (x + 6 * u / n, y + 6 * v / n)])
    out = [lines(segs, a, 1.3, .8)]
    for x, y in ((60, 118),):
        pts = []
        for _ in range(420):
            u, v = f(x, y)
            x, y = x + u, y + v
            pts.append((x, y))
        out.append(line(pts[::6], b, 2.3))
    return out


def strips(r, a, b, g):
    f = lambda x: 176 - 74 * sin((x - 20) / 82) - 32 * sin((x - 20) / 31)
    out = [box(x, f(x + 6), 12, 208 - f(x + 6), a, .28 + .5 * (i % 2)) for i, x in enumerate(range(24, 276, 12))]
    return out + [line([(12, 208), (288, 208)], a, 1.3), line([(x, f(x)) for x in range(20, 281, 4)], b, 3), dot(24, f(24), 5.5, g, 1, b), dot(276, f(276), 5.5, g, 1, b)]


def surface(r, a, b, g):
    k = r.choice([(1.7, 0), (1.1, 1.2)])
    f = lambda x, y: 58 * exp(-(x * x + y * y) * .22) * cos(k[0] * math.hypot(x, y) + k[1]) + 12 * sin(x)
    to = lambda x, y: (150 + (x - y) * 21, 124 + (x + y) * 11.5 - f(x, y))
    s = span(-3.4, 3.4, 23)
    out = []
    for i in range(22):
        for j in range(22):
            q = [to(s[i], s[j]), to(s[i + 1], s[j]), to(s[i + 1], s[j + 1]), to(s[i], s[j + 1])]
            out.append(P(q, True))
    # painted back to front, so nearer facets hide the ones behind
    return [f'<g fill="{g}" stroke="{a}" stroke-width=".9" stroke-linejoin="round">' + ''.join(f'<path d="{d}"/>' for d in out) + '</g>', line([to(x, 0) for x in span(-3.4, 3.4, 50)], b, 2.6)]


def newton(r, a, b, g):
    f = lambda x: 176 - ((x - 40) / 21) ** 2.05
    d = lambda x: (f(x + .5) - f(x - .5))
    out, x, base = [line([(14, 150), (288, 150)], a, 1.3), line([(x, f(x)) for x in range(40, 291, 5)], a, 2.2)], 274, 150
    for _ in range(5):
        nx = x - (f(x) - base) / d(x)
        out += [f'<path d="M{x:.1f} {base}V{f(x):.1f}" stroke="{b}" stroke-width="1.2" stroke-dasharray="3 4"/>', line([(x, f(x)), (nx, base)], b, 1.9), dot(x, f(x), 4.5, b), dot(x, base, 3, b)]
        x = nx
    return out


def polytope(r, a, b, g):
    pts = [(44, 196), (52, 92), (104, 44), (190, 54), (246, 118), (218, 196)]
    out = [area(pts, a, .24)]
    for i in range(6):
        (x1, y1), (x2, y2) = pts[i], pts[(i + 1) % 6]
        dx, dy = (x2 - x1) * .45, (y2 - y1) * .45
        out.append(line([(x1 - dx, y1 - dy), (x2 + dx, y2 + dy)], a, 1.3))
    out += [f'<path d="M{x - 80} {20 + s}L{x + 100} {150 + s}" stroke="{b}" stroke-width="1.1" stroke-dasharray="4 5" opacity=".8"/>' for x, s in ((190, -6), (150, 30), (110, 66))]
    return out + [line([pts[0], pts[5], pts[4]], b, 3)] + [dot(*p, 4.5, g, 1, a) for p in pts] + [dot(*pts[4], 8, b)]


def bell(r, a, b, g):
    out = [line([(12, 206), (288, 206)], a, 1.3)]
    for i, (m, s) in enumerate([(r.uniform(90, 120), 26), (150, 40), (r.uniform(180, 215), 21)]):
        h = 5200 / s if i == 1 else 4000 / s
        pts = [(x, 206 - min(180, h) * exp(-((x - m) / s) ** 2 / 2)) for x in range(12, 289, 4)]
        out += [area(pts, b if i == 1 else a, .2), line(pts, b if i == 1 else a, 2.6 if i == 1 else 1.4)]
    return out + [f'<path d="M150 206V{206 - 130}" stroke="{b}" stroke-width="1.2" stroke-dasharray="3 5"/>']


def hist(r, a, b, g):
    n = [r.gauss(150, 50) for _ in range(420)]
    k = [sum(24 + i * 18 <= v < 42 + i * 18 for v in n) for i in range(14)]
    out = [box(25 + i * 18, 206 - v * 2.4, 16, v * 2.4, a, .75) for i, v in enumerate(k)]
    return out + [line([(12, 206), (288, 206)], a, 1.3), line([(x, 206 - 145 * exp(-((x - 150) / 50) ** 2 / 2)) for x in range(14, 288, 5)], b, 3)]


def sigmoid(r, a, b, g):
    f = lambda x: 1 / (1 + exp(-(x - 150) / 24))
    out = [f'<path d="M14 {y}H286" stroke="{a}" stroke-width="1" stroke-dasharray="3 5" opacity=".7"/>' for y in (40, 118, 196)]
    for _ in range(64):
        x = r.uniform(18, 282)
        y = r.random() < f(x)
        out.append(dot(x, (40 if y else 196) + r.uniform(-7, 7), 4, b if y else a, .8))
    return out + [line([(x, 196 - 156 * f(x)) for x in range(14, 287, 4)], b, 3)]


def wavelet(r, a, b, g):
    out = []
    for j in range(5):
        n = 2 ** (j + 1)
        for i in range(n):
            w = 272 / n
            v = abs(sin((i + .6) * 2.3 + j * 1.7)) ** 1.6
            out.append(box(14 + i * w + 1, 14 + j * 26, w - 2, 22, b if v > .72 else a, .15 + .85 * v))
    return out + [line([(x, 188 + 34 * exp(-((x - 150) / 46) ** 2) * cos((x - 150) / 9)) for x in range(14, 287, 2)], b, 2.4)]


def walk(r, a, b, g):
    out = []
    for i in range(18):
        y, pts = 128, []
        for x in range(14, 287, 5):
            pts.append((x, y))
            y = max(12, min(226, y + r.gauss(-.3, 6.4)))
        out.append(line(pts, a, 1, .5))
        last = pts if i == 0 else min(last, pts, key=lambda p: -p[-1][1])
    q = lambda x, s: 128 + s * 1.65 * 6.4 * ((x - 14) / 5) ** .5
    return out + [lines([[(x, q(x, s)) for x in range(14, 287, 4)] for s in (-1, 1)], b, 1.4, .9), line(last, b, 2.6)]


def graph(r, a, b, g):
    p = []
    while len(p) < 26:
        q = (r.uniform(18, 282), r.uniform(16, 220))
        if all(math.dist(q, o) > 34 for o in p):
            p.append(q)
        elif r.random() < .004:
            break
    e = {tuple(sorted((i, j))) for i in range(len(p)) for j in sorted(range(len(p)), key=lambda k: math.dist(p[i], p[k]))[1:4]}
    near, todo, came = {0: 0}, [min(range(len(p)), key=lambda i: p[i][0])], {}
    s = todo[0]
    seen = {s}
    while todo:
        i = todo.pop(0)
        for x, y in sorted(e):
            j = y if x == i else x if y == i else None
            if j is not None and j not in seen:
                seen.add(j), todo.append(j)
                came[j] = i
    t = max(seen, key=lambda i: p[i][0])
    path = [t]
    while path[-1] != s:
        path.append(came[path[-1]])
    deg = [sum(i in q for q in e) for i in range(len(p))]
    return [lines([[p[i], p[j]] for i, j in e], a, 1.2, .7), line([p[i] for i in path], b, 3.4)] + [dot(*p[i], 3 + deg[i] * 1.1, b if i in path else g, 1, b if i in path else a) for i in range(len(p))]


def stack(r, a, b, g):
    out, n = [], r.choice([4, 5])
    h = 150 / n
    for i in range(n):
        y, c = 196 - i * (h + 6), b if i == n - 2 else a
        out.append(f'<path d="M66 {y - h:.0f}V{y:.0f}A84 20 0 0 0 234 {y:.0f}V{y - h:.0f}" fill="{g}" stroke="{c}" stroke-width="1.8"/><ellipse cx="150" cy="{y - h:.0f}" rx="84" ry="20" fill="{c if i == n - 2 else g}" stroke="{c}" stroke-width="1.8"/>')
        out += [dot(90 + k * 13, y - h / 2 + 14 - .0009 * (0 - k) ** 2 + k * .9, 2.2, c) for k in range(4)]
    return out


def schema(r, a, b, g):
    t = [(22, 22, 5), (178, 14, 4), (112, 112, 5), (212, 140, 4), (18, 162, 3)]
    out = [line([(x1, y1), ((x1 + x2) / 2, y1), ((x1 + x2) / 2, y2), (x2, y2)], b, 1.8) for x1, y1, x2, y2 in ((98, 46, 178, 38), (98, 78, 112, 138), (188, 154, 212, 164), (94, 188, 112, 170), (216, 78, 250, 140))]
    for x, y, n in t:
        out += [box(x, y, 76, 14 + n * 13, g, 1, 0, a), box(x, y, 76, 13, a)]
        out += [box(x + 8, y + 20 + i * 12, r.uniform(26, 58), 4, b if i == 0 else a, 1 if i == 0 else .55) for i in range(n)]
    return out


def flow(r, a, b, g):
    out, left, right = [], [30, 74, 118, 162, 206], [46, 104, 178]
    for i, y in enumerate(left):
        for j, z in enumerate(right):
            w = r.choice([0, 3, 7, 13])
            if w:
                out.append(f'<path d="M24 {y}C110 {y} 100 118 150 {118 + (j - 1) * 14}S190 {z} 276 {z}" fill="none" stroke="{b if (i + j) % 4 == 0 else a}" stroke-width="{w}" opacity=".5"/>')
    return out + [box(14, y - 12, 10, 24, a) for y in left] + [box(276, z - 18, 10, 36, b) for z in right]


def bars(r, a, b, g):
    out = [box(14, 14, 132, 96, 'none', 1, 4, a), box(156, 14, 130, 96, 'none', 1, 4, a), box(14, 120, 272, 102, 'none', 1, 4, a)]
    out += [box(26 + i * 14, 100 - v, 9, v, b if i == 5 else a, .85) for i, v in enumerate([28, 40, 34, 56, 48, 74, 62, 52])]
    out.append(f'<circle cx="221" cy="62" r="30" fill="none" stroke="{a}" stroke-width="11" opacity=".55"/><circle cx="221" cy="62" r="30" fill="none" stroke="{b}" stroke-width="11" stroke-dasharray="118 189" transform="rotate(-90 221 62)"/>')
    y, p = 180, []
    for x in range(26, 278, 9):
        y = max(136, min(210, y + r.gauss(-1, 9)))
        p.append((x, y))
    return out + [area([(26, 214)] + p + [(p[-1][0], 214)], a, .2), line(p, b, 2.6)]


def arches(r, a, b, g):
    out = []
    for row, (n, y, h) in enumerate(((3, 222, 74), (5, 142, 52), (9, 84, 34))):
        w = 272 / n
        for i in range(n):
            x, k = 14 + i * w, w / 2 - 5
            c = b if (row, i) in ((0, 1), (1, 3), (2, 2)) else a
            out.append(f'<path d="M{x + 5:.1f} {y}V{y - h + k:.1f}A{k:.1f} {k:.1f} 0 0 1 {x + w - 5:.1f} {y - h + k:.1f}V{y}" fill="{c}" fill-opacity="{.75 if c == b else .16}" stroke="{c}" stroke-width="1.5"/>')
        out.append(line([(10, y + 1), (290, y + 1)], a, 2))
    return out + [line([(24, 42), (150, 12), (276, 42), (24, 42)], a, 1.6)]


def crates(r, a, b, g):
    out, s = [], 27
    for i, j, k in sorted(((i, j, k) for i in range(4) for j in range(4) for k in range(3) if k < 1 + (i * 7 + j * 5 + 3) % 3), key=lambda q: (q[0] + q[1], q[2])):
        x, y = 150 + (i - j) * s, 96 + (i + j) * s * .55 - k * s * 1.05
        c = b if (i, j, k) in ((3, 2, 0), (1, 1, 2), (2, 0, 1)) else a
        top, h = [(x, y - s * .55), (x + s, y), (x, y + s * .55), (x - s, y)], s * 1.05
        out += [area(top, g), line(top, c, 1.4, 1, c if c == b else 'none', True), area([(x - s, y), (x, y + s * .55), (x, y + s * .55 + h), (x - s, y + h)], g), line([(x - s, y), (x, y + s * .55), (x, y + s * .55 + h), (x - s, y + h)], c, 1.4, 1, 'none', True)]
        out += [area([(x, y + s * .55), (x + s, y), (x + s, y + h), (x, y + s * .55 + h)], g), f'<path d="{P([(x, y + s * .55), (x + s, y), (x + s, y + h), (x, y + s * .55 + h)], True)}" fill="{c}" fill-opacity=".34" stroke="{c}" stroke-width="1.4"/>']
    return out


def lanes(r, a, b, g):
    out = []
    for i in range(15):
        x, y = 17 + i * 18.2, 14
        while y < 222:
            h = r.choice([9, 9, 16, 28])
            if y + h > 224:
                break
            out.append(box(x, y, 11, h, b if h == 28 else a, .95 if h == 28 else .6, 1))
            y += h + 5
    return out


def layers(r, a, b, g):
    out = []
    for i in range(5):
        x, y = 28 + i * 24, 20 + i * 25
        out += [box(x, y, 148, 96, g, 1, 5, b if i == 4 else a, 1.7), line([(x, y + 15), (x + 148, y + 15)], b if i == 4 else a, 1.3)] + [dot(x + 10 + k * 8, y + 7.5, 2, b if i == 4 else a) for k in range(3)]
    return out + [box(136, 146, 44, 58, b, .8), box(188, 146, 74, 7, a, .8), box(188, 160, 56, 7, a, .5), box(188, 174, 66, 7, a, .5), box(188, 188, 40, 7, a, .5)]


def gears(r, a, b, g):
    out = []
    for cx, cy, n, R, c, o in ((112, 128, 20, 74, a, 0), (222, 76, 12, 44, b, .13), (226, 186, 9, 33, a, .3)):
        pts = []
        for i in range(n * 4):
            t = (i / (n * 4)) * 2 * pi + o
            pts.append((cx + (R if i % 4 in (1, 2) else R - 11) * cos(t), cy + (R if i % 4 in (1, 2) else R - 11) * sin(t)))
        out += [f'<path d="{P(pts, True)}" fill="{c}" fill-opacity=".18" stroke="{c}" stroke-width="1.8" stroke-linejoin="round"/>', dot(cx, cy, R * .5, g, 1, c), dot(cx, cy, R * .14, c)]
    return out


def tree(r, a, b, g):
    out, spot, dep = [], {}, r.choice([4, 5])
    for k in range(dep):
        for i in range(2 ** k):
            spot[2 ** k + i] = (150 + ((i + .5) / 2 ** k - .5) * 270, 28 + k * (180 / (dep - 1)))
    path, i = [1], 1
    while 2 * i in spot:
        i = 2 * i + r.randint(0, 1)
        path.append(i)
    out += [lines([[spot[i], spot[i // 2]] for i in spot if i > 1], a, 1.3, .8), line([spot[i] for i in path], b, 3.2)]
    return out + [dot(*p, 10 - 1.3 * i.bit_length(), b if i in path else g, 1, b if i in path else a) for i, p in spot.items()]


def linked(r, a, b, g):
    out, spots = [], []
    for j in range(5):
        row = [(22 + i * 72, 20 + j * 43) for i in range(4)]
        spots += row if j % 2 == 0 else row[::-1]
    for i, (x, y) in enumerate(spots):
        c = b if i in (6, 7, 8, 9) else a
        if i + 1 < len(spots):
            nx, ny = spots[i + 1]
            out.append(line([(x + 20, y + 13), (nx + 20, ny + 13)], c if i in (6, 7, 8) else a, 2.4 if i in (6, 7, 8) else 1.3))
        out += [box(x, y, 42, 26, g, 1, 0, c, 1.6), box(x, y, 28, 26, c, .8 if c == b else .4)]
    return out


def code(r, a, b, g):
    out, y, d = [], 20, 0
    for i in range(12):
        d = max(0, min(4, d + r.choice([-1, 0, 1, 1])))
        x = 24 + d * 20
        out.append(line([(24 + k * 20, y - 6) for k in (d,)] + [(24 + d * 20, y + 12)], a, 1, .4))
        for k in range(r.randint(1, 4)):
            w = r.choice([18, 28, 40, 54])
            if x + w > 282:
                break
            out.append(box(x + 5, y, w, 7, b if k == 0 and i % 3 == 0 else a, 1 if k == 0 else .5, 3.5))
            x += w + 7
        y += 17.5
    return out


def objects(r, a, b, g):
    out = []
    for j in range(3):
        for i in range(4):
            x, y, c = 44 + i * 71, 44 + j * 74, b if (i * 3 + j) % 5 == 1 else a
            for k in range(4):
                s = 30 - k * 7.5
                t = (i + j) * .16 + k * .2
                q = [(x + s * 1.2 * cos(t + m * pi / 2), y + s * 1.2 * sin(t + m * pi / 2)) for m in range(4)]
                out.append(f'<path d="{P(q, True)}" fill="{c if k == 3 else "none"}" stroke="{c}" stroke-width="1.5"/>')
    return out


def loops(r, a, b, g):
    out = []
    for cx, cy, R, c, s in ((108, 112, 72, a, 1), (204, 134, 62, b, -1), (152, 60, 34, a, -1)):
        for k in range(3):
            t0 = k * 2 * pi / 3 + .25
            pts = [(cx + R * cos(t), cy + R * sin(t)) for t in span(t0, t0 + 1.75, 24)]
            pts = pts if s > 0 else pts[::-1]
            (x1, y1), (x, y) = pts[-3], pts[-1]
            t = math.atan2(y - y1, x - x1)
            out += [line(pts, c, 3), area([(x + 11 * cos(t), y + 11 * sin(t)), (x + 9 * cos(t + 2.2), y + 9 * sin(t + 2.2)), (x + 9 * cos(t - 2.2), y + 9 * sin(t - 2.2))], c)]
    return out


def coins(r, a, b, g):
    out = []
    for i, n in enumerate((2, 4, 3, 6, 5, 8, 9)):
        for k in range(n):
            y = 210 - k * 19
            c = b if k == n - 1 else a
            out.append(f'<ellipse cx="{36 + i * 38}" cy="{y}" rx="16" ry="7" fill="{c if k == n - 1 else g}" stroke="{c}" stroke-width="1.5"/>')
    return out


# ------------------------------------------------------------------ a cover
def cover(book, site, k, serif, sans):
    ground, ink, a, b = site[5][k % len(site[5])]
    art = globals()[book['art']](random.Random(book['id'] * 7 + 3), a, b, ground)
    head, _, rest = book['title'].partition(': ')
    top = k % 2 == 0  # drawing above the title, or below it
    size, room = site[4], H - ART - (62 if top else 48)
    while len(serif.wrap(head, size, 252)) * size * 1.06 > room or max(serif.width(w, size) for w in head.split()) > 252:
        size -= .5
    rows, step = serif.wrap(head, size, 252), size * 1.06
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="600" height="860" viewBox="0 0 {W} {H}"><rect width="{W}" height="{H}" fill="{ground}"/>',
           f'<svg y="{14 if top else H - ART - 30}" width="300" height="{ART}" viewBox="0 0 300 236">{"".join(art)}</svg>']
    y = ART + 24 + size * .86 if top else 24 + size * .86
    out += [serif.draw(t, 24, y + i * step, size, ink) for i, t in enumerate(rows)]
    names = [n.strip() for n in book['by'].split(',')]
    who = names[0] if len(names) == 1 else f'{names[0]} & {names[1]}' if len(names) == 2 else f'{names[0]} et al.'
    fit = 14
    while sans.width(who, fit) > 252:
        fit -= .5
    out.append(sans.draw(who, 24, H - 18, fit, ink))
    out.append(f'<path d="M9.500 0V{H}" stroke="{ink}" stroke-opacity=".16"/></svg>')
    return ''.join(out)


def link(b):
    if 'at' not in b:
        return None
    return 'Free official copy' if b.get('free') else 'Find in a library' if 'openlibrary' in b['at'] or 'worldcat' in b['at'] else 'Publisher’s page'


def shelf(groups, images='../../images/books/'):
    out = []
    for g in groups:
        out.append(f'      <section class="shelf-group">\n        <h2 class="h3">{g["name"]}</h2>\n        <ul class="books">')
        for b in g['books']:
            t, a = escape(b['title']), f' <a href="{escape(b["at"])}" target="_blank" rel="noopener" aria-label="{link(b)}: {escape(b["title"])}">{link(b)} <span aria-hidden="true">↗</span></a>' if link(b) else ''
            out.append(f'          <li><img src="{images}{b["id"]:02}.svg" alt="" width="300" height="430" loading="lazy"><h3>{t}</h3><p>{escape(b["by"])}</p><p class="pub">{escape(b["pub"])}</p>{a}</li>')
        out.append('        </ul>\n      </section>')
    return '\n'.join(out) + f'\n      <p class="shelf-note">{NOTE}</p>'


def draw(name, out, page=None):
    site = SITES[name]
    serif, sans = Face(site[0], site[1]), Face(site[2], site[3])
    out = Path(out)
    out.mkdir(parents=True, exist_ok=True)
    groups = yaml.safe_load((HERE / 'books.yml').read_text())
    books = [b for g in groups for b in g['books']]
    for k, b in enumerate(books):
        (out / f'{b["id"]:02}.svg').write_text(cover(b, site, k, serif, sans))
    print(f'{len(books)} covers in {out} ({sum(f.stat().st_size for f in out.glob("*.svg")) // 1024} KB)')
    if page:
        text = Path(page).read_text()
        start = text.index('<div class="shelf">') + len('<div class="shelf">')
        Path(page).write_text(text[:start] + '\n' + shelf(groups) + '\n    </div>' + text[text.index('</div>', start) + 6:])
        print('wrote', page)


if __name__ == '__main__':
    draw(*sys.argv[1:4])
