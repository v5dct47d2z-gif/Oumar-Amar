# uso: crea.py cartella_modelli uscita   (versione arrabbiata della voce 1 scelta dall'utente)
import sys,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D,O=sys.argv[1:]
T="E tu?! Che cosa stai facendo?! Ti lamenti, ti lamenti, e poi non fai niente! Basta scuse! Alzati, e datti una mossa! Mi hai sentito?!"
B="Uomo italiano di 30 anni, madrelingua, nato e cresciuto a Milano. Voce da baritono molto grave, calda e profonda. Parla in italiano autentico, naturale, come un fratello maggiore. "
I=[B+"Adesso è arrabbiato: alza la voce e sgrida il fratello minore, duro, deciso, con forza e rabbia vera, sempre con la voce grave di petto, mai stridula. Vicino al microfono.",
B+"Sta facendo una ramanzina: perde la pazienza, grida quasi, scandisce le parole con rabbia, voce piena e bassa, intonazione italiana spontanea."]
m=Qwen3TTSModel.from_pretrained(D+'/qm',device_map='cpu',dtype=torch.float32)
for s in range(31,36):
    torch.manual_seed(s); w,sr=m.generate_voice_design(text=[T]*2,language=['Italian']*2,instruct=I,max_new_tokens=170)
    for i,x in enumerate(w): sf.write(f'{O}/{i:02d}_{s-31}.wav',x,sr)
    print('giro',s,flush=True)
