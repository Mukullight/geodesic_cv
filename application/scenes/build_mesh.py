"""Turns two busts and a drawn knight into triangle meshes for the scenes on the home page.

    python3 application/scenes/build_mesh.py [preview.png]

Writes docs/assets/scenes-mesh.js. plato.png and aristotle.png are public domain
cut-outs from Wikimedia Commons ("Plato Silanion Musei Capitolini MC1377.png" and
"Aristotle Altemps Inv8575 (png).png"). Needs numpy, scipy and Pillow.
"""
import base64
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from scipy.spatial import Delaunay, cKDTree

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[1] / 'docs/assets/scenes-mesh.js'
rng = np.random.default_rng(7)


def outline(mask, gap):
    """Points along the edge of a mask, about `gap` pixels apart."""
    ys, xs = np.nonzero(mask & ~nd.binary_erosion(mask))
    left = np.column_stack([xs, ys]).astype(float)
    kept = []
    left = left[rng.permutation(len(left))]
    while len(left):
        p = left[0]
        kept.append(p)
        left = left[np.hypot(*(left - p).T) > gap]
    return np.array(kept)


def scatter(mask, radius):
    """Dart throwing: points no closer together than the local radius."""
    ys, xs = np.nonzero(mask)
    order = rng.permutation(len(xs))[:22000]
    order = order[np.argsort(radius[ys[order], xs[order]] + rng.random(len(order)) * 3, kind='stable')]
    pts, tree, fresh = [], None, []
    for x, y in zip(xs[order], ys[order]):
        r = radius[y, x]
        if tree is not None and tree.query((x, y))[0] < r:
            continue
        if any((x - a) ** 2 + (y - b) ** 2 < r * r for a, b in fresh):
            continue
        fresh.append((x, y))
        if len(fresh) > 60:
            pts += fresh
            fresh, tree = [], cKDTree(pts)
    return np.array(pts + fresh, float)


def triangulate(mask, light, inner, edge_gap, slack=2):
    rim = outline(mask, edge_gap)
    d = nd.distance_transform_edt(mask)
    pts = np.vstack([rim, inner[d[inner[:, 1].astype(int), inner[:, 0].astype(int)] > edge_gap * .6]])
    tri = Delaunay(pts).simplices
    mid = pts[tri].mean(1)
    # keep a triangle when its middle and the middles of its sides lie inside the shape
    near = nd.binary_dilation(mask, iterations=slack)
    ok = mask[mid[:, 1].astype(int), mid[:, 0].astype(int)]
    for a, b in ((0, 1), (1, 2), (0, 2)):
        m = (pts[tri[:, a]] + pts[tri[:, b]]) / 2
        ok &= near[m[:, 1].astype(int), m[:, 0].astype(int)]
    tri = tri[ok]
    tone = np.zeros(len(tri))
    for w in ((1, 1, 1), (2, 1, 1), (1, 2, 1), (1, 1, 2)):
        p = (pts[tri] * np.array(w)[None, :, None]).sum(1) / sum(w)
        tone += light[p[:, 1].astype(int), p[:, 0].astype(int)] / 4
    used = np.unique(tri)
    return pts[used], np.searchsorted(used, tri), tone


def bust(name, cut=None):
    im = Image.open(HERE / f'{name}.png').convert('RGBA')
    a = np.asarray(im).astype(float)
    mask = a[..., 3] > 128
    if cut:
        m = Image.new('1', im.size)
        ImageDraw.Draw(m).polygon([(x * im.width, y * im.height) for x, y in cut], fill=1)
        mask &= np.asarray(m)
    part, n = nd.label(mask)
    mask = part == 1 + np.argmax(nd.sum(mask, part, range(1, n + 1)))
    ys, xs = np.nonzero(mask)
    box = (xs.min() - 3, ys.min() - 3, xs.max() + 4, ys.max() + 4)
    k = 620 / (box[3] - box[1])
    size = (round((box[2] - box[0]) * k), 620)
    grey = (a[..., :3] @ [.3, .59, .11]) / 255
    fill = grey.copy()
    fill[~mask] = grey[mask].mean()
    grey = np.asarray(Image.fromarray((fill * 255).astype('uint8')).crop(box).resize(size, Image.LANCZOS)) / 255
    mask = np.asarray(Image.fromarray(mask).crop(box).resize(size))
    mask = np.pad(mask, 20)
    disc = np.hypot(*np.mgrid[-9:10, -9:10]) < 9
    mask = nd.binary_opening(nd.binary_closing(mask, disc), disc)[20:-20, 20:-20]  # smooth away nicks
    # lift the local contrast so the features read at this size
    flat = grey - nd.gaussian_filter(grey, 55) * .62
    lo, hi = np.percentile(flat[mask], [2, 98])
    light = np.clip((flat - lo) / (hi - lo), 0, 1)
    g = nd.gaussian_filter(light, 2.2)
    edge = np.hypot(nd.sobel(g, 0), nd.sobel(g, 1))
    edge = np.clip(edge / np.percentile(edge[mask], 95), 0, 1) ** .7
    edge = nd.gaussian_filter(edge, 1.5)
    radius = 19 - 13.4 * np.clip(edge * 1.15, 0, 1)
    return triangulate(mask, nd.gaussian_filter(light, 1), scatter(mask, radius), 10, 5)


