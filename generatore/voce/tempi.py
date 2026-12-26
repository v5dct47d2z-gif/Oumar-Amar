import json,sys,subprocess,wave
d,o,k=sys.argv[1],sys.argv[2],float(sys.argv[3]);J=json.load(open(d+'/tempi.json'));t=.1
for i,l in enumerate(J['L']):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{d}/v{i:02d}.wav','-af',f'atempo={k}',f'{d}/o/v{i:02d}.wav'],check=True)
    l['d']=round(l['d']/k,3);l['t']=round(t,3);t+=l['d']+l['gap']
J['fine']=round(t,1);json.dump(J,open(o,'w'),ensure_ascii=False);print('durata',t)
