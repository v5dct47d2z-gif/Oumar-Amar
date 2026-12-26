import json,wave,sys,numpy as np
L,A,O=sys.argv[1:]; sr=44100
def rd(p):
    q=wave.open(p); return np.frombuffer(q.readframes(q.getnframes()),'<i2')/32768
def wr(p,x):
    q=wave.open(p,'wb'); q.setparams((1,2,sr,0,'NONE','')); q.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes()); q.close()
def band(x,a,b):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/sr); return np.fft.irfft(X/(1+(a/np.maximum(f,1))**6)**.5/(1+(f/b)**6)**.5,len(x))
def slow(x,k): return np.interp(np.arange(0,len(x)-1,k),np.arange(len(x)),x)
def rev(x,d,g):
    r=np.random.default_rng(2); n=int(sr*d); h=r.standard_normal(n)*np.exp(-np.arange(n)/sr*5/d); h/=np.sqrt((h**2).sum()); h[:200]=0
    y=np.pad(x,(0,n)); w=np.fft.irfft(np.fft.rfft(y,2*len(y))*np.fft.rfft(h,2*len(y)))[:len(y)]; return y+g*w
m=rd(A); v=np.zeros(len(m)+sr*3); J=json.load(open(L+'/lines.json')); prev=0
for i,l in enumerate(J):
    x=rd(f'{L}/{i:02d}.wav')
    if l['w']=='X': x=slow(x,.87); x=rev(x,.9,.45)
    elif l['w']=='L': x=np.tanh(band(x,320,3200)*2.2)
    elif l['w']=='D': x=slow(x,.88); x=rev(np.tanh(band(x,220,3000)*2.5),.7,.4)
    else: x=rev(x,.35,.16)
    a=abs(x)>.03; x=x/np.sqrt((x[a]**2).mean())*.17; x=np.tanh(x*1.3)/1.3
    k=int(l['t']*sr); v[k:k+len(x)]+=x; wr(f'{L}/fx{i:02d}.wav',x)
    e=l['t']+np.where(a)[0][-1]/sr; nx=J[i+1]['t'] if i+1<len(J) else 65.5
    print(f"{l['t']:5} fine {e:5.2f} prossima {nx}",'TROPPO LUNGA' if e>nx else '')
v=v[:len(m)]; n=int(.12*sr); env=np.convolve((abs(v)>.02).astype(float),np.ones(n)/n,'same'); env=np.minimum(1,env*2)
x=m*.8*(1-.6*env)+v*1.5; x=np.tanh(x); x*=.89/abs(x).max(); wr(O,x)
