import sys,time,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D=sys.argv[1]
m=Qwen3TTSModel.from_pretrained(D+'/qm',device_map='cpu',dtype=torch.bfloat16)
T="Stanotte mi ha scritto il mio stesso numero. Diceva: non aprire la porta. Ti prego, dimmi chi sei! Allora chi c'è qui sotto?"
I=["Italian girl, 14 years old, native standard Italian accent, clear pronunciation. She is terrified, alone at night, speaking in a trembling, breathy, hushed voice close to the phone, with shaky breaths and rising panic. Natural, realistic acting, not a narrator.",
"Ragazza italiana di 14 anni, madrelingua, accento italiano naturale e dizione chiara. È terrorizzata: voce giovane e sottile che trema, respiro corto, quasi in lacrime, parla piano per non farsi sentire. Recitazione realistica da film.",
"Teenage Italian girl, 14, native speaker from northern Italy, light young voice. Scared and on the verge of tears, voice cracking, speaking quickly and quietly with real fear. Natural conversational delivery."]
t=time.time(); torch.manual_seed(11)
w,sr=m.generate_voice_design(text=[T]*3,language=['Italian']*3,instruct=I,max_new_tokens=260)
for i,x in enumerate(w): sf.write(f'{D}/cand/g{i}.wav',x,sr); print(i,len(x)/sr)
print('sec',time.time()-t)
