# uso: scarti.py rapporto.json rifare.json   (testi senza ancora una presa buona)
import sys,json
R=json.load(open(sys.argv[1])); M={}
for h,d,a,t in R.values(): M.setdefault(t,[]).append(70<=h<=148 and a>=-1.5 and d>=max(.6,len(t)/24))
B=[t for t,v in M.items() if not any(v)]; json.dump(B,open(sys.argv[2],'w'),ensure_ascii=False); print('da rifare',len(B),flush=True)
