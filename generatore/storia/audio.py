import numpy as np, wave, sys
sr=44100; T=65.5; n=int(sr*T); x=np.zeros(n+sr*4); r=np.random.default_rng(3)
tt=lambda d: np.arange(int(sr*d))/sr
def add(t,s,g=1): i=int(t*sr); x[i:i+len(s)]+=s*g
def lp(s,k): return np.convolve(s,np.ones(k)/k,'same')
def pop(f): t=tt(.13); return np.sin(2*np.pi*(f*t+500*t*t))*np.exp(-t*30)*np.minimum(1,t*400)
def buzz():
    t=tt(.75); return np.sign(np.sin(2*np.pi*150*t))*((t%.4)<.28)*.5+np.sin(2*np.pi*75*t)*((t%.4)<.28)
def knock():
    t=tt(.35); return np.sin(2*np.pi*(85*t+3*(1-np.exp(-t*40))))*np.exp(-t*20)+lp(r.standard_normal(len(t)),18)*np.exp(-t*45)*2
def boom():
    t=tt(3); return np.sin(2*np.pi*(32*t+6*(1-np.exp(-t*9))))*np.exp(-t*1.7)+lp(r.standard_normal(len(t)),30)*np.exp(-t*5)*2
def heart():
    t=tt(.25); s=np.sin(2*np.pi*58*t)*np.exp(-t*22)*np.minimum(1,t*200); o=np.zeros(int(sr*.6)); o[:len(s)]+=s; k=int(.22*sr); o[k:k+len(s)]+=s*.7; return o
def ring():
    t=tt(1.0); return np.sin(2*np.pi*425*t)*np.minimum(1,np.minimum(t,1-t)*60)
t=tt(61.3); g=np.interp(t,[0,3,34,58,61.3],[.35,.45,.7,1,1.2])
x[:len(t)]+=(np.sin(2*np.pi*55*t)+np.sin(2*np.pi*55.7*t)+.6*np.sin(2*np.pi*82.6*t+2*np.sin(.7*t))+.35*np.sin(2*np.pi*116.5*t)*(.5+.5*np.sin(.5*t)))*g*.085
x[:len(t)]+=lp(r.standard_normal(len(t)),60)*g*.12
def riser(a,b,G):
    t=tt(b-a); u=t/(b-a); add(a,(np.sin(2*np.pi*(180*t+260*t*u))+np.sin(2*np.pi*(191*t+275*t*u))+lp(r.standard_normal(len(t)),5))*u**2.5,G)
add(0,boom(),.5); add(.35,buzz(),.17)
for a in (6.2,7.6,11.6,19,21,34.2,48,54,56.3): add(a,pop(420),.34)
for a in (4.6,9.4,17,23.2,28.2,30.2,32,41.2,46.2,50.2): add(a,pop(760),.24)
for a in (14.2,42.8): add(a,buzz(),.2)
add(25.1,ring(),.12); add(26.4,ring()[:int(sr*.75)],.12)
add(21,boom(),.35); add(34.2,boom(),.4)
for a in (38.6,39.05,39.5): add(a,knock(),1.0)
h=30.2
while h<60.4:
    if not 24<h<28: add(h,heart(),np.interp(h,[30,60],[.35,.75]))
    h+=np.interp(h,[30,60],[1.2,.62])
riser(34.5,38.5,.07); riser(55,61.2,.2); add(60.2,(lambda t:lp(np.sin(2*np.pi*(70+40*np.sin(9*t))*t)*r.standard_normal(len(t)),8))(tt(1)),.5)
add(61.2,boom(),1.1)
x=x[:n]; x[-sr:]*=np.linspace(1,0,sr); x=np.tanh(x*1.5); x*=.88/abs(x).max()
w=wave.open(sys.argv[1],'wb'); w.setparams((1,2,sr,0,'NONE','')); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
