# uso: mappa.py cartella_pkl uscita.json   (i .pkl vengono da scarica-mappa.py : Overture Maps, dati OpenStreetMap ODbL + Microsoft + OpenAddresses)
# Metri rispetto alla Torre dell'Orologio: x = est, y = nord. Nel file i numeri sono in decimetri.
import time; t0=time.time()
import sys,pickle,math,json,random
import numpy as np
from shapely import wkb,prepare,make_valid
from shapely.geometry import Point,Polygon,LineString,box,MultiPolygon
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely.affinity import affine_transform
D,OUT=sys.argv[1:3]; random.seed(4); R=random.random
T0=(11.88352,44.28558); KX=111320*math.cos(math.radians(T0[1])); KY=111130
g=lambda o:affine_transform(wkb.loads(o['geometry']),[KX,0,0,KY,-T0[0]*KX,-T0[1]*KY]); n=lambda o:(o.get('names') or {}).get('primary'); L=lambda f:pickle.load(open(f'{D}/{f}.pkl','rb'))
polys=lambda q:[p for p in (q.geoms if hasattr(q,'geoms') else [q]) if p.geom_type=='Polygon' and p.area>.5]
LIM=box(-3050,-2050,2900,2450); CENTRO=Point(-40,30).buffer(600)
dm=lambda v:int(round(v*10)); ring=lambda c:[x for p in list(c)[:-1] for x in(dm(p[0]),dm(p[1]))]
# --- edifici
E=[]
for b in L('building'):
    q=g(b)
    for p in polys(make_valid(q)):
        p=p.simplify(.25); 
        if p.area<9 or not LIM.contains(p.centroid): continue
        E.append([p,b])
E.sort(key=lambda e:-e[0].area); tr=STRtree([e[0] for e in E]); via=set()
for i,(p,b) in enumerate(E):
    if i in via: continue
    for j in tr.query(p):
        if j>i and j not in via and E[j][0].intersection(p).area>.6*E[j][0].area: via.add(j)   # doppioni delle due fonti
E=[e for i,e in enumerate(E) if i not in via]; EP=[e[0] for e in E]; tr=STRtree(EP); print('edifici',len(E))
B=unary_union([p.buffer(.01) for p in EP])
# --- strade
# larghezze : un po' piu' del vero (richiesta : guidare piu' comodo)
LARG={'primary':11.5,'secondary':11,'tertiary':9.8,'residential':8.4,'unclassified':8.4,'living_street':6.6,'motorway':14,'pedestrian':5.5,'track':3,'cycleway':2.2,'footway':1.8,'path':1.8,'steps':2,'unknown':3,'service':5}
S=[]
for s in L('segment'):
    if s['subtype'] not in('road','rail'): continue
    q=g(s).intersection(LIM); 
    for l in (q.geoms if hasattr(q,'geoms') else [q]):
        if l.geom_type!='LineString' or l.length<1: continue
        c='rail' if s['subtype']=='rail' else s['class']; sub=s.get('subclass'); w=3 if c=='rail' else {'driveway':3.6,'alley':3.6,'parking_aisle':5.5,'link':5}.get(sub,LARG.get(c,4))
        ponte=any(v.get('values') and 'is_bridge' in v['values'] for v in (s.get('road_flags') or [])); S.append(dict(l=l.simplify(.3),c=c,s=sub,w=w,n=n(s),p=ponte))
