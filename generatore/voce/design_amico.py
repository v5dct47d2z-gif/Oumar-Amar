# uso: design_amico.py cartella_modelli uscita seme   (voci inventate per la motivazione "vita vera": nessuna registrazione di partenza)
import sys,time,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D,O,S=sys.argv[1:4]
m=Qwen3TTSModel.from_pretrained(D+'/qm',device_map='cpu',dtype=torch.float32)
# giri 1-2 (narratore, lento, voci a* e b*) scartati dall'utente : "Aucun". Giro 3 : parlato veloce da storia, senza pause
T="Domenica, ventitré e quarantasette, sei a letto e lo stai dicendo di nuovo: da lunedì inizio. Sono due anni che lo dici, due anni, centoquattro lunedì, e sai quanti ne hai usati? Zero. E poi mi dici che non hai tempo! Ma se stai tre ore al giorno su quel telefono!"
# giro 4 : la consigna inglese "talking very fast... not narrating" dava il ritmo giusto (2,9-3,5 parole/s, accento -0.1) ; qui piu' grave
B="native speaker, talking very fast and spontaneously to a friend, no pauses between sentences, cheeky and sharp, casual, not acting, not narrating, not reading."
I=["Young Italian man, 28, deep masculine chest voice, low pitch, "+B,"Italian man, 30, low baritone voice with a slightly rough, streetwise tone, "+B,"Young Italian guy, 25, mid-low manly voice, relaxed low register even when excited, "+B]
t=time.time(); torch.manual_seed(int(S))
with torch.inference_mode(): w,sr=m.generate_voice_design(text=[T]*3,language=['Italian']*3,instruct=I,max_new_tokens=260)
for i,x in enumerate(w): sf.write(f'{O}/d{S}{i}.wav',x,sr); print(S,i,round(len(x)/sr,1),round(time.time()-t),flush=True)
