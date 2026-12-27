# uso: clone_emo.py cartella_modelli episodio.json cartella_prese prese
# ogni battuta ha "e" (emozione) -> voce/giulia2/<e>.wav + testi.json ; w=='X' voce fredda (solo timbro)
import sys,os,json,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D,EP,O,N=sys.argv[1:]; H=os.path.dirname(os.path.abspath(__file__))+'/giulia2/'
T=json.load(open(H+'testi.json')); L=json.load(open(EP)); I=[i for i,l in enumerate(L) if l['x']]
DT=torch.bfloat16 if any(k in open('/proc/cpuinfo').read() for k in ('avx512_bf16','amx_bf16')) else torch.float32 # senza bf16 nel processore, float32 e' 4 volte piu' veloce
m=Qwen3TTSModel.from_pretrained(D+'/qb',device_map='cpu',dtype=DT)
B=int(os.environ.get("GRUPPO",4)) # battute insieme: 11 in float32 esaurisce i 15 GB
P={e:m.create_voice_clone_prompt(ref_audio=H+e+'.wav',ref_text=T[e])[0] for e in {L[i]['e'] for i in I}}
P['X']=m.create_voice_clone_prompt(ref_audio=H+'calma.wav',x_vector_only_mode=True)[0]
for k in range(int(N)):
    if all(os.path.exists(f'{O}/{i:02d}_{k}.wav') for i in I): continue
    torch.manual_seed(300+k)
    for a in range(0,len(I),B):
        J=I[a:a+B]; w,sr=m.generate_voice_clone(text=[L[i]['x'] for i in J],language=['Italian']*len(J),voice_clone_prompt=[P['X' if L[i]['w']=='X' else L[i]['e']] for i in J],max_new_tokens=65)
        for i,x in zip(J,w): sf.write(f'{O}/{i:02d}_{k}.wav',x,sr)
        print(k,a,flush=True)
    print('presa',k,flush=True)
