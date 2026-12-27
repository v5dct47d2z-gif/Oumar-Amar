# uso: monta.py testi.json prese rapporto.json cartella_app   -> cartella_app/voce/*.mp3 + voce.js (sceglie la presa migliore)
import sys,os,json,hashlib,subprocess
from concurrent.futures import ThreadPoolExecutor
TF,W,RF,A=sys.argv[1:]; R=json.load(open(RF)); ID=lambda t:hashlib.md5(t.encode()).hexdigest()[:10]
os.makedirs(A+'/voce',exist_ok=True); V={}; J=[]
corto=lambda t:len(t)<=16 and t.count(' ')<=2
def costo(v):   # accento, piu' una pena se la voce sale (utente: voce grave, 110-125 Hz)
    h,d,a,t=v; return -a+max(0,h-140)/40+(3 if d<.25 else 0)
for t in json.load(open(TF)):
    P=[(costo(v),k) for k,v in R.items() if k.startswith(ID(t)+'_')]
    if P: V[t]=ID(t); J.append((min(P)[1],t))
def fa(j):
    k,t=j; tr='silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05'
    f=f'{tr},areverse,{tr},areverse,'+('atempo=0.82,' if corto(t) else 'atempo=0.96,')+'highpass=f=60,dynaudnorm=f=250:g=9:p=0.85,volume=-1dB,apad=pad_dur=0.12'
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{W}/{k}.wav','-af',f,'-ac','1','-ar','24000','-b:a','56k',f'{A}/voce/{ID(t)}.mp3'],check=True)
with ThreadPoolExecutor(2) as x: list(x.map(fa,J))
open(A+'/voce.js','w').write('// Généré par generatore/voce/app/monta.py : texte -> fichier voce/<nom>.mp3\nconst VOCE = '+json.dumps(V,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(V),'audio')
