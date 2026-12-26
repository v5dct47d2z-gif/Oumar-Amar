import json,sys,glob
from faster_whisper import WhisperModel
import subprocess,numpy as np
def ld(p): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'<f4')
from concurrent.futures import ThreadPoolExecutor
D=sys.argv[1]; m=WhisperModel(D+'/wh/0/package',device='cpu',compute_type='int8',cpu_threads=2,num_workers=2)
f=lambda p:' '.join(s.text for s in m.transcribe(ld(p),language='it',beam_size=3)[0]).strip()
J=json.load(open(D+'/lines/lines.json'))
with ThreadPoolExecutor(2) as e: T=list(e.map(f,[f'{D}/lines/fx{i:02d}.wav' for i in range(23,24)]))
for l,t in zip(J[23:],T): print(l['w'],l['x'],' => ',t)

