# uso: registra.py cartella_modelli testi.json uscita presa [solo.json]
# Voce scelta dall'utente per l'app : app/uomo.wav. Riprende da dove si era fermato. File : md5(testo)[:10]_presa.wav
import sys,os,json,time,hashlib,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D,TF,O,K=sys.argv[1:5]; H=os.path.dirname(os.path.abspath(__file__))
R="Raga, io vado a casa. Che sbatti alzarsi alle sei! Boh, secondo me ci sta. Dai, ci becchiamo domani in centro."
ID=lambda t:hashlib.md5(t.encode()).hexdigest()[:10]
def DETTO(t):   # una parola da sola esce troppo in fretta: si dice due volte
    p=t if t[-1] in '.!?' else t+'.'
    return p[0].upper()+p[1:]+' '+p[0].upper()+p[1:] if len(t)<=16 and t.count(' ')<=2 else p
L=json.load(open(sys.argv[5] if len(sys.argv)>5 else TF)); L=[t for t in L if not os.path.exists(f'{O}/{ID(t)}_{K}.wav')]
m=Qwen3TTSModel.from_pretrained(D+'/qb',device_map='cpu',dtype=torch.float32)
P=m.create_voice_clone_prompt(ref_audio=H+'/uomo.wav',ref_text=R)[0]
# blocchi di 60 testi in ordine di priorita', dentro il blocco si raggruppano lunghezze simili
i=0; t0=time.time(); n=0
while i<len(L):
    B=sorted(L[i:i+60],key=len); i+=60
    while B:
        G=[B.pop(0)]
        while B and len(G)<6 and (len(G)+1)*max(len(B[0]),25)<=170: G.append(B.pop(0))
        X=[DETTO(t) for t in G]; torch.manual_seed(1000*int(K)+n)
        
        with torch.inference_mode(): w,sr=m.generate_voice_clone(text=X,language=['Italian']*len(X),voice_clone_prompt=[P]*len(X),max_new_tokens=int(max(map(len,X))*1.4)+24)
        for t,x in zip(G,w): sf.write(f'{O}/{ID(t)}_{K}.wav',x,sr)
        n+=len(G); print(n,'/',len(L),round(time.time()-t0),'s',flush=True)
