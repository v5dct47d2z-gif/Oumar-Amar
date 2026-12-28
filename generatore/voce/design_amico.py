# uso: design_amico.py cartella_modelli uscita seme   (voci inventate per la motivazione "vita vera": nessuna registrazione di partenza)
import sys,time,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D,O,S=sys.argv[1:4]
m=Qwen3TTSModel.from_pretrained(D+'/qm',device_map='cpu',dtype=torch.float32)
T="Domenica, ventitré e quarantasette. Sei a letto, e lo stai dicendo di nuovo: da lunedì inizio. Due anni sono centoquattro lunedì. Ne hai usati zero. Non hai tempo?! Tre ore al giorno su questo telefono!"
I=["Ragazzo italiano di 25 anni, madrelingua, accento italiano naturale. Voce maschile giovane e piena, energica e diretta, ritmo veloce, parla faccia a faccia come un amico che ti dice la verità. Intonazione molto espressiva, frasi secche, quasi provocatorio. Non un annunciatore.",
"Young Italian man, 27, native speaker, natural Italian accent. Medium-low male voice, slightly raspy, fast and punchy delivery, blunt and ironic like a friend calling you out, lively pitch changes, microphone close. Not a radio announcer.",
"Ragazzo italiano di 22 anni, madrelingua del nord Italia, dizione chiara. Voce maschile fresca e sicura, ritmo rapido, tono ironico che punge, poi sale con rabbia trattenuta. Parlato naturale da video sui social."]
t=time.time(); torch.manual_seed(int(S))
with torch.inference_mode(): w,sr=m.generate_voice_design(text=[T]*3,language=['Italian']*3,instruct=I,max_new_tokens=230)
for i,x in enumerate(w): sf.write(f'{O}/a{S}{i}.wav',x,sr); print(S,i,round(len(x)/sr,1),round(time.time()-t),flush=True)
