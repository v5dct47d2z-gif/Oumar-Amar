from PIL import Image,ImageFilter
import numpy as np
b4=np.asarray(Image.open('th/male-adult-04_1.png').convert('RGB')).astype(float); b12=np.asarray(Image.open('th/male-adult-12_1.png').convert('RGB')).astype(float)
S=2048; o=b4.copy()
r,g,b=[o[...,i] for i in range(3)]; lum=o.mean(-1)
teal=(b>r*1.35)&(b>40)|((r>g*1.5)&(b>g*1.3)&(r>60)); m=np.asarray(Image.fromarray((teal*255).astype('uint8')).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(2))).astype(float)[...,None]/255
o=o*(1-m)+np.clip(150+(lum[...,None]-80)*.7,120,225)*m
dark=(lum<75)[...,None]&(~teal)[...,None]; yy=np.arange(S)[:,None]/S
o=np.where(dark,lum[...,None]*np.array([.50,.51,.55]),o)
# cappuccio e fodera grigi -> neri, scarpe bianche restano
cap=((yy>.16)&(yy<.72)&(lum>95)&~teal)|((yy>.83)&(lum>60)&(np.arange(S)[None]/S>.30)&(np.arange(S)[None]/S<.64)&~teal&(np.abs(r-b)<30)&(yy>.84)&(np.arange(S)[None]/S>.345))
o=np.where(cap[...,None],lum[...,None]*.24,o)
X=np.arange(S)[None]/S; mano=((yy>.825)&((X<.235)|(X>.765)))[...,None]
o=np.where(mano,b12*np.array([.66,.60,.58]),o)
Image.fromarray(np.clip(o,0,255).astype('uint8')).save('tx/io_corpo.jpg',quality=93)
h=np.asarray(Image.open('th/male-adult-12_3.png').convert('RGB')).astype(float); h2=h*np.array([.74,.68,.67])
e=(yy>.57)&(X<.37); h2=np.where(e[...,None],h,h2); Image.fromarray(np.clip(h2,0,255).astype('uint8')).save('tx/io_testa.jpg',quality=93)
Image.open('th/male-adult-12_2.png').convert('RGB').save('tx/io_testa_n.jpg',quality=93)
