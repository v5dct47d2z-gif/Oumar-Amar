# uso: immagini.py modello.safetensors lista.json cartella_uscita
import sys,json,time,torch
from diffusers import StableDiffusionXLPipeline,StableDiffusionXLImg2ImgPipeline,DPMSolverSinglestepScheduler
from PIL import Image
torch.set_num_threads(4); M,LS,O=sys.argv[1:4]
DT=torch.bfloat16 if any(k in open('/proc/cpuinfo').read() for k in ('avx512_bf16','amx_bf16')) else torch.float32 # senza bf16 nel processore, float32 e' 4 volte piu' veloce
NEG="cartoon, anime, cute, bright, daylight, text, watermark, logo, blood, gore, wound, extra fingers, deformed hands, nude, cleavage, makeup, glamour, blurry"
if __import__("os").environ.get("STILE"): NEG="cartoon, anime, text, watermark, logo, deformed, blurry, illustration"
import os
ST=os.environ.get("STILE",", cinematic horror film still, photorealistic, very dark, low key lighting, deep shadows, cold blue tones, film grain, 35mm")
J=[j for j in json.load(open(LS)) if not os.path.exists(f"{O}/{j['id']}.png")] # salta quelle gia' fatte
import subprocess
FA=sys.argv[4] if len(sys.argv)>4 else ''
# tre fasi in processi separati: testi, disegno e decodifica insieme non entrano in 15 GB
if not FA:
    for f in ('testi','disegno','foto') if J else ():
        if f=='testi' and os.path.exists(O+'/testi.pt'): continue # ripresa dopo un arresto
        subprocess.run([sys.executable,__file__,M,LS,O,f],check=True)
elif FA=='testi':
    p=StableDiffusionXLPipeline.from_single_file(M,unet=None,torch_dtype=torch.float32); p.vae.enable_tiling(); R={}
    for j in J:
        with torch.no_grad():
            R[j['id']]=p.encode_prompt(j['p']+ST,negative_prompt=NEG,device='cpu')
            if 'da' in j:
                im=Image.open(f"{O}/{j['da']}.png").convert('RGB')
                if 'crop' in j: im=im.crop(j['crop'])
                R['da_'+j['id']]=p.vae.encode(p.image_processor.preprocess(im.resize((j.get('w',768),j.get('h',1344))))).latent_dist.mode()*p.vae.config.scaling_factor
    torch.save(R,O+'/testi.pt')
elif FA=='disegno':
    EMB=torch.load(O+'/testi.pt')
    p=StableDiffusionXLPipeline.from_single_file(M,text_encoder=None,text_encoder_2=None,torch_dtype=DT)
    p.scheduler=DPMSolverSinglestepScheduler.from_config(p.scheduler.config,use_karras_sigmas=True); p.set_progress_bar_config(disable=True)
    q=StableDiffusionXLImg2ImgPipeline(**p.components); q.set_progress_bar_config(disable=True)
    for j in J:
        if os.path.exists(f"{O}/{j['id']}.lat"): continue
        t=time.time(); g=torch.Generator().manual_seed(j['seed']); e=[x.to(DT) for x in EMB[j['id']]]
        e=dict(prompt_embeds=e[0],negative_prompt_embeds=e[1],pooled_prompt_embeds=e[2],negative_pooled_prompt_embeds=e[3],guidance_scale=float(os.environ.get('CFG','2')),generator=g,output_type='latent')
        l=(q(**e,image=EMB['da_'+j['id']].to(DT),strength=j['f'],num_inference_steps=j.get('n',12)) if 'da' in j else p(**e,width=j.get('w',768),height=j.get('h',1344),num_inference_steps=j.get('n',8))).images
        torch.save(l.float(),f"{O}/{j['id']}.lat"); print(j['id'],round(time.time()-t),'s',flush=True)
else:
    from diffusers.image_processor import VaeImageProcessor
    v=StableDiffusionXLPipeline.from_single_file(M,unet=None,text_encoder=None,text_encoder_2=None,torch_dtype=torch.float32).vae; v.enable_tiling()
    for j in J:
        with torch.no_grad(): x=v.decode(torch.load(f"{O}/{j['id']}.lat")/v.config.scaling_factor).sample
        VaeImageProcessor().postprocess(x)[0].save(f"{O}/{j['id']}.png"); os.remove(f"{O}/{j['id']}.lat"); print('foto',j['id'],flush=True)
    os.remove(O+'/testi.pt')
