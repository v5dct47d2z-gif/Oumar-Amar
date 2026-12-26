import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
ld=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'<f4')
m=WhisperModel(sys.argv[1]+'/wh/0/package',device='cpu',compute_type='int8',cpu_threads=4)
for p in sys.argv[2:]:
    x=ld(p); s,i=m.transcribe(x,beam_size=3); s=list(s); f=[]
    for k in range(0,len(x)-1024,512):
        w=x[k:k+1024]
        if (w**2).mean()**.5<.02: continue
        q=np.correlate(w,w,'full')[1023:]; j=32+q[32:145].argmax()
        if q[j]>.5*q[0]: f.append(16000/j)
    print(p.split('/')[-1],f'{len(x)/16000:.1f}s lingua {i.language} {i.language_probability:.2f} F0 {np.median(f or [0]):.0f} conf {np.mean([z.avg_logprob for z in s]):.2f}',' '.join(z.text for z in s))
