# uso: audio_mot.py tempi.json cartella_voci uscita.wav   (musica motivazionale + effetti)
import json,wave,sys,numpy as np
TJ,V,O=sys.argv[1:]; J=json.load(open(TJ)); L=J['L']; T=J['fine']; sr=44100; n=int(sr*T); r=np.random.default_rng(5)
tt=lambda d:np.arange(int(sr*d))/sr
mu=np.zeros(n+sr*6); fx=np.zeros(n+sr*6); v=np.zeros(n+sr*6)
def add(b,t,s,g=1):
    i=max(0,int(t*sr)); s=s[:max(0,len(b)-i)]; b[i:i+len(s)]+=s*g
lp=lambda s,k:np.convolve(s,np.ones(k)/k,'same')
bpm=140; b=60/bpm; op=W0=L[9]['t']; svolta=L[3]['t']; calma=L[7]['t']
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
    if t0>=svolta-1.8 or False:
        for s in(0,1.5,3): add(mu,t0+s*b,bass(hz(c[0]-24),b*1.2),.22*q)
    for s in range(16):
        ts=t0+s*b/2/2*1
        if s%2==0 or t0>svolta: add(mu,ts,pl(hz(c[[0,1,2,1][s%4]]+12+(12 if s%8>5 else 0))),.09*q)
    if True:
        if t0>L[3]['t']-.5 and not calma-.5<t0<op-3:
            for s in range(4):
                add(mu,t0+s*b,kick,.5*q)
                if s%2 and t0>svolta-2: add(mu,t0+s*b,clap(),.09*q)
    t0+=4*b; bar+=1
add(fx,0,boom(),.8)
def crack(d=.5): t=tt(d); x=r.standard_normal(len(t))*(r.random(len(t))>.985)*4; return lp(x,3)*np.exp(-t*5)+lp(r.standard_normal(len(t)),6)*np.exp(-t*18)
def passo(): t=tt(.12); return lp(r.standard_normal(len(t)),14)*np.exp(-t*40)*2
W=lambda i,k:L[i]['p'][k][1]
def mare(d): # onde del mare
    t=tt(d); s=lp(r.standard_normal(len(t)),12); return s*(.55+.45*np.sin(2*np.pi*t/3.4-1.2))*np.minimum(1,t*4)*np.minimum(1,(d-t)/.6)
def schianto(d=3): t=tt(d); return lp(r.standard_normal(len(t)),5)*np.exp(-t*1.5)*np.minimum(1,t*30)*1.6
add(fx,0,mare(L[3]['t']),1.0); add(fx,calma,mare(T-calma),.45)
def salita(e,d,g):
    t=tt(d); add(fx,e-d,(np.sin(2*np.pi*(90*t+90*t*t/d))+2*lp(r.standard_normal(len(t)),6))*(t/d)**3,g)
A=W(2,6); salita(A,2.4,.3); add(fx,A,boom(),1.2); add(fx,A,schianto(),.9); add(fx,W(2,7),boom(),.9)
for i in(3,4,5,6): add(fx,L[i]['t']-.02,boom(),.9); add(fx,L[i]['t']-.25,whoosh(.4),.25)
add(fx,W(3,4),boom(),.7); add(fx,W(4,5),boom(),.7); salita(W(6,7),1.6,.2); add(fx,W(6,7),boom(),1.2); add(fx,W(6,7),schianto(2),.7)
for i in(7,8,10): add(fx,L[i]['t']-.2,whoosh(.4),.15)
A=W(9,6); salita(A,3,.3); add(fx,A,boom(),1.3); add(fx,A,schianto(),1.0); add(fx,W(9,7),boom(),.6)
add(fx,W(10,1),clink(700),.2); add(fx,W(10,4),clink(1400),.3); add(fx,W(10,5),boom(),.8)
for i,l in enumerate(L):
    if not l['x']: continue
    q=wave.open(f'{V}/v{i:02d}.wav'); add(v,l['t'],np.frombuffer(q.readframes(q.getnframes()),'<i2')/32768)
k=int(.15*sr); e=np.minimum(1,2*np.convolve((abs(v)>.02).astype(float),np.ones(k)/k,'same'))
mu=np.tanh(mu*1.2); y=np.tanh(mu*.55*(1-.62*e)+fx*.8*(1-.35*e)+v*1.55)[:n]; y[-int(.8*sr):]*=np.linspace(1,0,int(.8*sr)); y*=.89/abs(y).max()
q=wave.open(O,'wb'); q.setparams((1,2,sr,0,'NONE','')); q.writeframes((y*32767).astype('<i2').tobytes()); q.close()
