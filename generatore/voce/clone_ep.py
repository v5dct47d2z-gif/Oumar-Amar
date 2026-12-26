import sys,time,json,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4); D=sys.argv[1]; N=int(sys.argv[5]) if len(sys.argv)>5 else 3; R=sys.argv[2]; EP=sys.argv[3]
m=Qwen3TTSModel.from_pretrained(D+'/qb',device_map='cpu',dtype=torch.bfloat16)
G=m.create_voice_clone_prompt(ref_audio=R+'/giulia.wav',ref_text="Stanotte mi ha scritto il mio stesso numero. Diceva: non aprire la porta. Ti prego, dimmi chi sei! Allora chi c'è qui sotto?")
U=m.create_voice_clone_prompt(ref_audio=R+'/luca.wav',ref_text="Ciao, sono io, Luca. Sono qui sotto. Mi apri? Dai, fa freddo. So che sei sveglia.")
L=json.load(open(EP))
C=m.create_voice_clone_prompt(ref_audio=R+'/giulia.wav',x_vector_only_mode=True) # voce fredda, stesso timbro
I=[i for i,l in enumerate(L) if l['x']]
t=time.time()
for k in range(N):
    torch.manual_seed(100+k)
    w,sr=m.generate_voice_clone(text=[L[i]['x'] for i in I],language=['Italian']*len(I),voice_clone_prompt=[(U if l['w'] in 'LD' else C if l['w'] in 'ZP' else G)[0] for l in (L[i] for i in I)],max_new_tokens=70)
    for i,x in zip(I,w): sf.write(f'{sys.argv[4]}/{i:02d}_{k}.wav',x,sr)
    print(k,time.time()-t,flush=True)