AUTO=('primary','secondary','tertiary','residential','unclassified','living_street','service'); cr=CENTRO.contains
centro=lambda s:CENTRO.contains(s['l'].interpolate(.5,normalized=True))
strA=unary_union([s['l'].buffer(s['w']/2,cap_style='round',join_style='round',quad_segs=3) for s in S if s['c'] in AUTO+('motorway',) and not centro(s)]).difference(B)
ped=unary_union([g(u) for u in L('land_use') if u.get('class')=='pedestrian' and 'Polygon' in g(u).geom_type]+[Polygon([(-28,16),(-97,-78),(-58,-98),(-6,4)]).buffer(9)])
strC=unary_union([s['l'].buffer(min(s['w'],6.8)/2,quad_segs=3) for s in S if centro(s) and s['c'] in AUTO+('pedestrian',)]).difference(B)
pavC=unary_union([s['l'].buffer(8,quad_segs=2) for s in S if centro(s) and s['c'] in('primary','secondary','tertiary','residential','unclassified','living_street','pedestrian')]+[ped]).difference(B).difference(strC.difference(ped))
strC=strC.difference(ped)
marc=unary_union([s['l'].buffer(s['w']/2+1.9,quad_segs=3) for s in S if s['c'] in('primary','secondary','tertiary','residential','unclassified') and not centro(s) and s['s'] is None])
vicE=unary_union([p.buffer(45,quad_segs=1) for p in EP]).simplify(5)
marc=marc.intersection(vicE).difference(strA).difference(B).difference(CENTRO).buffer(-.3).buffer(.3)
U=L('land_use'); cls=lambda *k:unary_union([make_valid(g(u)) for u in U if u.get('class') in k and 'Polygon' in g(u).geom_type]).intersection(LIM)
parchi=cls('park','garden','dog_park','grass','playground','golf_course','fairway','green','cemetery','recreation_ground','track'); campi=cls('pitch'); acqua=unary_union([make_valid(g(w)) if 'Polygon' in g(w).geom_type else g(w).buffer({'river':9,'canal':2.5}.get(w.get('class'),1)) for w in L('water')]).intersection(LIM).difference(B)
park=unary_union([make_valid(g(i)) for i in L('infrastructure') if i.get('class') in('parking','parking_space') and 'Polygon' in g(i).geom_type]).intersection(LIM).difference(B).difference(marc)
viali=unary_union([s['l'].buffer(s['w']/2,quad_segs=2) for s in S if s['c'] in('footway','path','track','steps','cycleway','unknown') and s['s'] is None]).difference(B).difference(strA).difference(marc).difference(acqua).difference(pavC).difference(strC)
rot=unary_union([s['l'].buffer(1.9) for s in S if s['c']=='rail']).difference(B)
occ=unary_union([strA,strC,pavC,marc]); park=park.difference(occ); cort=unary_union([p.buffer(7,quad_segs=1) for p in EP]).simplify(1).difference(B).difference(occ).difference(parchi).difference(acqua).difference(park)
acqua=acqua.difference(unary_union([strA,strC]))
parchi=parchi.difference(B).difference(occ).difference(acqua).difference(campi)
STR=dict(asfalto=unary_union([strA.buffer(.45,quad_segs=1),park]).difference(B),porfido=strC,pietra=pavC,marciapiede=marc,prato=parchi,campo=campi.difference(B),acqua=acqua,ghiaia=viali,binari=rot,cortile=cort)
resto=Point(-10,-5).buffer(230).difference(unary_union([B,occ,parchi,acqua,campi,viali])); STR['pietra']=unary_union([pavC,resto]).buffer(.02); STR['cortile']=unary_union([cort,CENTRO.difference(unary_union([B,occ,parchi,acqua,campi,viali,resto,cort]))])
def senza_buchi(p):   # taglia i poligoni con buchi: la triangolazione sul telefono non sbaglia mai
    b=[h for h in p.interiors if Polygon(h).area>.5]
    if not b: yield Polygon(p.exterior); return
    c=Polygon(b[0]).representative_point().x; x0,y0,x1,y1=p.bounds
    for q in (box(x0-1,y0-1,c,y1+1),box(c,y0-1,x1+1,y1+1)):
        for r in polys(p.intersection(q)): yield from senza_buchi(r)
