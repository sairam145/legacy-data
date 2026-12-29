# Builds the map textures for this scene from Natural Earth 1:10m coastlines (world-atlas npm package).
# Run once: python3 make_map.py /path/to/region.json  -> map_g.jpg, map_gm.png, map_l.jpg, map_lm.png
# World coordinates (metres): x east, z south. Origin = mouth of Havana harbour.
import sys, json, math, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage
LON0, LAT0, KX, KZ = -82.357, 23.1566, 101830.0, 110700.0
XY = lambda lo, la: ((lo - LON0) * KX, -(la - LAT0) * KZ)
G = dict(x0=-370966, x1=494588, z0=-(29.8 - LAT0) * KZ, z1=-(21.0 - LAT0) * KZ, w=3072)
G['h'] = int(round(G['w'] * (G['z1'] - G['z0']) / (G['x1'] - G['x0'])))
Lc = dict(x0=-7000, x1=9000, z0=-6000, z1=10000, w=2048, h=2048)
D = json.load(open(sys.argv[1]))
rng = np.random.default_rng(7)

def vnoise(h, w, cell, seed):
    r = np.random.default_rng(seed); g = r.random((h // cell + 3, w // cell + 3))
    return np.array(Image.fromarray((g * 255).astype(np.uint8)).resize((w + 2 * cell, h + 2 * cell), Image.BICUBIC))[cell:cell + h, cell:cell + w] / 255.0
def fbm(h, w, cell, seed):
    return (sum(vnoise(h, w, max(2, cell >> k), seed + k) * .5 ** k for k in range(4)) / 1.875).astype(np.float32)

# ---- harbour shapes (local metres) ----
chan = [(-60, -260), (60, 150), (330, 620), (700, 1020), (1050, 1350), (1350, 1700)]
bay = [((2150, 2450), 1050, 900), ((2950, 1700), 520, 420), ((3350, 3250), 650, 520), ((1250, 3050), 520, 430), ((1700, 1900), 600, 500)]
def bay_poly():
    cx, cz = 2150, 2500; P = []
    for i in range(240):
        a = i / 240 * 2 * math.pi
        r = 820 + 120 * math.sin(3 * a + 1) + 60 * math.sin(7 * a + 2) + 25 * math.sin(17 * a)
        for ang, amp, wdt in [(-.9, 420, .55), (.75, 520, .5), (2.3, 380, .5), (-2.2, 200, .45), (1.6, 150, .4)]:
            d = (a - ang + math.pi) % (2 * math.pi) - math.pi; r += amp * math.exp(-(d / wdt) ** 2)
        P.append((cx + r * math.cos(a), cz + r * math.sin(a)))
    return P
def harbour(dr, f, s):
    for i in range(len(chan) - 1):
        a, b = chan[i], chan[i + 1]; w = 290 + 140 * (i / (len(chan) - 1)) ** 2
        dr.line([f(*a), f(*b)], fill=0, width=int(w * s))
    for k, p in enumerate(chan):
        x, y = f(*p); r = (145 + 70 * (k / (len(chan) - 1)) ** 2) * s; dr.ellipse([x - r, y - r, x + r, y + r], fill=0)
    dr.polygon([f(*p) for p in bay_poly()], fill=0)

def raster(B, ss, local):
    W, H = B['w'] * ss, B['h'] * ss
    f = lambda x, z: ((x - B['x0']) / (B['x1'] - B['x0']) * W, (z - B['z0']) / (B['z1'] - B['z0']) * H)
    im = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(im)
    for o in D:
        pts = [f(*XY(lo, la)) for lo, la in o['r']]
        if len(pts) > 2: dr.polygon(pts, fill=255)
    s = W / (B['x1'] - B['x0'])
    harbour(dr, f, s)
    return np.array(im.resize((B['w'], B['h']), Image.LANCZOS)) / 255.0

def colour(m, mpp, seed, city=None):
    m = m.astype(np.float32); h, w = m.shape; land = m > .5
    din = ndimage.distance_transform_edt(land) * mpp; dout = ndimage.distance_transform_edt(~land) * mpp
    n1 = fbm(h, w, max(4, int(40000 / mpp)), seed); n2 = fbm(h, w, max(4, int(4000 / mpp)), seed + 9)
    hgt = (1 - np.exp(-din / 12000)) * (.4 + .9 * n1) + .25 * n2 * (1 - np.exp(-din / 2000))
    gy, gx = np.gradient(hgt * (60000 / mpp if mpp > 50 else 25))
    shade = np.clip(1 - .55 * gx + .45 * gy, .55, 1.35)
    base = np.stack([.30 + .10 * n2, .43 + .08 * n1, .20 + .05 * n2], -1)
    dry = np.stack([.55, .50, .33], -1) * np.ones_like(base)
    base = base * (1 - .35 * n1[..., None]) + dry * (.35 * n1[..., None])
    if city is not None: base = base * (1 - city[..., None]) + np.array([.62, .58, .52]) * city[..., None]
    beach = np.exp(-din / (max(mpp, 8) * 1.2))[..., None]
    L = base * shade[..., None]; L = L * (1 - beach * .6) + np.array([.86, .80, .64]) * beach * .6
    k = np.clip(dout / 25000, 0, 1)[..., None] ** .6
    sea = np.array([.30, .72, .74]) * (1 - k) + np.array([.05, .20, .42]) * k
    foam = np.exp(-dout / (max(mpp, 8) * .9))[..., None]
    sea = sea * (1 - foam * .5) + np.array([.85, .93, .92]) * foam * .5
    c = np.where(land[..., None], L, sea)
    a = ndimage.gaussian_filter(m, .7)[..., None]
    c = L * a + sea * (1 - a)
    return np.clip(c * 255, 0, 255).astype(np.uint8)

out = sys.argv[2] if len(sys.argv) > 2 else '.'
mg = raster(G, 2, False); mppg = (G['x1'] - G['x0']) / G['w']
yy, xx = np.mgrid[0:G['h'], 0:G['w']]
X = G['x0'] + (xx + .5) * mppg; Z = G['z0'] + (yy + .5) * mppg
cityg = np.zeros_like(mg)
for (lo, la, r) in [(-82.38, 23.12, 9000), (-80.2, 25.78, 16000), (-81.78, 24.555, 2500), (-81.58, 23.04, 3000)]:
    cx, cz = XY(lo, la); cityg = np.maximum(cityg, np.clip(1.4 - np.hypot(X - cx, Z - cz) / r, 0, 1) * .8)
Image.fromarray(colour(mg, mppg, 3, cityg * (mg > .5))).save(f'{out}/map_g.jpg', quality=88)
Image.fromarray((mg * 255).astype(np.uint8)).save(f'{out}/map_gm.png', optimize=True)
ml = raster(Lc, 2, True); mppl = (Lc['x1'] - Lc['x0']) / Lc['w']
yy, xx = np.mgrid[0:Lc['h'], 0:Lc['w']]
X = Lc['x0'] + (xx + .5) * mppl; Z = Lc['z0'] + (yy + .5) * mppl
lb = ml > .5; sd = (ndimage.distance_transform_edt(lb) - ndimage.distance_transform_edt(~lb)) * mppl
wig = (fbm(2048, 2048, 64, 21) - .5) * 260 + (fbm(2048, 2048, 12, 23) - .5) * 70
calm = np.clip(np.hypot(X - 300, Z - 900) / 1500, 0, 1)
ml = ndimage.gaussian_filter(((sd + wig * calm) > 0).astype(float), .8)
city = np.clip((6200 - np.hypot((X - 600) * .8, Z - 2600)) / 900, 0, 1)
fort = np.clip(1.6 - np.hypot((X - 900) / 900, (Z - 350) / 650), 0, 1)
city = city * (1 - np.clip(fort * 2, 0, 1))
city = city * (ml > .5) * np.clip((fbm(2048, 2048, 48, 31) - .18) * 3.5, 0, 1) * .95
# street grid in the city
grid = ((np.mod(X + 20 * np.sin(Z / 900), 95) < 9) | (np.mod(Z + 20 * np.sin(X / 700), 80) < 8)) * city
img = colour(ml, mppl, 5, city).astype(float)
img = img * (1 - .35 * grid[..., None]) + 60 * grid[..., None] * .35
Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(f'{out}/map_l.jpg', quality=88)
Image.fromarray((ml * 255).astype(np.uint8)).save(f'{out}/map_lm.png', optimize=True)
print('global', G, 'local', Lc)
