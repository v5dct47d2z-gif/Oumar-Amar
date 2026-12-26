import sys,soundfile as sf
from kokoro_onnx import Kokoro
D=sys.argv[1]; k=Kokoro(D+'/voci/km/m.onnx',D+'/voci/km/v.bin')
print([v for v in k.get_voices() if v[0]=='i'])
T="Ascoltami. Nessuno si alzerà dal letto al posto tuo. Sei stanco? Anche gli altri sono stanchi. Ma loro si alzano. Adesso tocca a te."
x,sr=k.create(T,voice='im_nicola',speed=.95,lang='it'); sf.write(D+'/voci/k/nicola.wav',x,sr); print(len(x)/sr)
