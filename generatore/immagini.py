# uso: immagini.py modello.safetensors lista.json cartella_uscita
import sys,json,time,torch
from diffusers import StableDiffusionXLPipeline,StableDiffusionXLImg2ImgPipeline,DPMSolverSinglestepScheduler
from PIL import Image
torch.set_num_threads(4); M,LS,O=sys.argv[1:]
p=StableDiffusionXLPipeline.from_single_file(M,torch_dtype=torch.bfloat16)
p.scheduler=DPMSolverSinglestepScheduler.from_config(p.scheduler.config,use_karras_sigmas=True)
p.vae.to(torch.float32); p.vae.enable_tiling(); p.set_progress_bar_config(disable=True)
q=StableDiffusionXLImg2ImgPipeline(**p.components); q.set_progress_bar_config(disable=True)
NEG="cartoon, anime, cute, bright, daylight, text, watermark, logo, blood, gore, wound, extra fingers, deformed hands, nude, cleavage, makeup, glamour, blurry"
if __import__("os").environ.get("STILE"): NEG="cartoon, anime, text, watermark, logo, deformed, blurry, illustration"
import os
ST=os.environ.get("STILE",", cinematic horror film still, photorealistic, very dark, low key lighting, deep shadows, cold blue tones, film grain, 35mm")
for j in json.load(open(LS)):
    t=time.time(); g=torch.Generator().manual_seed(j['seed'])
    if 'da' in j:
        im=Image.open(f"{O}/{j['da']}.png").convert('RGB')
        if 'crop' in j: im=im.crop(j['crop'])
        l=q(prompt=j['p']+ST,negative_prompt=NEG,image=im.resize((768,1344)),strength=j['f'],num_inference_steps=j.get('n',12),guidance_scale=2,generator=g,output_type='latent').images
    else: l=p(prompt=j['p']+ST,negative_prompt=NEG,width=768,height=1344,num_inference_steps=8,guidance_scale=2,generator=g,output_type='latent').images
    p.vae.to(torch.float32)
    with torch.no_grad(): x=p.vae.decode(l.float()/p.vae.config.scaling_factor).sample
    p.image_processor.postprocess(x)[0].save(f"{O}/{j['id']}.png"); print(j['id'],round(time.time()-t),'s',flush=True)
