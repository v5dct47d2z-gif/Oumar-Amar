# uso: vita-scelta.py testi.json wav rifare.json [fine]   -> controlla altezza e durata ; "fine" copia la presa migliore di ogni frase in _9.wav (quella usata da vita-monta.py)
import sys,json,os,glob,hashlib,shutil,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor
T=json.load(open(sys.argv[1])); W=sys.argv[2]; ID=lambda t:hashlib.md5(t.encode()).hexdigest()[:10]
MAX={'marco':200,'lorenzo':190,'rossi':160,'bruno':180,'g1':195,'g2':200,'a1':160,'a2':160,'v1':165,'elena':240,'d2':255,'giulia':280,'n1':270}   # altezza massima accettata (Hz)
def f0(f):
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-af','highpass=f=70,lowpass=f=1200','-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,'<f4'); H=np.hanning(1024); n=np.fft.irfft(abs(np.fft.rfft(H,4096))**2)[:1024]; o=[]; a=np.nonzero(abs(x)>.02)[0]
    for k in range(0,len(x)-1024,512):
        w=x[k:k+1024]-x[k:k+1024].mean()
        if (w**2).mean()**.5<.02: continue
        q=np.fft.irfft(abs(np.fft.rfft(w*H,4096))**2)[:1024]; q=q/q[0]/(n/n[0]+1e-3); p=[j for j in range(40,230) if q[j]>q[j-1] and q[j]>=q[j+1] and q[j]>.75]
        if p: M=max(q[j] for j in p); o.append(16000/next(j for j in p if q[j]>=.97*M))
    return (float(np.median(o)) if o else 999,(a[-1]-a[0])/16000 if len(a) else 0)
def male(v,t,h,d):   # 0 = va bene ; piu' alto = peggio
    c=len(t)/max(d,.1); return max(0,h/MAX.get(v,330)-1)+max(0,7/c-1)+max(0,c/23-1)
J=[(v,t,f) for v in T for t in T[v] for f in glob.glob(f'{W}/{ID(t)}_[1-8].wav')]
with ThreadPoolExecutor(3) as x: R=list(x.map(lambda j:f0(j[2]),J))
B={}
for (v,t,f),(h,d) in zip(J,R): B.setdefault((v,t),[]).append((male(v,t,h,d),h,round(d,1),f))
K={}
for (v,t),l in B.items():
    m=min(l)
    if len(sys.argv)>4: shutil.copy(m[3],f'{W}/{ID(t)}_9.wav')
    if m[0]>.03: K.setdefault(v,[]).append(t); print(v,round(m[1]),'Hz',m[2],'s',t[:60])
json.dump(K,open(sys.argv[3],'w'),ensure_ascii=False); print(len(B),'frasi,',sum(map(len,K.values())),'da rifare')
