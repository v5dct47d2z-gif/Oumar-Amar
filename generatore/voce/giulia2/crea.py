import sys,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D=sys.argv[1]
B="Ragazza italiana di 15 anni, nata e cresciuta in Italia, madrelingua. Accento italiano autentico e parlata spontanea, veloce e naturale, come una ragazza vera in un video sul telefono, non un'attrice né un'annunciatrice. Voce giovane, chiara. "
S={'calma':("Allora, non so come dirvelo, però è successo davvero. Ho guardato fuori, e c'era lei. Il suo cappotto, i suoi capelli, tutto uguale.",B+"Racconta una cosa inquietante a un'amica, a bassa voce, seria e tesa."),
'sussurro':("Non fare rumore, ti prego. È qui fuori, la sento respirare. Se apro la porta, non so cosa succede.",B+"Sussurra pianissimo vicino al telefono, nascosta al buio, con il fiato corto dalla paura."),
'terrore':("No, no, no! Lasciami stare! Chi sei?! Ti prego, vattene via! Io non ti apro, hai capito?! Non ti apro!",B+"È terrorizzata: la voce trema e si spezza, respira a scatti, quasi urla dal panico."),
'pianto':("Mamma, ti prego, torna a casa. Ho paura, ho tanta paura. C'è qualcuno dietro la porta, e parla come te.",B+"Sta piangendo di paura: voce rotta dal pianto, singhiozzi, tira su col naso."),
'mamma':("Giulia, amore, sono la mamma. Dai, aprimi, che fa freddo. Ho dimenticato le chiavi in macchina. Con chi stai parlando?","Donna italiana di 43 anni, nata e cresciuta in Italia, madrelingua, accento italiano autentico, parlata spontanea e quotidiana. Voce calda e adulta di una mamma che parla alla figlia attraverso una porta: dolce, ma troppo calma, un po' inquietante.")}
K=list(S); m=Qwen3TTSModel.from_pretrained(D+'/qm',device_map='cpu',dtype=torch.bfloat16)
for s in range(21,26):
    torch.manual_seed(s); w,sr=m.generate_voice_design(text=[S[k][0] for k in K],language=['Italian']*5,instruct=[S[k][1] for k in K],max_new_tokens=170)
    for k,x in zip(K,w): sf.write(f'{D}/ep4/ref/{k}_{s}.wav',x,sr)
    print('giro',s,flush=True)
import json; json.dump({k:v[0] for k,v in S.items()},open(D+'/ep4/ref/testi.json','w'))
print('FINITO')
