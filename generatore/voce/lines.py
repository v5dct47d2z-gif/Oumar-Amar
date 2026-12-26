import sherpa_onnx as s,sys,json,wave,numpy as np
V,O=sys.argv[1:]; M=V+'/model/'
c=s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=M+'duration_predictor.onnx',text_encoder=M+'text_encoder.onnx',vector_estimator=M+'vector_estimator.onnx',vocoder=M+'vocoder.onnx',tts_json=M+'tts.json',unicode_indexer=M+'unicode_indexer.bin',voice_style=M+'voice.bin'),num_threads=4)); t=s.OfflineTts(c)
L=[(.15,'G','Stanotte mi ha scritto il mio stesso numero.'),(2.9,'X','Non aprire la porta.'),(4.6,'G','Chi sei?'),(6.2,'X','Sono te.'),(7.6,'X','Tra sei minuti.'),(9.4,'G','Che scherzo idiota. Ti blocco.'),(11.6,'X','Tra poco Luca ti scrive: sono qui sotto.'),(15.0,'L','Sono qui sotto. Mi apri?'),(17,'G','Come facevi a saperlo?'),(19,'X',"Perché l'ho già vissuto."),(21,'X','E quello non è Luca.'),(23.2,'G','Adesso lo chiamo.'),(28.2,'G','Ha risposto. Era a letto.'),(30.2,'G','A Milano.'),(32,'G',"Allora chi c'è qui sotto?"),(34.2,'X','Non è più sotto.'),(41.2,'G','È dietro la porta!'),(43.1,'D','So che sei sveglia.'),(46.2,'G','Cosa faccio?'),(48,'X','Quello che io non ho fatto.'),(50.2,'G','Cosa?!'),(54,'X','Non guardare la porta.'),(56.3,'X',"Guarda l'armadio."),(62,'G','La porta, o l\'armadio? Tu cosa faresti?')]
R=[]
for i,(a,w,x) in enumerate(L):
    g=s.GenerationConfig(); g.sid={'G':3,'X':3,'L':7,'D':7}[w]; g.num_steps=16; g.speed={'G':1.0,'X':.88,'L':1.0,'D':.85}[w]*(1.15 if i==6 else 1); g.extra={'lang':'it'}
    o=t.generate(x,g); y=np.array(o.samples); e=np.where(abs(y)>.02)[0]; y=y[max(0,e[0]-900):e[-1]+3500]; y/=abs(y).max()
    q=wave.open(f'{O}/{i:02d}.wav','wb'); q.setparams((1,2,44100,0,'NONE','')); q.writeframes((y*30000).astype('<i2').tobytes()); q.close()
    R.append(dict(t=a,w=w,x=x,d=len(y)/44100))
json.dump(R,open(O+'/lines.json','w'),ensure_ascii=False)
for r in R: print(r['t'],r['w'],round(r['d'],2),r['x'])
