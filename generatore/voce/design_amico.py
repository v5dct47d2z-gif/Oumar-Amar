# uso: design_amico.py cartella_modelli uscita seme   (voci inventate per la motivazione "vita vera": nessuna registrazione di partenza)
import sys,time,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D,O,S=sys.argv[1:4]
m=Qwen3TTSModel.from_pretrained(D+'/qm',device_map='cpu',dtype=torch.float32)
# giri 1-2 (narratore, lento, voci a* e b*) scartati dall'utente : "Aucun". Giro 3 : parlato veloce da storia, senza pause
T="Domenica, ventitré e quarantasette, sei a letto e lo stai dicendo di nuovo: da lunedì inizio. Sono due anni che lo dici, due anni, centoquattro lunedì, e sai quanti ne hai usati? Zero. E poi mi dici che non hai tempo! Ma se stai tre ore al giorno su quel telefono!"
I=["Ragazzo italiano di 24 anni che registra una storia sui social. Parla velocissimo, tutto d'un fiato, quasi senza pause, spontaneo e sfacciato. Voce maschile normale, media, non impostata. Sembra una conversazione vera, non una lettura.",
"Young Italian guy, 25, native speaker, talking very fast and spontaneously to a friend, no pauses between sentences, cheeky and sharp, natural everyday male voice in the mid-low range, casual, not acting, not narrating, not reading.",
"Uomo italiano giovane, parlata rapida e sciolta, tono da amico che ti prende in giro e poi ti dice la verità. Voce maschile di petto, leggermente roca, tanta energia, ritmo serrato, melodia viva, niente tono da pubblicità o da documentario."]
t=time.time(); torch.manual_seed(int(S))
with torch.inference_mode(): w,sr=m.generate_voice_design(text=[T]*3,language=['Italian']*3,instruct=I,max_new_tokens=260)
for i,x in enumerate(w): sf.write(f'{O}/c{S}{i}.wav',x,sr); print(S,i,round(len(x)/sr,1),round(time.time()-t),flush=True)
