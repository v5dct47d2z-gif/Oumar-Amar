# uso: vita-foto.py cartella_png... uscita   -> JPEG leggeri per app/vita/img
import sys,glob,os
from PIL import Image
for d in sys.argv[1:-1]:
    for f in sorted(glob.glob(d+'/*.png')):
        n=os.path.basename(f)[:-4]
        if n.startswith('o_'): continue
        Image.open(f).convert('RGB').save(f'{sys.argv[-1]}/{n}.jpg',quality=82,optimize=True,progressive=True)
# le scene di notte uscite troppo chiare: scurite e raffreddate, le luci dei lampioni restano
import numpy as np
for n in ('via_n','casa_n','parco_n'):
    f=f'{sys.argv[-1]}/{n}.jpg'; g=[d+f'/{n}.png' for d in sys.argv[1:-1] if os.path.exists(d+f'/{n}.png')]
    if not g: continue
    x=np.asarray(Image.open(g[0]).convert('RGB')).astype('f4')/255; r,b=x[...,0],x[...,2]; luce=np.clip((r-b-.32)*4,0,1)*np.clip((r-.6)*4,0,1)*(np.arange(len(x))[:,None]>len(x)*.2)
    notte=(x.mean(-1,keepdims=True)*.35+x*.65)**1.55*np.array([.62,.72,1.0]); Image.fromarray((np.clip(notte*(1-luce[...,None])+x*luce[...,None],0,1)*255).astype('u1')).save(f,quality=82,optimize=True,progressive=True)
