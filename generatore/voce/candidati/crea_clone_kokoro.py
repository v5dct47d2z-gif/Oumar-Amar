import sys,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D=sys.argv[1]
R="Ascoltami. Nessuno si alzerà dal letto al posto tuo. Sei stanco? Anche gli altri sono stanchi. Ma loro si alzano. Adesso tocca a te."
T="Ascoltami! Nessuno si alzerà dal letto al posto tuo. Sei stanco?! Anche gli altri sono stanchi! Ma loro, si alzano. Adesso, tocca a te!"
m=Qwen3TTSModel.from_pretrained(D+'/qb',device_map='cpu',dtype=torch.bfloat16)
a=m.create_voice_clone_prompt(ref_audio=D+'/voci/k/nicola.wav',ref_text=R)[0]
b=m.create_voice_clone_prompt(ref_audio=D+'/voci/k/nicola.wav',x_vector_only_mode=True)[0]
torch.manual_seed(5); w,sr=m.generate_voice_clone(text=[T]*4,language=['Italian']*4,voice_clone_prompt=[a,a,b,b],max_new_tokens=170)
for i,x in enumerate(w): sf.write(f'{D}/voci/k/c{i}.wav',x,sr)
