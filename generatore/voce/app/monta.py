# uso: monta.py pacchi.json prese rapporto.json cartella_app cartella_mp3 [scelte.json]  -> cartella_app/voce/<pacchetto>.js + voce.js (sceglie la presa migliore)
import sys,os,json,hashlib,subprocess,base64
from concurrent.futures import ThreadPoolExecutor
TF,W,RF,A,M=sys.argv[1:6]; SC=json.load(open(sys.argv[6])) if len(sys.argv)>6 else {}; R=json.load(open(RF)); ID=lambda t:hashlib.md5(t.encode()).hexdigest()[:10]
os.makedirs(A+'/voce',exist_ok=True); os.makedirs(M,exist_ok=True); V={}; J=[]; Q=json.load(open(TF))
corto=lambda t:len(t)<=16 and t.count(' ')<=2
def costo(v):   # accento, piu' una pena se la voce sale (utente: voce grave, 110-125 Hz)
    h,d,a,t=v; return -a+max(0,h-140)/40+(3 if d<.25 else 0)
for t in Q:
    P=[(costo(v),k) for k,v in R.items() if k.startswith(ID(t)+'_')]
    if P: V[t]=[Q[t],ID(t)]; J.append((SC.get(t) or min(P)[1],t))
def fa(j):
    k,t=j; tr='silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05'
    f=f'{tr},areverse,{tr},areverse,'+('atempo=0.82,' if corto(t) else 'atempo=0.96,')+'highpass=f=60,dynaudnorm=f=250:g=9:p=0.85,volume=-1dB,apad=pad_dur=0.12'
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{W}/{k}.wav','-af',f,'-ac','1','-ar','24000','-b:a','40k',f'{M}/{ID(t)}.mp3'],check=True)
with ThreadPoolExecutor(2) as x: list(x.map(fa,J))
open(A+'/voce.js','w').write('// Généré par generatore/voce/app/monta.py : texte -> [paquet voce/<paquet>.js, nom]\nconst VOCE = '+json.dumps(V,ensure_ascii=False,separators=(',',':'))+';\n')
for q in dict.fromkeys(q for q,_ in V.values()):
    open(f'{A}/voce/{q}.js','w').write('SUONI('+json.dumps({i:base64.b64encode(open(f'{M}/{i}.mp3','rb').read()).decode() for k,i in V.values() if k==q})+');\n')
print(len(V),'audio')
