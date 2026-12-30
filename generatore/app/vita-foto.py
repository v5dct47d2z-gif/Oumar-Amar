# uso: vita-foto.py cartella_png... uscita   -> JPEG leggeri per app/vita/img
import sys,glob,os
from PIL import Image
for d in sys.argv[1:-1]:
    for f in sorted(glob.glob(d+'/*.png')):
        n=os.path.basename(f)[:-4]
        if n.startswith('o_'): continue
        Image.open(f).convert('RGB').save(f'{sys.argv[-1]}/{n}.jpg',quality=82,optimize=True,progressive=True)
