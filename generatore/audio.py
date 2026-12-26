import numpy as np, wave
sr=44100; T=25.0; n=int(sr*T); x=np.zeros(n+sr*2); r=np.random.default_rng(1)
def add(t,s,g=1):
    i=int(t*sr); x[i:i+len(s)]+=s*g
def t_(d): return np.arange(int(sr*d))/sr
def kick():
    t=t_(.28); return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*13)
def hat():
    t=t_(.05); s=np.diff(r.standard_normal(len(t)+1)); return s*np.exp(-t*90)
def clap():
    t=t_(.16); return np.diff(r.standard_normal(len(t)+1))*np.exp(-t*28)
def tone(f,d,k):
    t=t_(d); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*k)*np.minimum(1,t*300)
def whoosh():
    t=t_(.45); s=np.convolve(r.standard_normal(len(t)),np.ones(12)/12,'same'); return s*np.sin(np.pi*t/.45)**2
b=.5; notes=[55,55,65.41,49]
for k in range(int(T/b)):
    t=k*b
    if t>24: break
    add(t,kick(),.55); add(t+.25,hat(),.08)
    if k%2: add(t,clap(),.10)
    f=notes[(k//4)%4]; add(t+.25,tone(f*2,.22,9),.22)
    if k%4 in(0,3): add(t,tone(f*8,.3,10),.05)
for q in range(3):
    s=2.4+6.4*q; add(s-.2,whoosh(),.7)
    add(s+.2,tone(523,.2,18),.3); add(s+.9,tone(659,.2,18),.3)
    for c in range(3): add(s+2.7+c,tone(880,.14,26),.45)
    add(s+5.7,tone(1318,.6,7),.4)
add(21.4,whoosh(),.7); add(21.6,tone(1046,.8,5),.3)
x=x[:n]; x[-sr:]*=np.linspace(1,0,sr); x=np.tanh(x*1.2); x*=.85/abs(x).max()
w=wave.open('a.wav','wb'); w.setparams((1,2,sr,0,'NONE','')); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
