import sys,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(3); D=sys.argv[1]
T="Ascoltami. Nessuno si alzerà dal letto al posto tuo. Sei stanco? Anche gli altri sono stanchi. Ma loro si alzano. Adesso tocca a te."
I=["Uomo italiano di 30 anni, madrelingua, nato e cresciuto a Milano. Voce da baritono molto grave, calda e profonda, tono basso. Parla in italiano autentico, naturale, come un fratello maggiore che ti guarda negli occhi: calmo, diretto, serio, intenso. Vicino al microfono, pause vere.",
"Uomo italiano di 45 anni, madrelingua, doppiatore romano di film d'azione. Voce da basso, molto profonda, ruvida, graffiata. Pronuncia italiana perfetta. Tono duro e autoritario, rabbia trattenuta, scandisce le parole senza urlare.",
"Deep, low-pitched male bass voice, native Italian speaker from Italy, 35 years old, chest resonance, slightly raspy. Authentic Italian intonation and rhythm. Stern coach scolding you in a low, controlled, intense voice, very close to the microphone."]
m=Qwen3TTSModel.from_pretrained(D+'/qm',device_map='cpu',dtype=torch.bfloat16)
for s in(11,12,13):
    torch.manual_seed(s); w,sr=m.generate_voice_design(text=[T]*3,language=['Italian']*3,instruct=I,max_new_tokens=190)
    for i,x in enumerate(w): sf.write(f'{D}/voci/q/d{i}_{s}.wav',x,sr)
    print('giro',s,flush=True)