TILE=200; suolo={}
for k,q in STR.items():
    q=q.simplify(.12); a=0
    for p in polys(q):
        x0,y0,x1,y1=p.bounds
        for i in range(math.floor(x0/TILE),math.floor(x1/TILE)+1):
            for j in range(math.floor(y0/TILE),math.floor(y1/TILE)+1):
                for c in polys(p.intersection(box(i*TILE,j*TILE,(i+1)*TILE,(j+1)*TILE))):
                    
                    for z in senza_buchi(c):
                        r=ring(z.exterior.coords)
                        if len(r)>=6: suolo.setdefault(f'{i},{j}',{}).setdefault(k,[]).append([r]); a+=1
    print(k,a)
print('suolo fatto',round(time.time()-t0),flush=True)
# --- facciate
carr=[s for s in S if s['c'] in('primary','secondary','tertiary','residential','unclassified','living_street','pedestrian')]; trs=STRtree([s['l'] for s in carr]); PW=LineString([(-31,12),(-94,-73)]); PE=LineString([(-10,0),(-60,-91)])
acqP=acqua; gr=[]; NOMI={'Cattedrale di San Pietro Apostolo':'duomo','Palazzo del Podestà':'podesta',"Torre Civica dell'Orologio":'torre'}
for p,b in E:
    p=Polygon(p.exterior) if p.exterior.is_ccw else Polygon(list(p.exterior.coords)[::-1]); c=list(p.exterior.coords); z=p.centroid; inC=CENTRO.contains(z); fl=''; A=p.area; k=b.get('class') or ''
    for a,d in zip(c,c[1:]):
        l=math.dist(a,d)
        if l<.05: fl+='0'; continue
        nx,ny=(d[1]-a[1])/l,-(d[0]-a[0])/l; m=((a[0]+d[0])/2,(a[1]+d[1])/2); q=Point(m[0]+nx*.7,m[1]+ny*.7)
        if any(EP[j].contains(q) and EP[j] is not p for j in tr.query(q)): fl+='0'; continue
        f='1'
        an=math.degrees(math.atan2(d[1]-a[1],d[0]-a[0]))%180
        if l>5 and any(P.distance(Point(m))<7 and min(abs(an-t),180-abs(an-t))<14 for P,t in((PW,53.5),(PE,61.2))) and ((PW.distance(q)<PW.distance(Point(m)) ) or Point(-50,-35).distance(q)<Point(-50,-35).distance(Point(m))): f='3'
        elif l>2.2:
            r=LineString([q,(m[0]+nx*(13 if inC else 20),m[1]+ny*(13 if inC else 20))])
            if any(carr[j]['l'].intersects(r) for j in trs.query(r)): f='2'
        fl+=f
    mr=p.minimum_rotated_rectangle; h=b.get('height'); sp=NOMI.get(n(b),'')
    if k=='train_station' and n(b): sp='stazione'
    t='chiesa' if k in('church','cathedral','chapel') or sp=='duomo' else 'industria' if k in('industrial','warehouse') or (A>900 and not inC and k!='apartments') else 'tetto' if k=='roof' else 'garage' if A<42 else 'centro' if inC else 'palazzina' if k=='apartments' or A>330 else 'casa'
    r=R(); H={'chiesa':13,'industria':7,'tetto':4,'garage':2.8,'centro':8+r*5.5 if A>70 else 6+r*2,'palazzina':10+r*7,'casa':6.4+r*2.2}[t]
    if h and h>3.2 and t not in('garage','tetto'): H=max(h,{'centro':7,'chiesa':9}.get(t,3.2))
    gr.append([{'centro':'v','chiesa':'d'}.get(t,t[0]),dm(H),ring(c),fl,sp,[[dm(v) for v in cc] for cc in list(mr.exterior.coords)[:3]] if t in('casa','garage','chiesa','industria') and A/mr.area>.92 else 0])
