# uso: audio_mot.py tempi.json cartella_voci uscita.wav   (musica motivazionale + effetti)
import json,wave,sys,numpy as np
TJ,V,O=sys.argv[1:]; J=json.load(open(TJ)); L=J['L']; T=J['fine']; sr=44100; n=int(sr*T); r=np.random.default_rng(5)
tt=lambda d:np.arange(int(sr*d))/sr
mu=np.zeros(n+sr*6); fx=np.zeros(n+sr*6); v=np.zeros(n+sr*6)
def add(b,t,s,g=1):
    i=max(0,int(t*sr)); s=s[:max(0,len(b)-i)]; b[i:i+len(s)]+=s*g
lp=lambda s,k:np.convolve(s,np.ones(k)/k,'same')
bpm=140; b=60/bpm; op=W0=L[16]['t']; svolta=L[9]['t']
CH=[(50,53,57),(46,50,53),(43,50,58),(45,52,61)]; hz=lambda m:440*2**((m-69)/12)
def pad(f,d):
    t=tt(d); e=np.minimum(1,t/.5)*np.minimum(1,(d-t)/.5); return sum(np.sin(2*np.pi*f*q*t+k)/(h**1.4) for h in(1,2,3,4) for k,q in((0,h),(1,h*1.004),(2,h*.996)))*e/6
def bass(f,d):
    t=tt(d); return np.tanh(3*(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)))*np.exp(-t*2.2)*np.minimum(1,t*200)
def pl(f):
    t=tt(.5); return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.25*np.sin(6*np.pi*f*t))*np.exp(-t*8)*np.minimum(1,t*300)
kick=(lambda t:np.sin(2*np.pi*(46*t+8*(1-np.exp(-t*30))))*np.exp(-t*9))(tt(.4))
def clap(): t=tt(.2); return np.diff(r.standard_normal(len(t)+1))*np.exp(-t*24)
def clink(f): t=tt(.7); return sum(np.sin(2*np.pi*f*q*t)*np.exp(-t*(9+3*q)) for q in(1,1.47,2.09,2.76,3.4))/4*np.minimum(1,t*900)
def whoosh(d=.5): t=tt(d); return lp(r.standard_normal(len(t)),9)*np.sin(np.pi*t/d)**2
def boom(): t=tt(2.5); return np.sin(2*np.pi*(34*t+6*(1-np.exp(-t*9))))*np.exp(-t*2)
bar=0; t0=0
while t0<T:
    c=CH[bar%4]; q=np.interp(t0,[0,svolta-.1,svolta,op],[.45,.55,.85,1.2])
    for m in c: add(mu,t0,pad(hz(m),4*b+.5),.10*q)
    add(mu,t0,pad(hz(c[0]-24+(12 if c[0]<50 else 0)),4*b+.3),.2*q)
    if t0>=svolta-1.8 or L[4]['t']<t0<L[7]['t']:
        for s in(0,1.5,3): add(mu,t0+s*b,bass(hz(c[0]-24),b*1.2),.22*q)
    for s in range(16):
        ts=t0+s*b/2/2*1
        if s%2==0 or t0>svolta: add(mu,ts,pl(hz(c[[0,1,2,1][s%4]]+12+(12 if s%8>5 else 0))),.09*q)
    if True:
        if t0>L[2]['t']-2:
            for s in range(4):
                add(mu,t0+s*b,kick,.5*q)
                if s%2 and t0>svolta-2: add(mu,t0+s*b,clap(),.09*q)
    t0+=4*b; bar+=1
add(fx,0,boom(),.8)
def crack(d=.5): t=tt(d); x=r.standard_normal(len(t))*(r.random(len(t))>.985)*4; return lp(x,3)*np.exp(-t*5)+lp(r.standard_normal(len(t)),6)*np.exp(-t*18)
def passo(): t=tt(.12); return lp(r.standard_normal(len(t)),14)*np.exp(-t*40)*2
W=lambda i,k:L[i]['p'][k][1]
for i,l in enumerate(L):
    if not l['x']: continue
    if i: add(fx,l['t']-.2,whoosh(.4),.15)
    if i in(1,2,7,9,10,11,12): add(fx,l['t'],boom(),.4)
    if i==3:
        for k in range(8): add(fx,l['t']+k*.36,passo(),.3)
    if i==4: add(fx,W(4,3),boom(),.6)
    if i==5: add(fx,W(5,-1),crack(),.7)
    if i in(6,16): add(fx,l['t'],crack(1.2),1.0); add(fx,l['t'],boom(),1.1)
    if i==8:
        for k in range(7): add(fx,l['t']+.17+k*.349,boom()[:int(sr*.3)],.35)
    if i==10: add(fx,W(10,5),clink(1400),.2)
    if i==13: add(fx,l['t']-.02,boom(),1.2)
    if i==15:
        for k in range(30): add(fx,W(15,5)+k*(l['t']+l['d']-W(15,5))/30,clink(900+k*50)[:int(sr*.09)],.07)
        add(fx,l['t']+l['d'],boom(),.7)
for A in(6,16):
    e=L[A]['t']; d=1.6; t=tt(d); add(fx,e-d,(np.sin(2*np.pi*(120*t+110*t*t/d))+lp(r.standard_normal(len(t)),4))*(t/d)**3,.2)
add(fx,W(17,4),boom(),1.2); add(fx,W(17,4),crack(.8),.6)
for i,l in enumerate(L):
    if not l['x']: continue
    q=wave.open(f'{V}/v{i:02d}.wav'); add(v,l['t'],np.frombuffer(q.readframes(q.getnframes()),'<i2')/32768)
k=int(.15*sr); e=np.minimum(1,2*np.convolve((abs(v)>.02).astype(float),np.ones(k)/k,'same'))
mu=np.tanh(mu*1.2); y=np.tanh(mu*.55*(1-.62*e)+fx*.8*(1-.35*e)+v*1.55)[:n]; y[-int(.8*sr):]*=np.linspace(1,0,int(.8*sr)); y*=.89/abs(y).max()
q=wave.open(O,'wb'); q.setparams((1,2,sr,0,'NONE','')); q.writeframes((y*32767).astype('<i2').tobytes()); q.close()
