# Piu' auto parcheggiate, soprattutto in centro (mappa.py non ne mette). Uso: piu-auto.py mappa.json segment.pkl   (si lancia una sola volta, dopo mappa.py)
# Auto = [x, y, angolo] in decimetri ; quarto numero 1 = scooter. Aggiunge solo alla fine della lista.
import json,math,random,sys,pickle
from shapely import wkb
from shapely.geometry import Point,Polygon,LineString
from shapely.strtree import STRtree
F=sys.argv[1]; M=json.load(open(F)); random.seed(11); R=random.random
if any(len(a)>3 for a in M['auto']): sys.exit('gia fatto')
E=[Polygon([(p[i]/10,p[i+1]/10) for i in range(0,len(p),2)]).buffer(0) for p in (b[2] for b in M['case'])]; tr=STRtree(E)
OG=[Point(o[1]/10,o[2]/10) for o in M['oggetti'] if o[0]!='strisce']; to=STRtree(OG); ST=[Point(o[1]/10,o[2]/10) for o in M['oggetti'] if o[0]=='strisce']; ts=STRtree(ST); AL=[Point(a[0]/10,a[1]/10) for a in M['alberi']]; ta=STRtree(AL)
RE=[LineString([(r[i]/10,r[i+1]/10) for i in range(1,len(r)-1,2)]) for r in M['recinti'] if len(r)>4]; tre=STRtree(RE)
S=[s for s in M['strade'] if s[0]<=7 and s[0]!=6]; L=[LineString([(s[i]/10,s[i+1]/10) for i in range(4,len(s),2)]) for s in S]; tl=STRtree(L); ND=STRtree([Point(l.coords[k]) for l in L for k in(0,-1)])
SU=[Polygon([(c[i]/10,c[i+1]/10) for i in range(0,len(c),2)]).buffer(0) for k in M['suolo'].values() for n in('acqua','prato','campo') for p in k.get(n,[]) for c in p[:1]]; tu=STRtree(SU)
NO=[(-62,-30,20),(-33,-14,9),(-78,-62,8),(4,11,9),(12,20,9),(-392,346,9),(-44,838,7),(-36,-22,12)]   # dove stanno le persone del gioco
G={}; cel=lambda x,y:(int(x//3),int(y//3))
for a in M['auto']: G.setdefault(cel(a[0]/10,a[1]/10),[]).append((a[0]/10,a[1]/10))
def libera(x,y,t,l,w,d):   # l, w = meta' lunghezza e larghezza
    c=cel(x,y)
    if any(math.hypot(x-q[0],y-q[1])<d for i in range(-2,3) for j in range(-2,3) for q in G.get((c[0]+i,c[1]+j),[])): return False
    if any(math.hypot(x-a,y-b)<r for a,b,r in NO): return False
    p=Polygon([(x+math.cos(t)*a-math.sin(t)*b,y+math.sin(t)*a+math.cos(t)*b) for a,b in((l,w),(l,-w),(-l,-w),(-l,w))]); q=p.buffer(.3)
    return not(len(tr.query(q,'intersects')) or len(to.query(q,'intersects')) or len(ta.query(q,'intersects')) or len(tre.query(q,'intersects')) or len(ts.query(p.buffer(3),'intersects')) or len(tu.query(p,'intersects')))
altro=lambda x,y,t,w: any(math.hypot(x+e*math.cos(t)-q[0],y+e*math.sin(t)-q[1])<2.6 for e in(-3,0,3) for i in range(-2,3) for j in range(-2,3) for q in G.get((cel(x,y)[0]+i,cel(x,y)[1]+j),[]))
n0=len(M['auto']); nc=nv=0
def metti(x,y,t,giro,v):
    M['auto'].append([round(x*10),round(y*10),round(math.degrees(t))+giro]+([1] if v else [])); G.setdefault(cel(x,y),[]).append((x,y))
for s,l in zip(S,L):
    m=l.interpolate(.5,normalized=True); centro=math.hypot(m.x+40,m.y-30)<620
    if l.length<14: continue
    for lato in(1,-1):
        if s[0]<=2 and not centro: break      # strade grandi fuori centro : niente sosta in carreggiata
        d=8
        while d<l.length-7:
            a,b=l.interpolate(d),l.interpolate(d+.5); t=math.atan2(b.y-a.y,b.x-a.x); u=t+math.pi/2
            if len(ND.query(Point(a.x,a.y).buffer(8.5),'intersects')): d+=3; continue
            w=s[2]/20; v=R()<(.5 if centro else .1); hw=.4 if v else .98; off=(min(w,3.4)+.95 if not v else min(w,3.4)+.6) if centro else w-.95
            x,y=a.x+math.cos(u)*off*lato,a.y+math.sin(u)*off*lato; pz=(.11 if centro else .05)   # poche : non devono dare fastidio a chi guida
            if s[0]==7: pz=.1
            if not centro and altro(a.x-math.cos(u)*(w-.95)*lato,a.y-math.sin(u)*(w-.95)*lato,t,w): d+=5.3; continue   # fuori centro un solo lato : si deve poter passare
            if R()<pz and libera(x,y,t,.9 if v else 2.3,hw,1.5 if v else 4.9):
                metti(x,y,t+(math.pi/2*.75 if v else 0),180 if lato>0 else 0,v); nc+=centro; nv+=v
                if v:
                    for k in(1,2,3):
                        xx,yy=x+math.cos(t)*.95*k,y+math.sin(t)*.95*k
                        if R()<.6 and libera(xx,yy,t,.9,.3,.85): metti(xx,yy,t+math.pi/2*.75,180 if lato>0 else 0,1); nv+=1
            d+=1.9 if v else 5.3
# sensi unici veri (Overture) : indici delle strade che si percorrono solo nel verso dei punti
T0=(11.88352,44.28558); KX=111320*math.cos(math.radians(T0[1])); KY=111130; un=[]
for g in pickle.load(open(sys.argv[2],'rb')):
    if g['subtype']=='road' and any(r.get('access_type')=='denied' and (r.get('when') or {}).get('heading')=='backward' and not (r.get('when') or {}).get('mode') for r in g['access_restrictions'] or []): un.append(LineString([((x-T0[0])*KX,(y-T0[1])*KY) for x,y in wkb.loads(g['geometry']).coords]))
tun=STRtree(un); M['sensi']=[]
for i,s in enumerate(M['strade']):
    if s[0]>7: continue
    l=LineString([(s[k]/10,s[k+1]/10) for k in range(4,len(s),2)]); m=l.interpolate(.5,normalized=True)
    for j in tun.query(m.buffer(.6),'intersects'):
        if l.length>3 and un[j].project(Point(l.coords[-1]))>un[j].project(Point(l.coords[0])) and un[j].distance(Point(l.coords[0]))<.8 and un[j].distance(Point(l.coords[-1]))<.8: M['sensi'].append(i); break
print('sensi unici',len(M['sensi']),'su',len(un))
print('prima',n0,'adesso',len(M['auto']),'in centro',nc,'scooter',nv)
json.dump(M,open(F,'w'),ensure_ascii=False,separators=(',',':'))
