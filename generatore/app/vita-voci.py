# uso: vita-voci.py cartella_modelli testi.json uscita fase [presa]   (fase 1 = inventa le voci, 2 = registra le frasi ; presa 2, 3... = altre prese delle frasi di testi.json)
# Voci tutte inventate (nessuna persona reale). Una voce per tipo di personaggio di Lingua Life.
import sys,os,json,time,hashlib,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D,TF,O,F=sys.argv[1:5]; N=int(sys.argv[5]) if len(sys.argv)>5 else 1; T=json.load(open(TF)); ID=lambda t:hashlib.md5(t.encode()).hexdigest()[:10]
B=" Native Italian speaker, spontaneous everyday conversation, natural rhythm, not acting, not reading, not narrating."
RG="Allora, com'è andata ieri sera? Dai, racconta! Io alla fine sono rimasto a casa, non avevo voglia. Però la prossima volta vengo, giuro."
RF=RG.replace("rimasto","rimasta"); RA="Guarda, stamattina non ne va dritta una. Prima il traffico, poi la macchina che non parte. E adesso devo pure tornare in ufficio."
RV="Eh, una volta era tutta un'altra cosa. Si usciva la sera, ci si conosceva tutti. Adesso vedo solo gente che corre, e mi domando dove va."
V={
'marco':("Italian man, 24, warm lively medium-low voice, cheerful and talkative, smiling.",RG),
'giulia':("Italian woman, 25, warm mid-low female voice, relaxed low register, playful and curious.",RF),
'lorenzo':("Italian man, 22, low relaxed streetwise voice from Rome, laid back, few words.",RG),
'rossi':("Italian man, 74, gentle old voice, warm, slightly hoarse, slow and kind.",RV),
'elena':("Italian woman, 27, calm low voice, dry humour, quiet and direct.",RF),
'bruno':("Italian man, 54, deep rough voice, fast and sarcastic, used to talking over noise in a bar.",RA),
'g1':("Italian man, 21, young clear male voice, quick, a bit agitated, friendly.",RG),
'g2':("Italian man, 25, low warm male voice from Naples, expressive, laughing.",RG),
'f1':("Italian woman, 22, light quick voice, a little anxious, sincere.",RF),
'f2':("Italian woman, 25, warm full voice from Sicily, energetic, laughing.",RF),
'a1':("Italian man, 45, deep serious voice, tired, a bit brusque.",RA),
'a2':("Italian man, 48, deep low bass male voice, warm chest voice, low pitch, talkative and good-natured.",RA),
'd1':("Italian woman, 41, soft adult voice, polite, slightly worried.",RA),
'd2':("Italian woman, 42, deep low contralto female voice, low pitch, slightly husky, firm and ironic.",RA),
'v1':("Italian man, 76, old hoarse grumpy voice, slow, ironic.",RV),
'n1':("Italian woman, 72, old gentle elegant voice, slow and clear.",RV),
}
# Queste tre erano uscite troppo acute: si riusano voci inventate gia' pronte in generatore/voce (marco = la voce scelta dall'utente per le motivazioni)
AM="Domenica, ventitré e quarantasette, sei a letto e lo stai dicendo di nuovo: da lunedì inizio. Sono due anni che lo dici, due anni, centoquattro lunedì, e sai quanti ne hai usati? Zero. E poi mi dici che non hai tempo! Ma se stai tre ore al giorno su quel telefono!"
GV=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/voce/'; PRONTE={'marco':(GV+'amico.wav',AM),'g1':(GV+'luca.wav','Ciao, sono io, Luca. Sono qui sotto. Mi apri? Dai, fa freddo. So che sei sveglia.')}
t0=time.time()
if F=='1':
    m=Qwen3TTSModel.from_pretrained(D+'/qm',device_map='cpu',dtype=torch.float32); K=[k for k in V if k not in PRONTE and not os.path.exists(f'{O}/rif_{k}.wav')]
    for i in range(0,len(K),4):
        G=K[i:i+4]; torch.manual_seed(70+i)
        with torch.inference_mode(): w,sr=m.generate_voice_design(text=[V[k][1] for k in G],language=['Italian']*len(G),instruct=[V[k][0]+B for k in G],max_new_tokens=190)
        for k,x in zip(G,w): sf.write(f'{O}/rif_{k}.wav',x,sr); print(k,round(len(x)/sr,1),'s',round(time.time()-t0),flush=True)
else:
    m=Qwen3TTSModel.from_pretrained(D+'/qb',device_map='cpu',dtype=torch.float32); J=[j for Z in (T if isinstance(T,list) else [T]) for j in sorted([(len(t),v,t) for v in Z for t in Z[v] if not os.path.exists(f'{O}/{ID(t)}_{N}.wav')])]   # T = un gruppo, o una lista di gruppi da fare in ordine
    P={v:m.create_voice_clone_prompt(ref_audio=PRONTE[v][0] if v in PRONTE else f'{O}/rif_{v}.wav',ref_text=PRONTE[v][1] if v in PRONTE else V[v][1])[0] for v in {j[1] for j in J}}; n=0
    while J:
        G=[J.pop(0)]
        while J and len(G)<4 and (len(G)+1)*max(G[-1][0],J[0][0])<=170: # oltre, la memoria (15 GB) si riempie
            G.append(J.pop(0))
        torch.manual_seed(1000*N+n)
        with torch.inference_mode(): w,sr=m.generate_voice_clone(text=[g[2] for g in G],language=['Italian']*len(G),voice_clone_prompt=[P[g[1]] for g in G],max_new_tokens=int(max(g[0] for g in G)*1.3)+30)
        for g,x in zip(G,w): sf.write(f'{O}/{ID(g[2])}_{N}.wav',x,sr)
        n+=len(G); print(n,round(time.time()-t0),'s',flush=True)
