import sys,json,struct,io
from PIL import Image
for n in sys.argv[1:]:
    b=open(f'av/{n}.glb','rb').read(); L=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+L]); B=b[20+L+8:]
    for i,m in enumerate(j['images']):
        v=j['bufferViews'][m['bufferView']]; o=v.get('byteOffset',0); im=Image.open(io.BytesIO(B[o:o+v['byteLength']])); im.save(f'th/{n}_{i}.png'); print(n,i,m.get('name'),im.size,im.mode)
