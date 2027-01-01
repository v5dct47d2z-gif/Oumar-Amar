import json,re,subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
R=[json.loads(l) for l in open('objaverse-clean-glb.jsonl')]
pat='\\bcar\\b|hatchback|volkswagen|renault|peugeot|citro|\\bsuv\\b|toyota|ford|honda|mercedes|vehicle|vespa|scooter|moped|bicycle|\\btree\\b|maple|birch|\\boak|bench|street ?lamp|lamp ?post|parasol|outdoor umbrella|bush|hedge|potted|trash can|public bin|dumpster|mailbox|bus\\b|\\bvan\\b|fountain|chair|table|coffee|espresso|duck|pigeon|traffic|church|swing|slide|playground|boat|flower'
bad='toon|stylis|styliz|cyber|zombie|low.?poly.*(set|world)|retro|fantasy|kawaii|cartoon|christmas|medieval|steampunk|minecraft|pixel|sci'
K=[r for r in R if re.search(pat,r['title'],re.I) and not re.search(bad,r['title'],re.I) and float(r['triangles'])<90000 and float(r['web_bytes'])<2.3e6]
print(len(K)); B='https://huggingface.co/datasets/codepawl/objaverse-clean-glb/resolve/main/'
g=lambda r:subprocess.run(['curl','-sL','-m','30',B+r['thumbnail'],'-o','ob/'+r['id']+'.webp'])
with ThreadPoolExecutor(24) as e: list(e.map(g,K))
K.sort(key=lambda r:re.search(pat,r['title'],re.I).group().lower()); W=16
for q in range(0,len(K),160):
    k=K[q:q+160]; o=Image.new('RGB',(W*124,(len(k)+W-1)//W*142),'white'); d=ImageDraw.Draw(o)
    for i,r in enumerate(k):
        try: t=Image.open('ob/'+r['id']+'.webp').convert('RGB'); t.thumbnail((120,120)); o.paste(t,(i%W*124,i//W*142))
        except Exception: pass
        d.text((i%W*124+2,i//W*142+121),f"{q+i} {r['title'][:15]}",fill='black'); d.text((i%W*124+2,i//W*142+130),f"{int(float(r['triangles']))//1000}k",fill='red')
    o.save(f'ob{q//160}.png')
json.dump([r['id'] for r in K],open('ob.json','w'))
