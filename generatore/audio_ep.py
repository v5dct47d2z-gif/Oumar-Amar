# uso: audio_ep.py tempi.json cartella_voci uscita.wav
import json,wave,sys,os,numpy as np
TJ,V,O=sys.argv[1:]; J=json.load(open(TJ)); L=J['L']; T=J['fine']; sr=44100; n=int(sr*T); x=np.zeros(n+sr*5); r=np.random.default_rng(4)
tt=lambda d:np.arange(int(sr*d))/sr
lp=lambda s,k:np.convolve(s,np.ones(k)/k,'same')
def add(t,s,g=1,b=None):
    b=x if b is None else b; i=int(t*sr); s=s[:max(0,len(b)-i)]; b[i:i+len(s)]+=s*g
pop=lambda f:(lambda t:np.sin(2*np.pi*(f*t+500*t*t))*np.exp(-t*30)*np.minimum(1,t*400))(tt(.13))
knock=lambda:(lambda t:np.sin(2*np.pi*(85*t+3*(1-np.exp(-t*40))))*np.exp(-t*20)+lp(r.standard_normal(len(t)),18)*np.exp(-t*45)*2)(tt(.35))
boom=lambda:(lambda t:np.sin(2*np.pi*(32*t+6*(1-np.exp(-t*9))))*np.exp(-t*1.7)+lp(r.standard_normal(len(t)),30)*np.exp(-t*5)*2)(tt(3))
def heart():
    t=tt(.25); s=np.sin(2*np.pi*58*t)*np.exp(-t*22)*np.minimum(1,t*200); o=np.zeros(int(sr*.6)); o[:len(s)]+=s; k=int(.22*sr); o[k:k+len(s)]+=s*.7; return o
def riser(a,b,G):
    t=tt(b-a); u=t/(b-a); add(a,(np.sin(2*np.pi*(180*t+260*t*u/2))+np.sin(2*np.pi*(191*t+275*t*u/2))+lp(r.standard_normal(len(t)),5))*u**2.5,G)
smile=next((l for l in L if l['w']=='S'),None); cut=smile['t']+smile['d'] if smile else T-3
t=tt(cut); g=np.interp(t,[0,cut],[.55,1.15])
x[:len(t)]+=(np.sin(2*np.pi*55*t)+np.sin(2*np.pi*55.7*t)+.6*np.sin(2*np.pi*82.6*t+2*np.sin(.7*t))+.35*np.sin(2*np.pi*116.5*t)*(.5+.5*np.sin(.5*t)))*g*.085+lp(r.standard_normal(len(t)),60)*g*.12
mute=[]
for i,l in enumerate(L):
    if l['v']=='chat': add(l['t']-.03,pop(420 if l['w']=='X' else 760),.3)
    elif i and L[i-1]['v']!=l['v'] and l['v']!='end': add(l['t']-.05,boom(),.16)
    if l.get('k'): add(l['t'],boom(),.4)
    if l['w']=='K':
        for q in l.get('q',(.4,.85,1.3,2.5)): add(l['t']+q,knock(),1.0 if q<2 else 1.4)
    if l.get('colpi'):
        for q in l['colpi']: add(l['t']+q,knock(),.8)
    if l['v']=='mamma_chat' and len(l.get('p',[]))>4:
        for f,q in((880,0),(1174,.13)): add(l['p'][4][1]+q,(lambda t:np.sin(2*np.pi*f*t)*np.exp(-t*9)*np.minimum(1,t*300))(tt(.6)),.3)
    if l['v']=='auto':
        d=l['d']+l['gap']; s=lp(r.standard_normal(int(sr*d)),25)*np.minimum(1,np.minimum(tt(d)[:int(sr*d)]*6,(d-tt(d)[:int(sr*d)])*6)); add(l['t'],s,.9)
    if l['gap']>2 and l['v']!='end': mute.append((l['t']+l['d'],l['t']+l['d']+l['gap']))
def bp(s,a,b):
    X=np.fft.rfft(s); f=np.fft.rfftfreq(len(s),1/sr); return np.fft.irfft(X*np.exp(-((f-a)/b)**2),len(s))
def fiato(d,f): # respiro
    t=tt(d); s=r.standard_normal(len(t)); return (bp(s,f,350)+.5*bp(s,f*2.3,500))*np.sin(np.pi*(t/d)**.7)**2*7
if J.get('respiri'):
    for i,l in enumerate(L[:-1]):
        if l['w']=='G' and l['gap']>=.6 and l['v']!='chat':
            e=l['t']+l['d']; add(e+.05,fiato(.42,1500),.05)
            if l['gap']>1.2: add(e+.6,fiato(.6,950),.045)
    for l in L:
        if l.get('k') and l['t']>3: riser(l['t']-1.1,l['t'],.13)
add(0,boom(),.55)
h=1.5
while h<cut-.5:
    if not any(a<h<b for a,b in mute): add(h,heart(),np.interp(h,[0,cut],[.3,.75]))
    h+=np.interp(h,[0,cut],[1.15,.6])
for a,b in mute: x[int(a*sr):int(b*sr)]*=.25
if smile: riser(smile['t']-.8,cut,.22); x[int(cut*sr):]=0; add(cut,boom(),1.1)
m=x[:n]; m=np.tanh(m*1.5); m*=.85/abs(m).max(); v=np.zeros(n)
for i,l in enumerate(L):
    p=f'{V}/v{i:02d}.wav'
    if l['x']: q=wave.open(p); add(l['t'],np.frombuffer(q.readframes(q.getnframes()),'<i2')/32768,1,v)
k=int(.12*sr); e=np.minimum(1,2*np.convolve((abs(v)>.02).astype(float),np.ones(k)/k,'same'))
y=np.tanh(m*.8*(1-.6*e)+v*1.5); y[-sr//2:]*=np.linspace(1,0,sr//2); y*=.89/abs(y).max()
q=wave.open(O,'wb'); q.setparams((1,2,sr,0,'NONE','')); q.writeframes((y*32767).astype('<i2').tobytes()); q.close()
