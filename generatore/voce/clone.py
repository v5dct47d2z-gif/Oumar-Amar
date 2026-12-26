import sys,time,json,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D=sys.argv[1]; N=3
m=Qwen3TTSModel.from_pretrained(D+'/qb',device_map='cpu',dtype=torch.bfloat16)
G=m.create_voice_clone_prompt(ref_audio=D+'/cand/g1.wav',ref_text="Stanotte mi ha scritto il mio stesso numero. Diceva: non aprire la porta. Ti prego, dimmi chi sei! Allora chi c'è qui sotto?")
U=m.create_voice_clone_prompt(ref_audio=D+'/cand/luca.wav',ref_text="Ciao, sono io, Luca. Sono qui sotto. Mi apri? Dai, fa freddo. So che sei sveglia.")
E={'Cosa?!':'Cosa?! Cosa?!','Cosa faccio?':'Cosa faccio?! Cosa faccio?!','A Milano.':'A Milano...','È dietro la porta!':'È... è dietro la porta!','Sono te.':'Sono... te.'}
L=json.load(open(D+'/lines/lines.json'))
for l in L: l['x']=E.get(l['x'],l['x'])
t=time.time()
for k in range(N):
    torch.manual_seed(100+k)
    w,sr=m.generate_voice_clone(text=[l['x'] for l in L],language=['Italian']*len(L),voice_clone_prompt=[(U if l['w'] in 'LD' else G)[0] for l in L],max_new_tokens=70)
    for i,x in enumerate(w): sf.write(f'{D}/takes/{i:02d}_{k}.wav',x,sr)
    print(k,time.time()-t,flush=True)
json.dump(L,open(D+'/takes/lines.json','w'),ensure_ascii=False)
