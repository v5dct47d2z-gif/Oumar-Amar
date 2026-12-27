# uso (dalla radice del progetto): coppie.py modello_wav2vec cartella_lavoro   (rap2.json, r/) : pala/palla suonano davvero diversi?
import sys,json,hashlib,subprocess; sys.dont_write_bytecode=True; sys.path.insert(0,'generatore/voce'); import pronuncia as p
p.torch.set_num_threads(4)
D=sys.argv[2]+'/'; ID=lambda t:hashlib.md5(t.encode()).hexdigest()[:10]
C=json.loads(subprocess.run(['node','-e',"const s=require('fs').readFileSync('app/italiano/orale.js','utf8');const [a,g]=new Function(s+';return [ACCENTO,GIOCO]')();const o={};a.forEach(x=>x[4].forEach(q=>o[q[0]+'|'+q[2]]=1));g.forEach(q=>o[q.join('|')]=1);console.log(JSON.stringify(Object.keys(o)))"],capture_output=True,text=True).stdout)
R=json.load(open(D+'rap2.json')); male=[]; SC={}
for c in C:
    a,b=c.split('|')
    if a.translate(str.maketrans('àùìò','auio'))==b.translate(str.maketrans('àùìò','auio')): continue
    for t,o in ((a,b),(b,a)):
        P=[k for k in R if k.startswith(ID(t)+'_')]; best=None
        for k in P:
            f=f'{D}r/{k}.wav'; s=p.score(f,t+' '+t)[0]*len(t); z=p.score(f,o+' '+o)[0]*len(o); best=max(best or (-99,),(round(s-z,2),k)); SC.setdefault(t,{}).setdefault(k,[]).append(s-z)
        if best[0]<=0: male.append(t); print(t,'sembra',o,best,flush=True)
print(len(C),'coppie, sbagliate',len(male)); json.dump(male,open(D+'coppie.json','w'))

# per ogni parola: la presa piu' distinta in tutte le sue coppie
json.dump({t:max(v,key=lambda k:min(v[k])) for t,v in SC.items()},open(D+'scelte.json','w'),ensure_ascii=False)
