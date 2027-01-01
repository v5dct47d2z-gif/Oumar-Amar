# Ritaglia le figure di Social Intelligence: bianco e nero, resta a colori solo l'arancione. Uso: sociale-ritagli.py cartella_png cartella_img [nomi...]
# Serve rembg con il modello isnet-general-use (U2NET_HOME = cartella del modello).
import sys, os, numpy as np
from PIL import Image
from rembg import remove, new_session
I, O, N = sys.argv[1], sys.argv[2], sys.argv[3:]
S = new_session('isnet-general-use', providers=['CPUExecutionProvider'])
for f in sorted(os.listdir(I)):
    n = f.rsplit('.', 1)[0]
    if not f.endswith(('.png', '.jpg')) or N and n not in N: continue
    im = remove(Image.open(f'{I}/{f}').convert('RGB'), session=S, post_process_mask=False)
    a = np.asarray(im).astype(float); rgb, al = a[..., :3], a[..., 3]
    al = np.clip((al - 20) * 255 / 215, 0, 255) # toglie il velo grigio attorno al bordo
    g = rgb @ [.299, .587, .114]; g = np.clip((g - 128) * 1.1 + 126, 0, 255)[..., None]
    mx, mn = rgb.max(-1), rgb.min(-1); sat = (mx - mn) / np.maximum(mx, 1)
    ar = (np.clip((sat - .55) / .2, 0, 1) * np.clip((mx - 70) / 50, 0, 1) * (rgb[..., 0] > rgb[..., 1] * 1.25) * (rgb[..., 1] > rgb[..., 2]))[..., None] if n in ('eroe1', 'eroe2', 'simula') else 0
    out = Image.fromarray(np.dstack([g * (1 - ar) + rgb * ar, al]).astype('uint8'), 'RGBA')
    b = Image.fromarray((al > 24).astype('uint8') * 255).getbbox(); out = out.crop(b)
    out.thumbnail((900, 900), Image.LANCZOS); out.save(f'{O}/{n}.webp', quality=84, method=6); print(n, out.size, os.path.getsize(f'{O}/{n}.webp') // 1024, 'KB', flush=True)
