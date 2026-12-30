"""Renders the original artwork (3D bottles, gift boxes, smoke) into public/images/naseem.
Needs Python with numpy and Pillow. Delete once you use your own photography."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, features

OUT = Path(__file__).resolve().parent.parent / 'public/images/naseem'
OUT.mkdir(parents=True, exist_ok=True)
FONT = next((p for p in ['/usr/share/fonts/truetype/freefont/FreeSerif.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf', 'C:/Windows/Fonts/times.ttf', '/System/Library/Fonts/Times.ttc'] if Path(p).exists()), None)
rng = np.random.default_rng(7)

def norm(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)

def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

# ---------- label decal ----------
def make_label(name):
    im = Image.new('L', (600, 600), 0)
    d = ImageDraw.Draw(im)
    cx, cy = 300, 150
    for i in range(16):
        a = i * np.pi / 8
        d.ellipse([cx + 72 * np.cos(a) - 17, cy + 72 * np.sin(a) - 17, cx + 72 * np.cos(a) + 17, cy + 72 * np.sin(a) + 17], outline=255, width=5)
    d.ellipse([cx - 58, cy - 58, cx + 58, cy + 58], outline=255, width=7)
    d.polygon([(cx, cy - 42), (cx + 10, cy - 10), (cx + 42, cy), (cx + 10, cy + 10), (cx, cy + 42), (cx - 10, cy + 10), (cx - 42, cy), (cx - 10, cy - 10)], fill=255)
    if features.check('raqm'):
        d.text((300, 340), 'نسيم', font=ImageFont.truetype(FONT, 130), fill=255, anchor='mm', direction='rtl')
    d.text((300, 450), 'N A S E E M', font=ImageFont.truetype(FONT, 62), fill=255, anchor='mm')
    d.text((300, 525), name, font=ImageFont.truetype(FONT, 42), fill=255, anchor='mm')
    return np.asarray(im, np.float32) / 255

# ---------- signed distance fields ----------
def rbox(p, half, r):
    q = np.abs(p) - (np.array(half) - r)
    return np.linalg.norm(np.maximum(q, 0), axis=-1) + np.minimum(q.max(-1), 0) - r

def cyl(p, y0, y1, radius, r):
    dx = np.hypot(p[..., 0], p[..., 2]) - (radius - r)
    dy = np.abs(p[..., 1] - (y0 + y1) / 2) - ((y1 - y0) / 2 - r)
    return np.minimum(np.maximum(dx, dy), 0) + np.hypot(np.maximum(dx, 0), np.maximum(dy, 0)) - r

SHAPES = {
    # name: (body sdf, top of body, front-face mapping)
    'noir': (lambda p: cyl(p, 0, 1.85, 0.68, 0.24), 1.85, 'round'),
    'rose': (lambda p: rbox(p - [0, 0.82, 0], (0.72, 0.82, 0.36), 0.14), 1.64, 'flat'),
    'amber': (lambda p: rbox(p - [0, 0.9, 0], (0.62, 0.9, 0.42), 0.22), 1.80, 'flat'),
    'musk': (lambda p: cyl(p, 0, 1.55, 0.78, 0.55), 1.55, 'round'),
}

def bottle_scene(kind, spray=False):
    body, top, _ = SHAPES[kind]
    def f(p):
        d_body = body(p)
        d_neck = cyl(p, top - 0.05, top + 0.30, 0.23, 0.03)
        d_collar = cyl(p, top + 0.02, top + 0.11, 0.29, 0.03)
        d_cap = np.minimum(cyl(p, top + 0.30, top + 0.66, 0.37, 0.05), cyl(p, top + 0.60, top + 0.69, 0.41, 0.035))
        if spray:  # cap off: pump actuator with a nozzle on each side
            d_stem = cyl(p, top + 0.28, top + 0.38, 0.11, 0.02)
            d_head = cyl(p, top + 0.37, top + 0.62, 0.22, 0.05)
            d_cap = np.minimum(d_stem, d_head)
        gold = np.minimum(np.minimum(d_neck, d_collar), d_cap)
        return np.minimum(d_body, gold), np.where(gold < d_body, 1, 0)
    return f

# ---------- renderer ----------
def march(scene, w, h, eye, target, fov):
    fwd = norm(np.array(target, float) - eye)
    right = norm(np.cross(fwd, [0, 1, 0]))
    up = np.cross(right, fwd)
    k = np.tan(np.radians(fov) / 2)
    ys, xs = np.mgrid[0:h, 0:w]
    u = (2 * (xs + 0.5) / w - 1) * k * w / h
    v = (1 - 2 * (ys + 0.5) / h) * k
    rd = norm(fwd + u[..., None] * right + v[..., None] * up).reshape(-1, 3).astype(np.float32)
    eye = np.array(eye, np.float32)
    t = np.zeros(len(rd), np.float32)
    hit = np.zeros(len(rd), bool)
    live = np.arange(len(rd))
    for _ in range(90):
        d, _m = scene(eye + rd[live] * t[live, None])
        done = d < 0.0008
        hit[live[done]] = True
        t[live] += np.where(done, 0, d)
        live = live[~done & (t[live] < 30)]
        if not len(live):
            break
    idx = np.nonzero(hit)[0]
    p = eye + rd[idx] * t[idx, None]
    e = 0.0015
    n = norm(np.stack([scene(p + o)[0] - scene(p - o)[0] for o in np.eye(3, dtype=np.float32) * e], -1))
    return idx, p, n, rd[idx], scene(p)[1]

def studio(r, metal=False):
    """Warm dark studio with tall softboxes, sampled by reflection direction."""
    az = np.arctan2(r[:, 0], r[:, 2])
    el = np.arcsin(np.clip(r[:, 1], -1, 1))
    def strip(a, width, soft=0.05):
        return smooth(width + soft, width, np.abs(np.angle(np.exp(1j * (az - a))))) * smooth(1.25, 0.8, np.abs(el))
    light = 1.15 * strip(-1.05, 0.13) + 0.7 * strip(1.25, 0.22) + 0.45 * strip(2.5, 0.3) + 0.22 * strip(-0.45, 0.025) + 0.9 * smooth(0.75, 1.2, el)
    base = 0.035 + 0.05 * smooth(-0.6, 0.6, el)
    if metal:
        base = 0.16 + 0.34 * smooth(-0.3, 0.7, el) + 0.55 * strip(0.15, 0.35, 0.4) + 0.3 * strip(-2.2, 0.5, 0.3)
    return (base + light)[:, None] * np.array([1.0, 0.93, 0.82])

GOLD = np.array([1.0, 0.75, 0.40])
TINT = {'rose': (np.array([0.93, 0.56, 0.50]), np.array([0.55, 0.19, 0.20])), 'amber': (np.array([0.98, 0.64, 0.17]), np.array([0.44, 0.17, 0.02])), 'musk': (np.array([0.93, 0.89, 0.80]), np.array([0.44, 0.39, 0.33]))}

def render_bottle(kind, label, w=640, h=860, ss=2, spray=False):
    W, H = w * ss, h * ss
    top = SHAPES[kind][1]
    mid = (top + 0.69) / 2
    idx, p, n, rd, mat = march(bottle_scene(kind, spray), W, H, (0, mid + 1.3, 9.2), (0, mid, 0), 18.6)
    refl = rd - 2 * np.sum(rd * n, 1)[:, None] * n
    cos = np.clip(-np.sum(rd * n, 1), 0, 1)
    fres = (0.04 + 0.96 * (1 - cos) ** 5)[:, None]
    col = np.zeros((len(idx), 3))
    x, y = p[:, 0], p[:, 1]

    g = mat == 1
    col[g] = studio(refl[g], True) * GOLD * (0.82 + 0.18 * cos[g, None])
    knurl = (p[g, 1] > top + 0.33) & (p[g, 1] < top + 0.58)
    if spray:
        hole = (np.abs(p[g, 0]) > 0.18) & (np.hypot(p[g, 1] - (top + 0.50), p[g, 2]) < 0.035)
        col[g] *= np.where(hole, 0.12, 1)[:, None]
        knurl[:] = False
    col[g] *= np.where(knurl, 0.92 + 0.08 * np.sign(np.sin(np.arctan2(p[g, 0], p[g, 2]) * 60)), 1)[:, None]

    b = ~g
    env = studio(refl[b])
    if kind == 'noir':
        base = np.array([0.012, 0.011, 0.012]) + 0.09 * (smooth(0.20, 0.02, y[b]) * (0.35 + np.abs(np.sin(x[b] * 7)) * 0.65))[:, None] * GOLD
        base += 0.10 * ((1 - cos[b]) ** 2)[:, None] * GOLD
        col[b] = base + env * (0.10 + 0.9 * fres[b]) + 0.55 * ((1 - cos[b]) ** 4)[:, None] * GOLD  # warm rim from the smoke
    else:
        light, deep = TINT[kind]
        face = cos[b] ** 1.6
        liquid = (y[b] > 0.2) & (y[b] < top - 0.3)
        glow = np.exp(-((x[b] / 0.42) ** 2) - ((y[b] - 0.55) / 0.6) ** 2)
        juice = deep + (light - deep) * np.clip(0.35 * face + 0.75 * glow, 0, 1)[:, None]
        clear = deep * 0.55 + light * (0.25 + 0.45 * face)[:, None]
        base = np.where(liquid[:, None], juice, clear)
        base += 0.35 * (np.exp(-((y[b] - (top - 0.3)) / 0.012) ** 2) + np.exp(-((y[b] - 0.2) / 0.015) ** 2))[:, None]
        col[b] = base * (0.55 + 0.45 * smooth(0.05, 0.55, cos[b]))[:, None] + env * (0.12 + 0.8 * fres[b])

    # engraved gold label on the front face
    bx, by = x[b], y[b]
    round_face = SHAPES[kind][2] == 'round'
    radius = 0.78 if kind == 'musk' else 0.68
    uu = np.arctan2(bx, p[b, 2]) * radius if round_face else bx
    size = 0.98
    lu = ((uu / size + 0.5) * 599).astype(int)
    lv = ((0.5 - (by - top * 0.5) / size) * 599).astype(int)
    ok = (lu >= 0) & (lu < 600) & (lv >= 0) & (lv < 600) & (n[b, 2] > 0.35)
    ink = np.zeros(len(bx))
    ink[ok] = label[lv[ok], lu[ok]]
    foil = GOLD * (0.62 + 0.45 * np.exp(-((uu + 0.18) / 0.2) ** 2) + 0.2 * (by / top - 0.5))[:, None]
    if kind in ('rose', 'musk'):
        foil = foil * 0.62
    if kind in ('rose', 'amber'):
        foil = foil * 0.55  # dark bronze reads better on coloured glass
    col[b] = col[b] * (1 - ink[:, None]) + foil * ink[:, None]

    rgba = np.zeros((W * H, 4), np.float32)
    col = col / (1 + 0.18 * col) * 1.12  # soft highlight roll-off
    rgba[idx, :3] = np.clip(col, 0, 1)
    rgba[idx, 3] = 1
    im = Image.fromarray((rgba.reshape(H, W, 4) * 255).astype(np.uint8), 'RGBA')
    return im.convert('RGBa').resize((w, h), Image.LANCZOS).convert('RGBA')

# ---------- smoke ----------
def noise(x, y, table):
    xi, yi = np.floor(x).astype(int) & 255, np.floor(y).astype(int) & 255
    fx, fy = x - np.floor(x), y - np.floor(y)
    fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy)
    a, b = table[yi, xi], table[yi, (xi + 1) & 255]
    c, d = table[(yi + 1) & 255, xi], table[(yi + 1) & 255, (xi + 1) & 255]
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy

def fbm(x, y, table, octaves=5):
    total, amp = 0, 0.5
    for i in range(octaves):
        total = total + amp * noise(x * 2 ** i + i * 17.3, y * 2 ** i + i * 9.1, table)
        amp *= 0.5
    return total

def smoke_alpha(w, h, blobs, seed, swirl=1.0):
    """Curl-noise advection: drag each pixel back through a swirling flow, then read thin filaments."""
    r = np.random.default_rng(seed)
    t1, t2, t3 = r.random((256, 256)), r.random((256, 256)), r.random((256, 256))
    ys, xs = np.mgrid[0:h, 0:w].astype(np.float32)
    x, y = xs / h, ys / h
    px, py = x.copy(), y.copy()
    e = 0.02
    for scale, step, n in ((2.6, 0.0050, 22), (6.0, 0.0016, 14)):
        for _ in range(n):
            pot = lambda a, b: fbm(a * scale, b * scale, t1, 2)
            dx = (pot(px, py + e) - pot(px, py - e)) / (2 * e)
            dy = -(pot(px + e, py) - pot(px - e, py)) / (2 * e)
            px -= dx * step * swirl
            py -= dy * step * swirl
    ridge = 1 - np.abs(fbm(px * 4.2, py * 4.2, t2, 4) * 2 - 0.94)
    soft = fbm(px * 2.3 + 3, py * 2.3, t3, 5)
    density = 0.62 * smooth(0.42, 0.78, soft) + 0.55 * np.clip(ridge, 0, 1) ** 5 * smooth(0.3, 0.6, soft)
    env = 0
    for cx, cy, rx, ry, k in blobs:  # in units of image height
        env = env + k * np.exp(-(((px - cx) / rx) ** 2 + ((py - cy) / ry) ** 2))
    edge = smooth(0, 0.12, x) * smooth(w / h, w / h - 0.12, x) * smooth(0, 0.08, y) * smooth(1, 0.82, y)
    return np.clip(density * np.clip(env, 0, 1) * edge * 1.15, 0, 1)

def tinted(alpha, lo, hi):
    rgb = np.array(lo) + (np.array(hi) - np.array(lo)) * alpha[..., None] ** 0.8
    return Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8), 'RGBA')

def save(im, name, q=88):
    im.save(OUT / f'{name}.webp', quality=q, method=6)

# ---------- build ----------
bottles = {}
for kind, name in (('noir', 'NOIR'), ('rose', 'ROSE'), ('amber', 'AMBER'), ('musk', 'MUSK')):
    bottles[kind] = render_bottle(kind, make_label(name))
    save(bottles[kind], f'bottle-{kind}', 92)
    save(render_bottle(kind, np.zeros((600, 600))), f'plain-{kind}', 92)  # unbranded, for other houses
    print('bottle', kind)
save(render_bottle('amber', make_label('CEDAR')), 'bottle-cedar', 92)
save(render_bottle('noir', make_label('NOIR'), spray=True), 'bottle-spray', 92)

# Hero smoke: a billowing cloud behind the bottle, drifting up and to the right.
hero = smoke_alpha(1500, 900, [(1.08, 0.60, 0.36, 0.24, 1.0), (1.47, 0.40, 0.25, 0.27, 1.0), (0.83, 0.45, 0.16, 0.22, 0.75), (1.06, 0.18, 0.13, 0.15, 0.7), (1.38, 0.72, 0.28, 0.16, 0.8)], 5, 1.15)
cloud = smoke_alpha(1500, 900, [(1.12, 0.55, 0.45, 0.30, 1.0), (1.50, 0.45, 0.26, 0.30, 0.9)], 77, 0.8)
hero = 1 - (1 - np.clip(hero ** 0.72 * 1.12, 0, 1)) * (1 - cloud * 0.55)  # wisps over a soft body
save(tinted(np.clip(hero, 0, 0.95), (128, 96, 54), (240, 210, 152)), 'hero-smoke', 82)

plume = smoke_alpha(800, 800, [(0.5, 0.52, 0.30, 0.28, 1.1), (0.32, 0.62, 0.18, 0.15, 0.8), (0.68, 0.34, 0.16, 0.18, 0.8)], 23, 1.2)
save(tinted(np.clip(plume ** 0.7 * 1.15, 0, 1), (255, 255, 255), (255, 255, 255)), 'smoke', 80)

# Banner: volumetric light from above, smoke, dark driftwood ridge.
W, H = 1600, 700
ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)
glow = np.exp(-(((xs - W / 2) / 620) ** 2 + ((ys + 60) / 430) ** 2))
ang = np.arctan2(xs - W / 2, ys + 220)
rays = fbm(ang * 16, ang * 0 + 2, rng.random((256, 256)), 3) * np.exp(-ys / 420)
base = np.array([16, 11, 8]) + glow[..., None] * np.array([150, 108, 52]) + (rays ** 2)[..., None] * np.array([120, 92, 50])
banner = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), 'RGB').convert('RGBA')
banner.alpha_composite(tinted(smoke_alpha(W, H, [(0.35, 0.75, 0.55, 0.3, 1), (1.9, 0.7, 0.5, 0.33, 1), (1.15, 0.9, 0.9, 0.2, 0.8)], 41), (110, 76, 38), (224, 184, 118)))
ridge = fbm(xs[0] / 90, xs[0] * 0, rng.random((256, 256)), 5)
line = 640 - 150 * np.exp(-((xs[0] - 1050) / 330) ** 2) - 70 * ridge
grain = fbm(xs / 60, ys / 7, rng.random((256, 256)), 4)
wood = smooth(-2, 2, ys - line)
edge = np.exp(-((ys - line - 3) / 4) ** 2)
rock = np.array([14, 9, 6]) + (grain ** 3)[..., None] * np.array([120, 80, 40]) + edge[..., None] * np.array([110, 80, 40])
banner.alpha_composite(Image.fromarray(np.dstack([np.clip(rock, 0, 255), wood * 255]).astype(np.uint8), 'RGBA'))
dust = ImageDraw.Draw(banner)
for _ in range(170):
    x, y, s = rng.integers(200, 1400), rng.integers(0, 520), rng.uniform(0.6, 2.4)
    dust.ellipse([x - s, y - s, x + s, y + s], fill=(255, 220, 150, int(rng.integers(60, 200))))
save(banner.convert('RGB'), 'banner', 82)
print('smoke + banner')

# ---------- gift sets ----------
def gift_box(w=900, h=900):
    def f(p):
        box = rbox(p - [0, 1.0, 0], (1.05, 1.0, 0.42), 0.04)
        band = np.minimum(rbox(p - [-0.45, 1.0, 0], (0.09, 1.015, 0.435), 0.01), rbox(p - [0, 0.62, 0], (1.065, 0.075, 0.435), 0.01))
        def loop(cx, tilt):
            q = p - np.array([cx, 2.13, 0.05], np.float32)
            c, s = np.cos(tilt), np.sin(tilt)
            qx, qy = c * q[..., 0] + s * q[..., 1], -s * q[..., 0] + c * q[..., 1]
            ring = np.hypot((np.hypot(qx / 1.7, qy) - 0.16), q[..., 2] * 0.45)
            return ring - 0.042
        bow = np.minimum(loop(-0.73, -0.4), loop(-0.17, 0.4))
        gold = np.minimum(band, bow)
        return np.minimum(box, gold), np.where(gold < box, 1, 0)
    idx, p, n, rd, mat = march(f, w, h, (1.6, 3.0, 9.0), (0, 1.15, 0), 19)
    refl = rd - 2 * np.sum(rd * n, 1)[:, None] * n
    lamb = np.clip(n @ norm(np.array([-0.5, 0.7, 0.55])), 0, 1)
    col = np.where((mat == 1)[:, None], studio(refl, True) * GOLD * 0.95, (0.045 + 0.10 * lamb)[:, None] * np.array([1.0, 0.92, 0.82]) + studio(refl) * 0.04)
    rgba = np.zeros((w * h, 4), np.float32)
    rgba[idx, :3] = np.clip(col, 0, 1)
    rgba[idx, 3] = 1
    return Image.fromarray((rgba.reshape(h, w, 4) * 255).astype(np.uint8), 'RGBA').convert('RGBa').resize((600, 600), Image.LANCZOS).convert('RGBA')

box = gift_box()
ys, xs = np.mgrid[0:720, 0:720].astype(np.float32)
wall = np.array([226, 214, 193]) - (((xs - 250) / 700) ** 2 + ((ys - 180) / 600) ** 2)[..., None] * np.array([80, 84, 88])
floor = smooth(590, 600, ys)[..., None]
backdrop = Image.fromarray(np.clip(wall * (1 - floor) + (wall - 34) * floor, 0, 255).astype(np.uint8), 'RGB').convert('RGBA')

def place(canvas, im, height, cx, bottom):
    im = im.crop(im.getbbox())
    im = im.resize((round(im.width * height / im.height), height), Image.LANCZOS)
    shadow = Image.new('L', canvas.size, 0)
    ImageDraw.Draw(shadow).ellipse([cx - im.width * 0.62, bottom - 16, cx + im.width * 0.75, bottom + 14], fill=150)
    canvas.paste((60, 45, 30, 255), (0, 0), shadow.filter(ImageFilter.GaussianBlur(11)))
    canvas.alpha_composite(im, (round(cx - im.width / 2), bottom - height))

for name, a, b in (('midnight', 'noir', 'rose'), ('noir', 'amber', 'noir'), ('atelier', 'rose', 'musk'), ('discovery', 'musk', 'amber')):
    c = backdrop.copy()
    place(c, box, 500, 275, 610)
    place(c, bottles[a], 340, 450, 645)
    place(c, bottles[b], 250, 590, 670)
    save(c.convert('RGB'), f'gift-{name}', 88)
print('gifts')

# ---------- work covers ----------
def cover(name, items, crop):
    c = banner.crop(crop).resize((960, 720), Image.LANCZOS)
    for im, height, cx, bottom in items:
        place(c, im, height, cx, bottom)
    save(c.convert('RGB'), name, 85)

cover('work-campaign', [(bottles['amber'], 520, 480, 660)], (0, 0, 933, 700))
cover('work-web', [(bottles['rose'], 330, 270, 640), (bottles['noir'], 440, 480, 660), (bottles['musk'], 300, 700, 640)], (333, 0, 1266, 700))
cover('work-cgi', [(bottles['noir'], 540, 480, 665)], (660, 0, 1593, 700))
print('done ->', OUT)
