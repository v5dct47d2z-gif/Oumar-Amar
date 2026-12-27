# uso: anima.py cartella_ltx lista.json cartella_immagini cartella_uscita   (immagine -> video, LTX-Video 2B distilled)
import sys,json,time,gc,os,torch
from PIL import Image
from transformers import T5EncoderModel,T5Config,T5Tokenizer
from safetensors.torch import load_file
torch.set_num_threads(4); M,LS,I,O=sys.argv[1:]; J=[j for j in json.load(open(LS)) if not os.path.exists(f"{O}/{j['id']}.mp4")]
E=M+'/emb.pt'; emb=torch.load(E) if os.path.exists(E) else {}
if any(j['p'] not in emb for j in J):
    c=T5Config.from_json_file(M+'/text_encoder/config.json'); tk=T5Tokenizer.from_pretrained(M+'/tokenizer')
    with torch.device('meta'): te=T5EncoderModel(c)
    sd={k:v.to(torch.bfloat16) for k,v in load_file(M+'/t5.safetensors').items()}
    sd['encoder.embed_tokens.weight']=sd['shared.weight']; print(te.load_state_dict(sd,strict=False,assign=True)); te.eval()
    for j in J:
        t=tk(j['p'],padding='max_length',max_length=128,truncation=True,return_tensors='pt')
        with torch.no_grad(): emb[j['p']]=(te(t.input_ids,attention_mask=t.attention_mask)[0].clone(),t.attention_mask.clone())
    torch.save(emb,E); del te,sd; gc.collect(); print('testi ok',flush=True)
from diffusers import LTXImageToVideoPipeline,LTXVideoTransformer3DModel,AutoencoderKLLTXVideo,FlowMatchEulerDiscreteScheduler
from diffusers.utils import export_to_video
class Sch(FlowMatchEulerDiscreteScheduler): # passi del modello distillato
    def set_timesteps(self,num_inference_steps=None,device=None,sigmas=None,mu=None,timesteps=None):
        super().set_timesteps(sigmas=[1,.99375,.9875,.98125,.975,.909375,.725,.421875],device=device)
DT=torch.bfloat16 if any(k in open('/proc/cpuinfo').read() for k in ('avx512_bf16','amx_bf16')) else torch.float32 # senza bf16 nel processore, float32 e' 4 volte piu' veloce
tr=LTXVideoTransformer3DModel.from_single_file(M+'/ltx.safetensors',torch_dtype=DT)
va=AutoencoderKLLTXVideo.from_single_file(M+'/ltx.safetensors',torch_dtype=DT)
p=LTXImageToVideoPipeline(scheduler=Sch(),vae=va,text_encoder=None,tokenizer=None,transformer=tr); va.enable_tiling()
for j in J:
    t=time.time(); a,b=emb[j['p']]
    im=Image.open(f"{I}/{j['img']}.png").convert('RGB')
    if j.get('flip'): im=im.transpose(Image.FLIP_LEFT_RIGHT)
    if 'crop' in j: im=im.crop(j['crop'])
    f=p(image=im.resize((544,960),Image.LANCZOS),prompt_embeds=a,prompt_attention_mask=b,width=544,height=960,num_frames=j['n'],frame_rate=24,num_inference_steps=8,guidance_scale=1.0,decode_timestep=.05,decode_noise_scale=.025,generator=torch.Generator().manual_seed(j.get('seed',1)),max_sequence_length=128).frames[0]
    export_to_video(f,f"{O}/{j['id']}.mp4",fps=24,quality=9); print(j['id'],round(time.time()-t),'s',flush=True)