print('tipi',{t:sum(1 for x in gr if x[0]==t) for t in 'dcitgvp'})
# --- alberi, arredo
al=[]; I=L('infrastructure'); lib=lambda x,y,d:not any(EP[j].distance(Point(x,y))<d for j in tr.query(Point(x,y).buffer(d)))
ostA=unary_union([strA,strC,park]).buffer(.5); prepare(ostA); pav=unary_union([acqua,campi,viali,rot]).buffer(.6); prepare(pav); prepare(strA); prepare(park); prepare(vicE)
for o in L('land'):
    q=g(o); k=o.get('class')
    if k=='tree' and q.geom_type=='Point': al.append((q.x,q.y,0))
    elif k=='tree_row' and 'Line' in q.geom_type: al+=[(v.x,v.y,1) for v in(q.interpolate(d) for d in np.arange(2,q.length,8.5))]
    elif k in('wood','forest','scrub') and 'Polygon' in q.geom_type:
        x0,y0,x1,y1=q.bounds
        for _ in range(min(700,int(q.area/(38 if k!='scrub' else 60)))):
            v=Point(x0+R()*(x1-x0),y0+R()*(y1-y0))
            if q.contains(v): al.append((v.x,v.y,2 if k!='scrub' else 4))
bucci=[g(u) for u in U if n(u)=='Parco Roberto Bucci'][0]
for p in polys(parchi):
    x0,y0,x1,y1=p.bounds
    for _ in range(min(260,int(p.area/(150 if bucci.contains(p.centroid) or p.area>4000 else 190)))):
        v=Point(x0+R()*(x1-x0),y0+R()*(y1-y0))
        if p.contains(v) and not pav.contains(v): al.append((v.x,v.y,int(R()*3)))
# alberi lungo i viali (fila sul marciapiede) e nei giardini delle case
print('tempo1',round(time.time()-t0),flush=True)
for s in S:
    if s['n'] and s['n'].startswith(('Viale','Via Oberdan')) and not centro(s) and s['c'] in('primary','secondary','tertiary','residential','unclassified'):
        for d in np.arange(6,s['l'].length-4,9):
            a,b=s['l'].interpolate(d),s['l'].interpolate(d+.5); u=math.atan2(b.y-a.y,b.x-a.x)+math.pi/2
            for q in(-1,1): al.append((a.x+math.cos(u)*(s['w']/2+1.35)*q,a.y+math.sin(u)*(s['w']/2+1.35)*q,3))
for e,(p,b) in zip(gr,E):
    if e[0] in'cp' and R()<.75:
        for _ in range(1+(e[0]=='p')):
            a=R()*6.28; d=math.sqrt(p.area)/2+4+R()*4; al.append((p.centroid.x+math.cos(a)*d,p.centroid.y+math.sin(a)*d,int(5+R()*3)))
