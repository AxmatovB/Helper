"""README sarlavha rasmini (docs/images/banner.png) yaratadi.

Ishlatish:  python docs/make_banner.py [shrift.ttf|otf]
Kerak:      Pillow  (pip install pillow)
Rasm sayt uslubida chiziladi: qaymoq/yashil dither fon, siniq zarrachalar, yuklash belgisi.
"""
import math, random, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, S = 1280, 400, 2                     # o'lcham va sifat uchun 2x chizish
OUT = Path(__file__).parent / 'images' / 'banner.png'
CREAM, LIGHT, GREEN_L, GREEN = (246, 241, 227), (251, 249, 241), (227, 240, 214), (204, 230, 194)
SHARDS = [(124, 199, 149), (166, 220, 179), (79, 165, 107), (195, 230, 201), (143, 208, 160), (107, 189, 134)]
INK, SOFT, DARK_G = (51, 66, 58), (125, 138, 128), (79, 165, 107)
rnd = random.Random(7)

def font(size, weight='Regular'):
    cands = ([sys.argv[1]] if len(sys.argv) > 1 else []) + [
        f'/usr/share/fonts/opentype/inter/Inter-{weight}.otf',
        f'/usr/share/fonts/truetype/inter/Inter-{weight}.ttf',
        '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']
    for c in cands:
        try: return ImageFont.truetype(c, size * S)
        except OSError: pass
    return ImageFont.load_default()

# --- dither fon (Bayer 4x4, saytdagi shader g'oyasi) ---
bayer = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]
cell = 3
img = Image.new('RGB', (W, H), CREAM)
px = img.load()
for cy in range(0, H, cell):
    for cx in range(0, W, cell):
        u, v = cx / H * 3.2, cy / H * 3.2
        f = (math.sin(u * 1.3 + math.sin(v * 1.1)) + math.sin(v * 1.7 + math.sin(u * .9))
             + math.sin(math.hypot(u - 6, v - 1.6) * 2.1) + math.sin((u + v) * .8)) / 8 + .5
        f *= .55 + .45 * min(1, abs(cx - W * .28) / (W * .35))   # sarlavha atrofi toza
        lv = math.floor(f * 3.2 + bayer[(cy // cell) % 4][(cx // cell) % 4] / 16)
        col = [CREAM, LIGHT, GREEN_L, GREEN][max(0, min(3, lv))]
        for y in range(cy, min(cy + cell, H)):
            for x in range(cx, min(cx + cell, W)):
                px[x, y] = col
img = img.resize((W * S, H * S), Image.NEAREST)
d = ImageDraw.Draw(img)

# --- siniq zarrachalar ---
for _ in range(260):
    x, y = rnd.uniform(0, W), rnd.uniform(0, H)
    if 30 < x < 760 and 80 < y < 300:
        continue                                            # matn ustini bo'sh qoldiramiz
    r, n, rot, ang, pts = rnd.uniform(2.6, 5.6), rnd.randint(4, 7), rnd.uniform(0, 6.28), 0, []
    for _k in range(n):
        ang += 6.283 / n * rnd.uniform(.55, 1.45)
        rad = rnd.uniform(.45, 1.35)
        px_, py_ = math.cos(ang) * rad * 1.2, math.sin(ang) * rad
        pts.append(((x + (px_ * math.cos(rot) - py_ * math.sin(rot)) * r) * S,
                    (y + (px_ * math.sin(rot) + py_ * math.cos(rot)) * r) * S))
    d.polygon(pts, fill=rnd.choice(SHARDS))

# --- o'ng tomonda galochka (zarrachalardan) ---
A, B, C = (980, 214), (1022, 256), (1108, 160)
for t in [i / 90 for i in range(90)]:
    seg = (A, B) if t < .4 else (B, C)
    k = t / .4 if t < .4 else (t - .4) / .6
    x = seg[0][0] + (seg[1][0] - seg[0][0]) * k + rnd.uniform(-4, 4)
    y = seg[0][1] + (seg[1][1] - seg[0][1]) * k + rnd.uniform(-4, 4)
    r = rnd.uniform(2.5, 4.2)
    d.regular_polygon(((x * S, y * S), r * S), rnd.randint(4, 6), rotation=rnd.uniform(0, 360), fill=rnd.choice(SHARDS))

# --- belgi (yuklash tugmasidagi kabi) ---
sh = Image.new('RGBA', img.size, (0, 0, 0, 0))
ImageDraw.Draw(sh).ellipse([(70 * S, 118 * S), (150 * S, 198 * S)], fill=(79, 165, 107, 110))
img.paste(sh.filter(ImageFilter.GaussianBlur(14 * S)), (0, 10 * S), sh.filter(ImageFilter.GaussianBlur(14 * S)))
grad = Image.new('RGB', (80 * S, 80 * S))
gp, n = grad.load(), 80 * S
for gy in range(n):
    for gx in range(n):
        t = (gx + gy) / (2 * n - 2)                         # chap-yuqoridan o'ng-pastga
        gp[gx, gy] = tuple(int(a + (b - a) * t) for a, b in zip((155, 216, 174), DARK_G))
mask = Image.new('L', grad.size, 0)
ImageDraw.Draw(mask).ellipse([(0, 0), (80 * S - 1, 80 * S - 1)], fill=255)
img.paste(grad, (70 * S, 118 * S), mask)
lw = 7 * S
d.line([(110 * S, 178 * S), (110 * S, 138 * S)], fill='white', width=lw)
d.line([(93 * S, 155 * S), (110 * S, 138 * S), (127 * S, 155 * S)], fill='white', width=lw, joint='curve')
for p in [(110, 178), (93, 155), (127, 155), (110, 138)]:
    d.ellipse([((p[0] - 3.5) * S, (p[1] - 3.5) * S), ((p[0] + 3.5) * S, (p[1] + 3.5) * S)], fill='white')

# --- matn ---
d.text((176 * S, 108 * S), 'Yuklagich', font=font(64, 'Light'), fill=INK)
d.text((180 * S, 192 * S), "Faylni sahifaga tashlang — u Telegram botingizga keladi", font=font(21), fill=SOFT)
x = 180
for chip in ['Vercel', 'Vercel Blob', 'Telegram Bot API', 'WebGL']:
    f = font(15, 'Medium')
    w = d.textlength(chip, font=f) / S + 28
    d.rounded_rectangle([(x * S, 244 * S), ((x + w) * S, 276 * S)], radius=16 * S, fill=(255, 255, 255))
    d.ellipse([((x + 12) * S, 257 * S), ((x + 18) * S, 263 * S)], fill=DARK_G)
    d.text(((x + 22) * S, 250 * S), chip, font=f, fill=INK)
    x += w + 10

img.resize((W, H), Image.LANCZOS).save(OUT, optimize=True)
print('Saqlandi:', OUT)
