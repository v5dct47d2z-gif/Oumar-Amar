# uso: parole.py whisper tempi.json cartella_voci  -> aggiunge p=[[parola, istante]] a ogni battuta
import sys,json,subprocess,difflib,re,numpy as np
from faster_whisper import WhisperModel
W,TJ,V=sys.argv[1:]; J=json.load(open(TJ)); m=WhisperModel(W,device='cpu',compute_type='int8',cpu_threads=2)
nz=lambda s:re.sub(r'[^a-zàèéìòù]','',s.lower())
for i,l in enumerate(J['L']):
    if not l['x']: continue
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'{V}/v{i:02d}.wav','-ar','16000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'<f4')
    h=[(nz(w.word),w.start) for s in m.transcribe(x,language='it',word_timestamps=True,beam_size=3)[0] for w in s.words]
    T=l['x'].split(' '); tot=sum(len(w)+2 for w in T); est=[]; c=0
    for w in T: est.append(l['d']*c/tot); c+=len(w)+2
    A=dict((a+k,b+k) for a,b,n in difflib.SequenceMatcher(None,[nz(w) for w in T],[a for a,_ in h],autojunk=False).get_matching_blocks() for k in range(n))
    r=[h[A[k]][1] if k in A else None for k in range(len(T))]; r[0]=min(r[0] or 0,.1)
    for k in range(len(T)):
        if r[k] is None:
            n=next((q for q in range(k+1,len(T)) if r[q] is not None),None); r[k]=r[k-1]+(r[n]-r[k-1])/(n-k+1) if n else max(r[k-1]+.12,est[k])
        r[k]=max(r[k],r[k-1]+.05) if k else r[k]
    l['p']=[[w,round(l['t']+min(q,l['d']),3)] for w,q in zip(T,r)]
    print(i,f'{len(A)}/{len(T)}',end='  ')
json.dump(J,open(TJ,'w'),ensure_ascii=False,indent=0)
