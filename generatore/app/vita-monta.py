# uso: vita-monta.py testi.json wav cartella_app   -> voce/<voce>.js (MP3 in base64) + voce.js. Prende la presa col suffisso piu' alto.
import sys,os,json,glob,hashlib,base64,subprocess
from concurrent.futures import ThreadPoolExecutor
T=json.load(open(sys.argv[1])); W,A=sys.argv[2:4]; ID=lambda t:hashlib.md5(t.encode()).hexdigest()[:10]; V={}; os.makedirs(A+'/voce',exist_ok=True); tr='silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05'
def fa(j):
    v,t=j; f=sorted(glob.glob(f'{W}/{ID(t)}_*.wav'))
    if not f: return None
    b=subprocess.run(['ffmpeg','-loglevel','error','-i',f[-1],'-af',f'{tr},areverse,{tr},areverse,highpass=f=60,dynaudnorm=f=250:g=9:p=0.85,volume=-1dB,apad=pad_dur=0.12','-ac','1','-ar','24000','-b:a','40k','-f','mp3','-'],check=True,capture_output=True).stdout
    return v,t,ID(t),base64.b64encode(b).decode()
with ThreadPoolExecutor(3) as x: R=[r for r in x.map(fa,[(v,t) for v in T for t in T[v]]) if r]
for v in T: open(f'{A}/voce/{v}.js','w').write('SUONI('+json.dumps({i:b for w,t,i,b in R if w==v})+');\n')
open(A+'/voce.js','w').write('// Généré par generatore/app/vita-monta.py : phrase -> [paquet voce/<paquet>.js, nom]\nconst VOCE = '+json.dumps({t:[v,i] for v,t,i,_ in R},ensure_ascii=False,separators=(',',':'))+';\n')
print(len(R),'audio su',sum(map(len,T.values())))
