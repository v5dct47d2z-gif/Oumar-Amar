# uso: pronuncia.py modello episodio.json cartella_prese uscita.json  (modello: jonatasgrosman/wav2vec2-large-xlsr-53-italian)
# Quanto i suoni somigliano a quelli di italiani madrelingua (piu' vicino a 0 = meglio)
# Riferimenti: voce scelta dall'utente -0.16 ; voce rifiutata -0.37 ; Giulia ep. 3 -0.53
import sys,json,re,subprocess,numpy as np,torch
from transformers import Wav2Vec2ForCTC
torch.set_num_threads(4); M=sys.argv[1]; V=json.load(open(M+'/vocab.json')); m=Wav2Vec2ForCTC.from_pretrained(M).eval()
pad=V.get('<pad>',0); nz=lambda s:re.sub(r'\s+','|',re.sub(r"[^a-zàèéìòù' ]",' ',s.lower().replace('’',"'")).strip())
def score(p,t):
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'<f4').copy()
    x=(x-x.mean())/(x.std()+1e-7)
    with torch.no_grad(): lp=m(torch.tensor(x)[None]).logits.log_softmax(-1)[0]
    y=torch.tensor([V[c] for c in nz(t) if c in V])
    f=torch.nn.functional.ctc_loss(lp[:,None],y[None],torch.tensor([len(lp)]),torch.tensor([len(y)]),blank=pad,reduction='sum').item()
    b=lp.max(-1).values.sum().item(); return -(f)/len(y), (-f-b)/len(y)
if __name__=='__main__':
    import glob
    L=json.load(open(sys.argv[2])); R={}
    for i,l in enumerate(L):
        if not l['x']: continue
        for p in sorted(glob.glob(f'{sys.argv[3]}/{i:02d}_*.wav')): R[p.split('/')[-1]]=round(score(p,l['x'])[0],3)
        v=[b for a,b in R.items() if a.startswith(f'{i:02d}_')]; print(i,l['w'],l.get('e'),v,flush=True)
    json.dump(R,open(sys.argv[4],'w'))
