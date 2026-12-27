# uso: narratore.py cartella_modelli episodio.json cartella_prese prese  (voce: VOCE=mentore, scelta dall'utente)
import sys,os,json,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D,EP,O,N=sys.argv[1:]; H=os.path.dirname(os.path.abspath(__file__)); W=H+'/'+os.environ.get('VOCE','mentore')+'.wav'
T="Ascoltami bene. Nessuno ti regalerà niente! Ogni giorno hai una scelta: fermarti, oppure provare ancora una volta."
if 'mentore' in W: T="Ascoltami. Nessuno si alzerà dal letto al posto tuo. Sei stanco? Anche gli altri sono stanchi. Ma loro si alzano. Adesso tocca a te."
if 'coach' in W: T="Ma ti rendi conto o no?! Nessuno verrà a salvarti! Smettila di lamentarti, alzati, e fai quello che devi fare! Adesso!"
DT=torch.bfloat16 if any(k in open('/proc/cpuinfo').read() for k in ('avx512_bf16','amx_bf16')) else torch.float32 # senza bf16, float32 e' 4 volte piu' veloce
load=lambda p:Qwen3TTSModel.from_pretrained(p,device_map='cpu',dtype=DT)
if not os.path.exists(W):
    m=load(D+'/qm'); torch.manual_seed(9)
    w,sr=m.generate_voice_design(text=T,language='Italian',instruct="Ragazzo italiano di 22 anni, voce giovane e squillante, madrelingua, accento italiano naturale e dizione perfetta. Narrazione da video motivazionale per TikTok: ritmo veloce e deciso, molto espressiva, energia crescente, tono sincero e diretto, vicino al microfono. Naturale, non pubblicitaria.",max_new_tokens=220); sf.write(W,w[0],sr); del m
m=load(D+'/qb'); P=m.create_voice_clone_prompt(ref_audio=W,ref_text=T)[0]; L=json.load(open(EP))
for k in range(int(N)):
    torch.manual_seed(200+k)
    for a in range(0,len(L),4): # gruppi piccoli: tutto insieme esaurisce la memoria
        J=L[a:a+4]; w,sr=m.generate_voice_clone(text=[l['x'] for l in J],language=['Italian']*len(J),voice_clone_prompt=[P]*len(J),max_new_tokens=100)
        for i,x in enumerate(w): sf.write(f'{O}/{a+i:02d}_{k}.wav',x,sr)
    print('presa',k,flush=True)
