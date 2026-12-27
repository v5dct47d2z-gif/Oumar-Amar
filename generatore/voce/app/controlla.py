# uso: controlla.py modello_wav2vec testi.json prese rapporto.json   (altezza, durata, accento di ogni presa; riprende)
import sys,os,json,glob,hashlib,subprocess,numpy as np; sys.dont_write_bytecode=True
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import pronuncia as p
p.torch.set_num_threads(int(os.environ.get('N','4')))
ID=lambda t:hashlib.md5(t.encode()).hexdigest()[:10]; T={ID(t):t for t in json.load(open(sys.argv[2]))}
R=json.load(open(sys.argv[4])) if os.path.exists(sys.argv[4]) else {}
def f0(f):
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-af','highpass=f=70,lowpass=f=1200','-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,'<f4'); H=np.hanning(1024); n=np.fft.irfft(abs(np.fft.rfft(H,4096))**2)[:1024]; o=[]
    att=np.abs(x)>.02; dur=(np.nonzero(att)[0][-1]-np.nonzero(att)[0][0])/16000 if att.any() else 0
    for k in range(0,len(x)-1024,256):
        w=x[k:k+1024]-x[k:k+1024].mean()
        if (w**2).mean()**.5<.02: continue
        q=np.fft.irfft(abs(np.fft.rfft(w*H,4096))**2)[:1024]; q=q/q[0]/(n/n[0]+1e-3); pk=[j for j in range(40,230) if q[j]>q[j-1] and q[j]>=q[j+1] and q[j]>.75]
        if pk: o.append(16000/pk[0])
    return (float(np.median(o)) if o else 0, dur)
for f in sorted(glob.glob(sys.argv[3]+'/*.wav')):
    k=os.path.basename(f)[:-4]; i=k.split('_')[0]
    if k in R or i not in T: continue
    t=T[i]; h,d=f0(f)
    try: a=p.score(f,(t+" "+t) if len(t)<=16 and t.count(" ")<=2 else t)[0]
    except Exception: a=-9
    if len(R)%40==0: json.dump(R,open(sys.argv[4],'w'),ensure_ascii=False)
    R[k]=[round(h),round(d,2),round(a,3) if a==a and a>-99 else -9,t]
json.dump(R,open(sys.argv[4],'w'),ensure_ascii=False)