# ---------------------------------------------------------------- the knight
# Outlines on a 300 x 480 sheet, facing left. Each plate is puffed up from its outline
# to get a rounded surface, then lit from the upper left like polished steel.
S = 2
PARTS = [  # name, group, step between points, gloss, outline
    ('cape', 'cape', 15, .1, [(150, 186), (186, 184), (214, 226), (238, 292), (262, 372), (290, 446), (262, 436), (240, 456), (214, 432), (190, 448), (170, 400), (158, 300)]),
    ('blade', 'sword', 13, 1, [(214, 118), (222, 114), (168, -32), (155, -50), (156, -28)]),
    ('guard', 'sword', 7, .8, [(192, 132), (244, 112), (247, 119), (195, 140)]),
    ('grip', 'sword', 6, .4, [(219, 124), (226, 121), (236, 150), (229, 153)]),
    ('pommel', 'sword', 6, .9, [(228, 152), (238, 148), (243, 156), (238, 163), (230, 161)]),
    ('upper arm', 'arm', 9, .8, [(180, 190), (196, 180), (222, 176), (240, 164), (252, 172), (244, 192), (220, 206), (192, 214)]),
    ('forearm', 'arm', 8, .8, [(236, 180), (222, 158), (220, 138), (238, 132), (252, 150), (256, 174), (248, 186)]),
    ('gauntlet', 'arm', 6, .9, [(215, 142), (214, 128), (226, 119), (240, 122), (243, 136), (232, 146)]),
    ('back thigh', 'body', 10, .7, [(162, 304), (202, 298), (222, 336), (230, 368), (206, 378), (186, 350)]),
    ('back shin', 'body', 9, .8, [(208, 372), (230, 364), (246, 402), (250, 444), (228, 448), (216, 410)]),
    ('back knee', 'body', 7, 1, [(200, 358), (218, 350), (234, 360), (234, 378), (216, 386), (200, 376)]),
    ('back foot', 'body', 7, .8, [(196, 462), (208, 448), (228, 440), (252, 440), (258, 462)]),
    ('front thigh', 'body', 10, .7, [(116, 304), (158, 306), (152, 340), (128, 372), (100, 368), (98, 342)]),
    ('front shin', 'body', 9, .8, [(96, 366), (124, 366), (128, 404), (122, 446), (100, 446), (92, 404)]),
    ('front knee', 'body', 7, 1, [(88, 352), (104, 342), (126, 350), (130, 368), (112, 380), (90, 372)]),
    ('front foot', 'body', 7, .8, [(58, 462), (74, 450), (98, 440), (126, 440), (130, 462)]),
    ('skirt', 'body', 10, .7, [(116, 274), (200, 272), (216, 330), (190, 342), (164, 330), (140, 342), (110, 330), (100, 312)]),
    ('breast', 'body', 11, 1, [(124, 194), (150, 182), (186, 184), (204, 208), (202, 252), (194, 284), (122, 286), (108, 252), (108, 218)]),
    ('gorget', 'body', 8, .8, [(136, 170), (178, 170), (188, 190), (160, 200), (130, 192)]),
    ('plume', 'plume', 9, .1, [(158, 90), (168, 64), (196, 52), (230, 62), (254, 92), (262, 132), (244, 118), (226, 104), (204, 100), (182, 98)]),
    ('helm', 'body', 8, 1, [(132, 104), (156, 86), (182, 92), (198, 116), (197, 150), (184, 174), (146, 178), (134, 150)]),
    ('visor', 'body', 7, 1, [(130, 106), (152, 108), (163, 134), (156, 168), (132, 166), (114, 154), (96, 140), (114, 122)]),
    ('shoulder', 'body', 8, 1, [(96, 196), (118, 182), (146, 186), (158, 210), (146, 236), (118, 244), (94, 226)]),
    ('elbow', 'body', 8, .8, [(74, 234), (100, 222), (128, 236), (122, 262), (92, 270), (70, 258)]),
    ('shield', 'shield', 12, .7, [(16, 190), (58, 174), (106, 186), (112, 246), (100, 308), (64, 376), (32, 316), (14, 254)]),
]
OFF = 60  # room above the sheet for the sword
HEAD = {'helm', 'visor', 'plume'}  # drawn a little large above, so brought down towards the neck
PARTS = [(n, g, s, gl, [(162 + (x - 162) * .87, 178 + (y - 178) * .87) for x, y in o] if n in HEAD else o) for n, g, s, gl, o in PARTS]


