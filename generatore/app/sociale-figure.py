# Figure di Social Intelligence: ritaglio, bianco e nero scuro con luce sui bordi, visiera arancione per la home.
# Uso: sociale-figure.py persone|oggetti cartella_png cartella_img [nomi...]   visiera: NOME=x,y,larghezza,gradi (centro degli occhi)
# Serve rembg con isnet-general-use (U2NET_HOME), opencv, scipy.
import sys, os, numpy as np, cv2
from PIL import Image
from rembg import remove, new_session
from scipy.interpolate import splprep, splev
T, I, O, N = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4:]
S = new_session('isnet-general-use', providers=['CPUExecutionProvider'])
sm = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

def scuro(im, m, luce=1.0):
    L = cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2GRAY).astype(float); M = sm(m.astype(float), 50, 220) * 255; h = L.shape[0]; yy = np.mgrid[:h, :L.shape[1]][0].astype(float)
    G = np.clip(L / 255 / np.percentile(L[M > 200] / 255, 97.5), 0, 1.2); D = .025 + .66 * luce * G ** 1.7; D *= 1 - .4 * sm(yy, h * .6, h)
    C = cv2.morphologyEx(M.astype('uint8'), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (51, 51))); dd = cv2.distanceTransform((C > 128).astype('uint8'), cv2.DIST_L2, 5); s = cv2.GaussianBlur(C.astype('float32'), (0, 0), 9) / 255
    gx, gy = cv2.Sobel(s, cv2.CV_32F, 1, 0, ksize=5), cv2.Sobel(s, cv2.CV_32F, 0, 1, ksize=5); n = np.hypot(gx, gy) + 1e-6
    R = np.exp(-dd / 10) * np.clip(np.abs(gx) / n * .8 + np.clip(gy / n, 0, 1) * .9, 0, 1) * sm(n, .01, .1) * sm(yy, h * .36, h * .5); D += cv2.GaussianBlur(R, (0, 0), 1.6) * .42
    o = np.clip(D * 255, 0, 255); return np.dstack([o, o, o, M])

def visiera(im, X, Y, LA, ang): # im RGBA float; disegnata sopra, il viso sotto resta com'è
    K = 3; z = LA / 370; ang = np.deg2rad(ang); W, H = int(LA * 1.45), int(LA * .8); X0, Y0 = int(X - W / 2), int(Y - H / 2); cx, cy = X - X0, Y - Y0
    def curva(P):
        P = np.array(P + P[:1], float) * z; t, _ = splprep(P.T, s=0, per=True); q = np.array(splev(np.linspace(0, 1, 900), t)).T; c, n = np.cos(ang), np.sin(ang)
        return ((np.c_[q[:, 0] * c - q[:, 1] * n + cx, q[:, 0] * n + q[:, 1] * c + cy]) * K * 16).astype('int32')
    def pieno(q): a = np.zeros((H * K, W * K), 'uint8'); cv2.fillPoly(a, [q], 255, cv2.LINE_AA, 4); return a.astype('float32') / 255
    d = [(0, -64), (70, -67), (130, -62), (170, -48), (184, -16), (172, 20), (142, 49), (98, 62), (56, 54), (28, 32), (0, 20)]; A = pieno(curva(d + [(-x, y) for x, y in d[-2:0:-1]])); dd = cv2.distanceTransform((A > .5).astype('uint8'), cv2.DIST_L2, 5) / K / z
    yy, xx = np.mgrid[:H * K, :W * K] / float(K); c, n = np.cos(-ang), np.sin(-ang); u, v = ((xx - cx) * c - (yy - cy) * n) / z, ((xx - cx) * n + (yy - cy) * c) / z
    big = cv2.resize(im[Y0:Y0 + H, X0:X0 + W], None, fx=K, fy=K, interpolation=cv2.INTER_CUBIC); L, B = big[..., 0] / 255, np.clip(big[..., 3:] / 255, 0, 1); g = lambda x, m, s: np.exp(-((x - m) / s) ** 2)
    lum = .13 + .50 * (g(u, -92, 50) + g(u, 92, 50)) * g(v, 20, 34) + .22 * g(u, 0, 150) * g(v, 6, 30); lum *= 1 - .55 * np.clip((np.abs(u) - 140) / 40, 0, 1); lum = np.clip(lum * (.72 + 1.25 * np.clip(cv2.GaussianBlur(L, (0, 0), 2 * K), 0, .6)), .04, 1)
    t = lum[..., None]; s1, s2, s3 = np.array([62, 16, 4.]), np.array([246, 104, 22.]), np.array([255, 178, 96.]); le = np.where(t < .62, s1 + (s2 - s1) * (t / .62), s2 + (s3 - s2) * ((t - .62) / .45))
    rif = (g(u + .55 * v, -118, 13) * .34 + g(u + .55 * v, -90, 5) * .22 + g(u + .55 * v, 96, 9) * .16) * np.clip((46 - v) / 40, 0, 1) * np.clip((v + 52) / 20, 0, 1); mix = lambda a, col, k: a * (1 - k) + np.array(col, float) * k
    le = mix(le, [255, 215, 190], np.clip(rif, 0, 1)[..., None]); lu = np.clip(.5 - v / 90, 0, 1)[..., None]; bo = np.clip(1 - np.abs(dd - 3.2) / 3.4, 0, 1)[..., None]; le = le * (1 - bo) + (np.array([34, 14, 8.]) * (1 - lu) + np.array([150, 62, 24.]) * lu) * bo
    le = mix(le, [255, 165, 90], np.clip(1 - np.abs(dd - 8) / 1.3, 0, 1)[..., None] * (.35 + .5 * lu)); le = mix(le, [255, 238, 215], (g(v, -50, 2.6) * np.clip(1 - np.abs(u) / 26, 0, 1) ** .6)[..., None]); out = big[..., :3].copy()
    for k in (1, -1): f = pieno(curva([(k * 150, -44), (k * 205, -40), (k * 240, -30), (k * 240, 6), (k * 205, 8), (k * 150, 16)]))[..., None] * .96 * B; out = out * (1 - f) + (16 + 26 * np.clip(1 - np.abs(v + 14) / 34, 0, 1)[..., None]) * f
    om = cv2.GaussianBlur(cv2.warpAffine(A, np.float32([[1, 0, K], [0, 1, 9 * K]]), (W * K, H * K)), (0, 0), 7 * K)[..., None] * .55; out *= 1 - om; a = A[..., None]; out = out * (1 - a) + le * a
    im[Y0:Y0 + H, X0:X0 + W] = cv2.resize(np.dstack([out, np.maximum(B, a) * 255]).astype('float32'), (W, H), interpolation=cv2.INTER_AREA); return im

