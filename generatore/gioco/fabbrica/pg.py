import json,subprocess,concurrent.futures as C,os
L=json.load(open('ob.json')); M={json.loads(l)['id']:json.loads(l) for l in open('objaverse-clean-glb.jsonl')}
I=[3,5,7,9,43,46,62,64,71,74,75,76,331,337,86,94,156,169,204,188,212,213,195,207,267,297,299,317,320,321,328,277,309,211,203,197,145,227]
U='https://huggingface.co/datasets/codepawl/objaverse-clean-glb/resolve/main/'
def f(i):
    m=M[L[i]]; o=f'pr/{i}.glb'
    if not os.path.exists(o): subprocess.run(['curl','-sL',U+m['files'].get('web'),'-o',o])
    return i,m['title'][:30],m['authors'],m['license'],m['triangles'],[round(v*m.get('scale',1),2) for v in m['original_extents']],os.path.getsize(o)//1000
for r in C.ThreadPoolExecutor(8).map(f,I): print(*r)