def plate(step, gloss, shape):
    im = Image.new('1', (310 * S, 540 * S))
    ImageDraw.Draw(im).polygon([(x * S, (y + OFF) * S) for x, y in shape], fill=1)
    mask = np.asarray(im)
    d = nd.distance_transform_edt(mask)
    r = max(d.max(), 1)
    h = nd.gaussian_filter(np.sqrt(np.clip(d * (2 * r - d), 0, None)), r * .12 + 1)
    gy, gx = np.gradient(h)
    n = np.dstack([-gx, -gy, np.full_like(h, .75)])
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    lamp = np.array([-.62, -.58, .53])
    lit = np.clip(n @ lamp, 0, 1)
    light = np.clip(.12 + .55 * lit + gloss * .55 * lit ** 7 + rng.normal(0, .02, h.shape), 0, 1)
    pts, tri, tone = triangulate(mask, nd.gaussian_filter(light, 2), scatter(mask, np.full(mask.shape, step * S * .95)), step * S * .85)
    tone = np.clip(tone + rng.normal(0, .045, len(tone)), 0, 1)
    return pts / S - [0, OFF], tri, tone


def pack(pts, tri, tone, scale):
    b = lambda a, t: base64.b64encode(np.ascontiguousarray(a).astype(t).tobytes()).decode()
    return {'p': b(np.round(pts * scale), '<i2'), 't': b(tri, '<u2'), 'v': b(np.round(tone * 255), 'u1')}


def main():
    heads = {'plato': bust('plato'),
             'aristotle': bust('aristotle', [(.1, 0), (.9, 0), (.87, .4), (.775, .46), (.742, .55), (.70, .605), (.64, .642), (.53, .656), (.42, .64), (.345, .59), (.3, .49), (.17, .42)])}
    data = {}
    for k, (p, t, v) in heads.items():
        h = p[:, 1].max()
        data[k] = pack((p - [p[:, 0].max() / 2, h / 2]) / h, t, v, 10000)
        print(k, len(p), 'points', len(t), 'triangles')
    knight = [(n, g, *plate(s, gl, o)) for n, g, s, gl, o in PARTS]
    data['knight'] = [{'n': n, 'g': g, **pack(p, t, v, 50)} for n, g, p, t, v in knight]
    print('knight', sum(len(k[3]) for k in knight), 'triangles')
    OUT.write_text('// made by application/scenes/build_mesh.py\nwindow.sceneMesh = ' + json.dumps(data, separators=(',', ':')) + ';\n')
    print(OUT.name, OUT.stat().st_size // 1024, 'KB')
    if len(sys.argv) > 1:
        im = Image.new('RGB', (1500, 720), '#F4EFE8')
        d = ImageDraw.Draw(im)
        d.rectangle((1000, 0, 1500, 720), fill='#0E3A2A')
        mix = lambda a, b, k: tuple(int(x + (y - x) * k) for x, y in zip(a, b))
        for ox, (p, t, v) in zip((20, 520), heads.values()):
            for q, s in zip(p[t], v):
                d.polygon([(x + ox, y + 40) for x, y in q], fill=mix((21, 77, 57), (250, 247, 240), s), outline=mix((21, 77, 57), (190, 205, 196), s))
        for n, g, p, t, v in knight:
            for q, s in zip(p[t], v):
                c = mix((9, 38, 28), (226, 238, 231), s) if g not in ('cape', 'plume') else mix((60, 22, 14), (214, 120, 84), s)
                d.polygon([(1040 + x * 1.35, 70 + (y + 20) * 1.3) for x, y in q], fill=c, outline=mix(c, (120, 160, 142), .35))
        im.save(sys.argv[1])


if __name__ == '__main__':
    main()
