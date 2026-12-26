import sys,json,re,subprocess,difflib,wave,numpy as np
from concurrent.futures import ThreadPoolExecutor
from faster_whisper import WhisperModel
D=sys.argv[1]; L=json.load(open(D+'/takes/lines.json'))
def ld(p,sr,af=None): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,*(['-af',af] if af else []),'-ar',str(sr),'-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'<f4')
m=WhisperModel(D+'/wh/0/package',device='cpu',compute_type='int8',cpu_threads=2,num_workers=2)
nz=lambda s:re.sub(r'[^a-zàèéìòù ]','',s.lower().replace("'",' ').replace('6','sei')).split()
def an(a):
    i,k=a; p=f'{D}/takes/{i:02d}_{k}.wav'; x=ld(p,16000); s=list(m.transcribe(x,language='it',beam_size=3)[0]); t=' '.join(z.text for z in s)
    f=[]
    for q in range(0,len(x)-1024,512):
        w=x[q:q+1024]
        if (w**2).mean()**.5<.02: continue
        c=np.correlate(w,w,'full')[1023:]; j=32+c[32:200].argmax()
        if c[j]>.5*c[0]: f.append(16000/j)
    e=np.where(abs(x)>.03)[0]; d=(e[-1]-e[0])/16000 if len(e) else 0
    return i,k,difflib.SequenceMatcher(None,nz(L[i]['x']),nz(t)).ratio(),np.median(f or [0]),d,np.mean([z.avg_logprob for z in s] or [-3]),t
with ThreadPoolExecutor(2) as e: A=list(e.map(an,[(i,k) for i in range(len(L)) for k in range(3)]))
for i,l in enumerate(L):
    nx=L[i+1]['t'] if i+1<len(L) else 65.4; st={'X':.87,'D':.88}.get(l['w'],1); room=(nx-l['t']-.12)*st
    ref=140 if l['w'] in 'LD' else 265
    def sc(a): return a[2]*3+a[5]*.6-abs(np.log(max(a[3],50)/ref))*.8-max(0,a[4]/room-1)*3-(2 if a[4]<.25 else 0)
    c=max([a for a in A if a[0]==i],key=sc); r=max(1,min(1.3,c[4]/room))
    y=ld(f'{D}/takes/{i:02d}_{c[1]}.wav',44100,f'atempo={r:.3f}'); e=np.where(abs(y)>.02)[0]; y=y[max(0,e[0]-1500):e[-1]+4000].copy(); y/=abs(y).max(); y[-1500:]*=np.linspace(1,0,1500)
    q=wave.open(f'{D}/l2/{i:02d}.wav','wb'); q.setparams((1,2,44100,0,'NONE','')); q.writeframes((y*30000).astype('<i2').tobytes()); q.close()
    print(i,l['w'],'presa',c[1],f'ok {c[2]:.2f} F0 {c[3]:.0f} dur {c[4]:.2f}/{room:.2f} x{r:.2f} |',l['x'],'=>',c[6])
json.dump(L,open(D+'/l2/lines.json','w'),ensure_ascii=False)