V = dict(x.split('=') for x in N if '=' in x); N = [x for x in N if '=' not in x]
for f in sorted(os.listdir(I)):
    n = f[:-4]; da = next((x.split(':')[1] for x in N if x.split(':')[0] == n), None) if any(':' in x for x in N) else n
    if not f.endswith('.png') or N and n not in [x.split(':')[0] for x in N]: continue
    im = Image.open(f'{I}/{f}').convert('RGB'); m = np.asarray(remove(im, session=S, only_mask=True))
    if 'braccia' in os.environ.get('EXTRA', '') and T == 'persone': # il modello a volte perde le braccia nude: si riprendono dal colore della pelle
        h = cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2HSV); z = ((h[..., 1] > 62) & (np.arange(h.shape[0])[:, None] > h.shape[0] * .76)).astype('uint8') * 255
        k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)); z = cv2.morphologyEx(cv2.morphologyEx(z, cv2.MORPH_OPEN, k), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (41, 41))); m = cv2.GaussianBlur(cv2.morphologyEx(np.maximum(m, z), cv2.MORPH_CLOSE, k), (0, 0), 1.2)
    if T == 'persone': a = scuro(im, m)
    else: a = np.asarray(im).astype(float); g = np.clip(((a @ [.299, .587, .114]) - 128) * 1.12 + 122, 0, 255); a = np.dstack([g, g, g, sm(m.astype(float), 40, 225) * 255])
    if n in V: a = visiera(a, *map(float, V[n].split(',')))
    if T == 'persone': # dove la foto taglia una spalla, il bordo sfuma
        w = a.shape[1]; x = np.arange(w); ra = np.ones(w)
        if (a[:, 1, 3] > 128).sum() > 20: ra *= sm(x, 0, w * .09)
        if (a[:, -2, 3] > 128).sum() > 20: ra *= sm(w - x, 0, w * .09)
        a[..., 3] *= ra
    al = a[..., 3]; u = Image.fromarray(np.clip(a, 0, 255).astype('uint8'), 'RGBA').crop(Image.fromarray((al > 24).astype('uint8') * 255).getbbox()); u.thumbnail((950, 950) if T == 'persone' else (520, 520), Image.LANCZOS); da = da or n
    u.save(f'{O}/{da}.webp', quality=86, method=6); print(n, da, u.size, os.path.getsize(f'{O}/{da}.webp') // 1024, 'KB', flush=True)
