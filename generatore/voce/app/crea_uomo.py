# uso: crea_uomo.py cartella_modelli uscita   (voci maschili inventate per l'app italiano)
import sys,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D,O=sys.argv[1:]
T="Allora, com'è andata ieri sera? Dai, racconta! Io alla fine sono rimasto a casa, non avevo voglia. Però ci sta, la prossima volta vengo."
F=" Accento italiano autentico, da madrelingua, intonazione spontanea e melodica, doppie ben marcate, vocali aperte e chiare. Parla con un amico, calmo e diretto, ritmo naturale non veloce, vicino al microfono. Voce sempre maschile e grave, mai acuta, mai da pubblicità."
I=["Ragazzo italiano di 24 anni, madrelingua, nato e cresciuto a Milano, voce grave e calda di petto, un po' ruvida."+F,
"Ragazzo italiano di 25 anni, madrelingua, nato e cresciuto a Roma, voce bassa e profonda, rilassata e sicura."+F,
"Giovane uomo italiano di 26 anni, madrelingua, voce da baritono grave, morbida, come un fratello maggiore."+F,
"Ragazzo italiano di 22 anni, madrelingua, voce giovane ma molto bassa e piena, simpatico, un sorriso leggero nella voce."+F]
m=Qwen3TTSModel.from_pretrained(D+'/qm',device_map='cpu',dtype=torch.float32)
for s in range(4):
    torch.manual_seed(810+s); w,sr=m.generate_voice_design(text=[T]*4,language=['Italian']*4,instruct=I,max_new_tokens=170)
    for i,x in enumerate(w): sf.write(f'{O}/u{i}_{s}.wav',x,sr)
    print('giro',s,flush=True)
