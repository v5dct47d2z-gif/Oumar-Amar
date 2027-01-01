# Ultimo passo dopo piu-auto.py : niente in mezzo alle strade per chi guida. Uso: strade-libere.py mappa.json   (rilanciarlo non cambia piu' nulla, tranne le auto : --auto una volta sola)
# Semafori, lampioni, cassonetti... spostati sul bordo ; alberi e recinti in strada tolti ; meta' delle auto in sosta lungo le strade tolte.
import json,math,collections,random,sys
F=sys.argv[1]; M=json.load(open(F)); random.seed(5); g=collections.defaultdict(list); gb=collections.defaultdict(list)
larg=lambda s,x,y: min(s[2]/20,3.4) if math.hypot(x+40,y-30)<600 else s[2]/20
for s in M['strade']:
    if s[0]>5: continue
    for k in range(4,len(s)-2,2):
        a,b=(s[k]/10,s[k+1]/10),(s[k+2]/10,s[k+3]/10); n=int(math.dist(a,b)//10)+1
        for c in {(int((a[0]+(b[0]-a[0])*i/n)//20),int((a[1]+(b[1]-a[1])*i/n)//20)) for i in range(n+1)}: g[c].append((a,b,s))
def strada(x,y):   # distanza dal bordo (negativa = dentro), punto piu' vicino sull'asse
    m=(99,0,0,0)
    for i in(-1,0,1):
        for j in(-1,0,1):
            for a,b,s in g.get((int(x//20)+i,int(y//20)+j),[]):
                dx,dy=b[0]-a[0],b[1]-a[1]; t=max(0,min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy or 1))); px,py=a[0]+t*dx,a[1]+t*dy; w=larg(s,x,y); q=math.hypot(x-px,y-py)-w
                if q<m[0]: L=math.hypot(dx,dy) or 1; m=(q,px,py,w,-dy/L,dx/L)
    return m
for b in M['case']:
    p=b[2]
    for i in range(int(min(p[::2])//200),int(max(p[::2])//200)+1):
        for j in range(int(min(p[1::2])//200),int(max(p[1::2])//200)+1): gb[i,j].append(p)
def casa(x,y):
    for p in gb.get((int(x//20),int(y//20)),[]):
        c=False
        for i in range(0,len(p),2):
            x1,y1,x2,y2=p[i]/10,p[i+1]/10,p[i-2]/10,p[i-1]/10
            if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1: c=not c
        if c: return True
    return False
R={'cassonetto':1.1,'panchina':.8,'bus':.7}; og=[]; sp=via=0
for o in M['oggetti']:
    if o[0]=='strisce': og.append(o); continue
    x,y=o[1]/10,o[2]/10; r=R.get(o[0],.45); ok=True
    for _ in range(6):
        m=strada(x,y)
        if m[0]>=r-.3: break
        dx,dy=x-m[1],y-m[2]; d=math.hypot(dx,dy)
        if d<.3: dx,dy,d=m[4],m[5],1
        x,y=m[1]+dx/d*(m[3]+r),m[2]+dy/d*(m[3]+r)
    else: ok=strada(x,y)[0]>=0
    if casa(x,y): ok=False
    if (round(x*10),round(y*10))!=(o[1],o[2]): sp+=1
    if ok: og.append([o[0],round(x*10),round(y*10)]+o[3:])
    else: via+=1
M['oggetti']=og; n=len(M['alberi']); M['alberi']=[a for a in M['alberi'] if strada(a[0]/10,a[1]/10)[0]>.2]
print('oggetti spostati',sp,'tolti',via,'alberi tolti',n-len(M['alberi']))
n=len(M['recinti']); M['recinti']=[r for r in M['recinti'] if all(strada(r[i]/10,r[i+1]/10)[0]>-.3 for i in range(1,len(r)-1,2))]; print('recinti tolti',n-len(M['recinti']))
if '--auto' in sys.argv:
    n=len(M['auto']); M['auto']=[a for a in M['auto'] if (q:=strada(a[0]/10,a[1]/10)[0])>.3 or len(a)<4 and random.random()<.5 and q>-1.6]; print('auto',n,'->',len(M['auto']),'lungo le strade',sum(strada(a[0]/10,a[1]/10)[0]<=.3 for a in M['auto']))
json.dump(M,open(F,'w'),ensure_ascii=False,separators=(',',':'))