ok=[]; gri={}
for x,y,k in al:
    if not LIM.contains(Point(x,y)) or ostA.contains(Point(x,y)) or not lib(x,y,1.6 if k!=3 else 1.2): continue
    c=(int(x//4),int(y//4)); m=3.4
    if any(math.dist((x,y),q)<m for i in(-1,0,1) for j in(-1,0,1) for q in gri.get((c[0]+i,c[1]+j),[])): continue
    gri.setdefault(c,[]).append((x,y)); ok.append([dm(x),dm(y),k])
print('alberi',len(ok))
tl=STRtree([s['l'] for s in S]); og=[]  # oggetti [tipo,x,y,angolo gradi]
print('tempo',round(time.time()-t0),flush=True)
def vicina(x,y,f=lambda s:s['c'] in AUTO+('pedestrian',)):
    m=(99,None)
    for j in tl.query(Point(x,y).buffer(25)):
        if f(S[j]): m=min(m,(S[j]['l'].distance(Point(x,y)),j))
    if m[1] is None: return 0,None
    l=S[m[1]]['l']; d=l.project(Point(x,y)); a,b=l.interpolate(max(0,d-.4)),l.interpolate(d+.4); return math.degrees(math.atan2(b.y-a.y,b.x-a.x)),S[m[1]]
TO={'street_lamp':'lampione','bench':'panchina','waste_basket':'cestino','recycling':'cassonetto','waste_disposal':'cassonetto','bus_stop':'bus','bicycle_parking':'bici','drinking_water':'fontanella','traffic_signals':'semaforo','crossing':'strisce'}; lam=[]
for i in I:
    k=TO.get(i.get('class')); q=g(i).centroid
    if not k or not LIM.contains(q): continue
    a,s=vicina(q.x,q.y)
    if k=='strisce' and (not s or centro(s) or s['c']=='service'): continue
    if k=='lampione': lam.append((q.x,q.y))
    if k!='strisce' and not lib(q.x,q.y,.3): continue
    og.append([k,dm(q.x),dm(q.y),round(a)]+([dm(s['w'])] if k=='strisce' else []))
gl={}; [gl.setdefault((int(x//18),int(y//18)),1) for x,y in lam]
for s in S:
    if s['c'] not in AUTO+('pedestrian',) or s['s'] is not None or s['l'].length<16: continue
    for d in np.arange(9,s['l'].length,24 if centro(s) else 30):
        a,b=s['l'].interpolate(d),s['l'].interpolate(d+.5); u=math.atan2(b.y-a.y,b.x-a.x)+math.pi/2; w=(3.7 if centro(s) else s['w']/2+.5); x,y=a.x+math.cos(u)*w,a.y+math.sin(u)*w; c=(int(x//18),int(y//18))
        if c in gl or not lib(x,y,.35) or strA.contains(Point(x,y)): continue
        gl[c]=1; og.append(['lanterna' if centro(s) else 'lampione',dm(x),dm(y),round(math.degrees(u))+180])
print('oggetti fatti',round(time.time()-t0),flush=True)
# auto parcheggiate
nodi=STRtree([Point(s['l'].coords[k]) for s in S if s['c'] in AUTO for k in(0,-1)]); auto=[]; stc=STRtree([Point(o[1]/10,o[2]/10) for o in og if o[0]=='strisce'])
for s in S:
    if s['c'] in('residential','unclassified') and s['n'] and s['s'] is None and not centro(s) and vicE.contains(s['l'].centroid):
        for d in np.arange(8,s['l'].length-7,6.1):
            if R()>.07: continue   # poche auto lungo le strade (richiesta) ; quelle dei parcheggi restano
            a,b=s['l'].interpolate(d),s['l'].interpolate(d+.5); q=Point(a.x,a.y)
            if len(nodi.query(q.buffer(9),'intersects'))or len(stc.query(q.buffer(6),'intersects')): continue
            t=math.atan2(b.y-a.y,b.x-a.x); u=t+math.pi/2; lato=1 if hash((s['n'],int(d//60)))%2 else -1; x,y=a.x+math.cos(u)*(s['w']/2-.95)*lato,a.y+math.sin(u)*(s['w']/2-.95)*lato
            if lib(x,y,1.3): auto.append([dm(x),dm(y),round(math.degrees(t))+(180 if lato>0 else 0)])
    if s['s']=='parking_aisle':
        for d in np.arange(2,s['l'].length-1,2.75):
            for lato in(-1,1):
                if R()>.5: continue
                a,b=s['l'].interpolate(d),s['l'].interpolate(d+.5); t=math.atan2(b.y-a.y,b.x-a.x); u=t+math.pi/2; x,y=a.x+math.cos(u)*5.3*lato,a.y+math.sin(u)*5.3*lato
                if park.contains(Point(x,y)) and lib(x,y,2.4): auto.append([dm(x),dm(y),round(math.degrees(u))+(180 if R()<.3 else 0)])
ga={}; aa=[]
for a in auto:
    c=(a[0]//25,a[1]//25)
    if any(math.dist(a[:2],q[:2])<24 for i in(-1,0,1) for j in(-1,0,1) for q in ga.get((c[0]+i,c[1]+j),[])): continue
    ga.setdefault(c,[]).append(a); aa.append(a)
print('auto',len(aa),'oggetti',{k:sum(1 for o in og if o[0]==k) for k in {o[0] for o in og}})
# recinzioni dei giardini: bordo esterno dei marciapiedi
rec=[]; ost=[strA,park.buffer(1),viali.buffer(1),parchi.buffer(.5),acqua,pavC,strC,CENTRO]+[s['l'].buffer(2.6) for s in S if s['c'] in('service','footway','path','cycleway','track')]+[p.buffer(1.1,quad_segs=1) for p in EP]
sp=lambda q:[p for p in polys(q)]; oo=[p for o in ost for p in polys(o)]; tro=STRtree(oo); est=marc.union(strA).buffer(.15,quad_segs=2)
for p in polys(est):
    for c in [p.exterior]+list(p.interiors):
        c=c.simplify(.3); x0,y0,x1,y1=c.bounds
        for i in range(math.floor(x0/90),math.floor(x1/90)+1):
            for j in range(math.floor(y0/90),math.floor(y1/90)+1):
                bx=box(i*90,j*90,i*90+90,j*90+90); l=c.intersection(bx)
                if l.is_empty: continue
                v=[oo[k] for k in tro.query(bx,'intersects')]; l=l.difference(unary_union([q.intersection(bx) for q in v])) if v else l
                from shapely.ops import linemerge
                if l.geom_type=='MultiLineString': l=linemerge(l)
                for m in (l.geoms if hasattr(l,'geoms') else [l]):
                    if m.geom_type!='LineString' or m.length<3 or not vicE.intersects(m): continue
                    d=0
                    while d<m.length-2.5:   # tratti con cancelli
                        f=min(m.length,d+9+R()*14); k=[m.interpolate(t) for t in(list(np.arange(d,f,3.0))+[f])]; q=LineString([(t.x,t.y) for t in k]).simplify(.1); rec.append([int(R()*4)]+[dm(t) for t2 in q.coords for t in t2]); d=f+(3.2 if R()<.8 else 0)
print('recinzioni',len(rec),flush=True)
vie=sorted({s['n'] for s in S if s['n']}); iv={v:i for i,v in enumerate(vie)}; CL=['primary','secondary','tertiary','residential','unclassified','living_street','service','pedestrian','footway','path','cycleway','track','steps','unknown','motorway','rail']
st=[[CL.index(s['c']),iv.get(s['n'],-1),dm(s['w']*(.76 if s['c'] in AUTO and centro(s) else 1)),1 if s['p'] else 0]+[dm(v) for c in s['l'].coords for v in c] for s in S]
import unicodedata
norm=lambda t:''.join(c for c in unicodedata.normalize('NFD',t.lower().replace("' ","'")) if c.isalnum()); pv={norm(v):i for i,v in enumerate(vie)}; ci=[]; ex=[]
for a in L('address'):
    q=g(a)
    if not LIM.contains(q) or not a.get('street'): continue
    k=norm(a['street']); i=pv.get(k)
    if i is None:
        w=[j for m,j in pv.items() if m.endswith(k[-9:]) and m[:3]==k[:3]] if len(k)>9 else []; i=w[0] if len(w)==1 else None
    if i is None: k2=a['street'].title(); i=pv.setdefault(k,len(vie)+len(ex)); ex.append(k2) if i==len(vie)+len(ex) else None
    ci.append([dm(q.x),dm(q.y),i,a['number']])
print('indirizzi',len(ci),'vie aggiunte',len(ex))
lu=[[n(u),dm(g(u).centroid.x),dm(g(u).centroid.y)] for u in U if n(u) and u.get('class') in('park','stadium','garden','hospital') and LIM.contains(g(u).centroid)]+[[n(b),dm(p.centroid.x),dm(p.centroid.y)] for p,b in E if n(b) and any(w in n(b) for w in('Chiesa','Cattedrale','Palazzo','Torre','Museo','Faenza'))]
json.dump(dict(vie=vie+ex,suolo=suolo,case=gr,alberi=ok,oggetti=og,auto=aa,recinti=rec,strade=st,civici=ci,luoghi=lu),open(OUT,'w'),ensure_ascii=False,separators=(',',':'))
