# uso: design_amico.py cartella_modelli uscita seme   (voci inventate per la motivazione "vita vera": nessuna registrazione di partenza)
import sys,time,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D,O,S=sys.argv[1:4]
m=Qwen3TTSModel.from_pretrained(D+'/qm',device_map='cpu',dtype=torch.float32)
T="Domenica, ventitré e quarantasette. Sei a letto, e lo stai dicendo di nuovo: da lunedì inizio. Due anni sono centoquattro lunedì. Ne hai usati zero. Non hai tempo?! Tre ore al giorno su questo telefono!"
# "energica" o "rabbia" nelle istruzioni alzano la voce oltre 220 Hz (scartate) : chiedere voce bassa e petto
I=["Uomo italiano di 30 anni, madrelingua, accento italiano naturale. Voce maschile bassa e profonda, di petto, timbro caldo. Parla veloce e diretto, vicino al microfono, come un amico più grande che ti dice la verità in faccia. Tono basso e controllato, non grida mai.",
"Italian man, 30, native speaker, natural Italian accent. Deep low-pitched chest voice, slightly raspy. Fast, dry, blunt delivery, close to the microphone, like an older friend calling you out. Low register throughout, controlled, never shouting.",
"Uomo italiano di 28 anni, dizione chiara, voce maschile grave e un po' ruvida. Ritmo rapido, tono secco e ironico che punge, frasi brevi. Registro basso per tutta la frase, parlato naturale, non un annunciatore."]
t=time.time(); torch.manual_seed(int(S))
with torch.inference_mode(): w,sr=m.generate_voice_design(text=[T]*3,language=['Italian']*3,instruct=I,max_new_tokens=270)
for i,x in enumerate(w): sf.write(f'{O}/b{S}{i}.wav',x,sr); print(S,i,round(len(x)/sr,1),round(time.time()-t),flush=True)
