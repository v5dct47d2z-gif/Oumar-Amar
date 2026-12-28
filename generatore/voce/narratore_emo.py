# uso: narratore_emo.py cartella_modelli episodio.json cartella_prese prese [e1,e2]   (voce 1: "e" = calma -> mentore.wav, rabbia -> mentore2/rabbia.wav)
import sys,os,json,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D,EP,O,N=sys.argv[1:5]; SO=sys.argv[5].split(',') if len(sys.argv)>5 else None; H=os.path.dirname(os.path.abspath(__file__))
R={'calma':(H+'/mentore.wav',"Ascoltami. Nessuno si alzerà dal letto al posto tuo. Sei stanco? Anche gli altri sono stanchi. Ma loro si alzano. Adesso tocca a te."),
'rabbia':(H+'/mentore2/rabbia.wav',"E tu?! Che cosa stai facendo?! Ti lamenti, ti lamenti, e poi non fai niente! Basta scuse! Alzati, e datti una mossa! Mi hai sentito?!")}
R['amico']=(H+'/amico.wav','Domenica, ventitré e quarantasette, sei a letto e lo stai dicendo di nuovo: da lunedì inizio. Sono due anni che lo dici, due anni, centoquattro lunedì, e sai quanti ne hai usati? Zero. E poi mi dici che non hai tempo! Ma se stai tre ore al giorno su quel telefono!')   # voce scelta (« 4 ») per le motivazioni "vita vera"
if os.environ.get('RABBIA'): R['rabbia']=(H+'/mentore2/'+os.environ['RABBIA']+'.wav',R['rabbia'][1])
L=json.load(open(EP)); I=[i for i,l in enumerate(L) if l['x'] and (not SO or l['e'] in SO)]
bf=any(k in open('/proc/cpuinfo').read() for k in ('avx512_bf16','amx_bf16'))
m=Qwen3TTSModel.from_pretrained(D+'/qb',device_map='cpu',dtype=torch.bfloat16 if bf else torch.float32)
P={e:m.create_voice_clone_prompt(ref_audio=R[e][0],ref_text=R[e][1])[0] for e in {L[i]['e'] for i in I}}
for k in range(int(N)):
    torch.manual_seed(400+k)
    for a in range(0,len(I),4):
        J=I[a:a+4]; w,sr=m.generate_voice_clone(text=[L[i]['x'] for i in J],language=['Italian']*len(J),voice_clone_prompt=[P[L[i]['e']] for i in J],max_new_tokens=int(max(len(L[i]["x"]) for i in J)*1.2)+30)
        for i,x in zip(J,w): sf.write(f'{O}/{i:02d}_{k}.wav',x,sr)
    print('presa',k,flush=True)
