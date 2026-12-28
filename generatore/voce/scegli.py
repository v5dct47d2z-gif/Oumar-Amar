# uso: scegli.py whisper episodio.json cartella_prese cartella_uscita  -> prese migliori + tempi.json
import os,sys,json,re,subprocess,difflib,wave,numpy as np
from faster_whisper import WhisperModel
import glob
W,EP,T,O=sys.argv[1:]; L=json.load(open(EP)); sr=44100
def ld(p,r): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ar',str(r),'-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'<f4')
m=WhisperModel(W,device='cpu',compute_type='int8',cpu_threads=2)
nz=lambda s:re.sub(r'[^a-zàèéìòù ]','',s.lower().replace("'",' ').replace('’',' ')).split()
def rev(x,d,g):
    r=np.random.default_rng(2); n=int(sr*d); h=r.standard_normal(n)*np.exp(-np.arange(n)/sr*5/d); h/=np.sqrt((h**2).sum()); h[:200]=0
    y=np.pad(x,(0,n)); return y+g*np.fft.irfft(np.fft.rfft(y,2*len(y))*np.fft.rfft(h,2*len(y)))[:len(y)]
def band(x,a,b):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/sr); return np.fft.irfft(X/(1+(a/np.maximum(f,1))**6)**.5/(1+(f/b)**6)**.5,len(x))
def sussurro(x,g=.85): # vero sussurro: stessa bocca (LPC), ma aria al posto delle corde vocali; nessuna eco
    n=1024; h=n//4; w=np.hanning(n); r=np.random.default_rng(6); x=np.pad(x,(n,n)); y=np.zeros(len(x)); z=np.zeros(len(x)); P=44; k=np.arange(P)
    e=np.append(x[0],x[1:]-.95*x[:-1])
    for a in range(0,len(x)-n,h):
        f=e[a:a+n]*w; c=np.fft.irfft(abs(np.fft.rfft(f,2*n))**2)[:P+1]; z[a:a+n]+=w*w
        if c[0]<1e-7: continue
        c[0]*=1.001; b=np.linalg.solve(c[abs(k[:,None]-k)],c[1:]); H=np.sqrt(max(c[0]-b@c[1:],1e-12))/abs(np.fft.rfft(np.r_[1,-b],n))
        q=np.fft.irfft(np.fft.rfft(r.standard_normal(n))*H/np.sqrt(n),n); y[a:a+n]+=q*w*np.sqrt((f*f).mean()/((q*w)**2).mean())
    y/=np.maximum(z,.1); y=band(y,350,9000)
    y=y[n:-n]; x=x[n:-n]; return g*y/np.sqrt((y*y).mean())*np.sqrt((x*x).mean())+(1-g)*x
slow=lambda x,k:np.interp(np.arange(0,len(x)-1,k),np.arange(len(x)),x)
def mic(y): # voce vicina al microfono; leggera, per lasciare il timbro scelto dall'utente (MIC=forte: vecchio effetto del coach)
    if os.environ.get('MIC')!='forte':
        y=y+.25*band(y,70,180); y=y/abs(y).max(); n=int(sr*.02); e=np.sqrt(np.convolve(y*y,np.ones(n)/n,'same'))+1e-4; y=y*np.minimum(2.5,(e/.12)**-.35); return np.tanh(y/abs(y).max()*1.2)
    y=y+.55*band(y,70,230)+.35*band(y,2500,6000); y=y/abs(y).max(); n=int(sr*.012)
    e=np.sqrt(np.convolve(y*y,np.ones(n)/n,'same'))+1e-4; y=y*np.minimum(6,(e/.12)**-.55); return rev(np.tanh(y/abs(y).max()*2.6),.22,.06)
PR=json.load(open(os.environ['PRON'])) if os.environ.get('PRON') else {} # punteggi di pronuncia.py
t=.12
for i,l in enumerate(L):
    if l['x']:
        best=None
        for k in range(len(glob.glob(f'{T}/{i:02d}_*.wav'))):
            p=f'{T}/{i:02d}_{k}.wav'; x=ld(p,16000); s=list(m.transcribe(x,language='it',beam_size=3)[0]); tx=' '.join(z.text for z in s)
            f=[]
            for q in range(0,len(x)-1024,512):
                w=x[q:q+1024]
                if (w**2).mean()**.5<.02: continue
                c=np.correlate(w,w,'full')[1023:]; j=32+c[32:260].argmax()
                if c[j]>.5*c[0]: f.append(16000/j)
            e=np.where(abs(x)>.03)[0]; d=(e[-1]-e[0])/16000; exp=len(l['x'])*.075+.35
            sc=difflib.SequenceMatcher(None,nz(l['x']),nz(tx)).ratio()*3+np.mean([z.avg_logprob for z in s] or [-3])*.6-abs(np.log(np.median(f or [100])/(140 if l['w'] in 'LD' else float(l.get('f0') or os.environ.get('F0N',122)) if l['w']=='N' else 190 if l['w']=='M' else 262)))*.8-max(0,d/exp-1.6)*2
            sc+=4*PR.get(p.split('/')[-1],0)
            if not best or sc>best[0]: best=(sc,k,tx,p)
        y=ld(best[3],sr); e=np.where(abs(y)>.02)[0]; y=y[max(0,e[0]-900):e[-1]+3000].copy(); y[-1500:]*=np.linspace(1,0,1500)
        w=l['w']
        if w=='X': y=slow(y,.87)
        if w=='Z': y=slow(y,.96)
        l['d']=round(len(y)/sr,3)
        # NESSUNA ECO sulle voci (richiesta dell'utente): X lenta, Z sussurrata, P ovattata dietro la porta, L al telefono, D distorta
        y={'X':lambda y:y,'M':lambda y:.45*y+band(y,60,1300),'Z':sussurro,'P':lambda y:band(y,60,900),'L':lambda y:np.tanh(band(y,320,3200)*2.2),'D':lambda y:np.tanh(band(slow(y,.88),220,3000)*2.5)}.get(w,lambda y:mic(y) if w=='N' else y)(y)
        a=abs(y)>.03; y=np.tanh(y/np.sqrt((y[a]**2).mean())*.17*1.3)/1.3
        q=wave.open(f'{O}/v{i:02d}.wav','wb'); q.setparams((1,2,sr,0,'NONE','')); q.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes()); q.close()
        print(i,w,f"t {t:.1f} d {l['d']:.2f} presa {best[1]}",l['x'],'=>',best[2])
    l['t']=round(t,3); t+=l['d']+l['gap']
json.dump({'fine':round(t,2),'L':L},open(O+'/tempi.json','w'),ensure_ascii=False); print('durata',t)
