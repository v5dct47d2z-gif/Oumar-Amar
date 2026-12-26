import sys,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D=sys.argv[1]; torch.manual_seed(5)
m=Qwen3TTSModel.from_pretrained(D+'/qm',device_map='cpu',dtype=torch.bfloat16)
w,sr=m.generate_voice_design(text="Ciao, sono io, Luca. Sono qui sotto. Mi apri? Dai, fa freddo. So che sei sveglia.",language='Italian',instruct="Ragazzo italiano di 15 anni, madrelingua, accento italiano naturale e dizione chiara. Voce maschile giovane, calma, troppo tranquilla, parla piano al telefono di notte. Recitazione realistica.",max_new_tokens=160)
sf.write(D+'/cand/luca.wav',w[0],sr)
