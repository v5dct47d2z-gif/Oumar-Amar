# prepara i ritagli dalle immagini dell'utente: cancella etichette e fumetti, poi ingrandisce
import cv2, numpy as np
U='/root/.claude/uploads/7593b8a4-a5e8-5102-baa4-1c95aff17901/'
I={1:'204d7c56',2:'6cfef84f',3:'99e5ef96',4:'fdb17c91',5:'3a3cee88',6:'620d120c'}
im={k:cv2.imread(U+v+'-image.png') for k,v in I.items()}
MASK={2:[(750,298,905,380),(1113,323,1273,428),(1300,378,1458,466)],5:[(594,533,752,612),(1064,165,1224,240),(250,434,460,582)],3:[(337,198,521,232),(733,166,829,202),(1054,238,1171,276),(501,440,594,477),(950,487,1060,525),(637,601,766,639),(12,135,147,446),(30,18,345,102)],4:[(1036,60,1060,60)],6:[],1:[]}
for k,b in MASK.items():
    m=np.zeros(im[k].shape[:2],np.uint8)
    for x0,y0,x1,y1 in b: m[y0:y1,x0:x1]=255
    if b: im[k]=cv2.inpaint(im[k],m,9,cv2.INPAINT_TELEA)
def cr(n,k,x0,y0,x1,y1,w,h):
    c=im[k][y0:y1,x0:x1]; r=w/h; H,W=c.shape[:2]
    if W/H>r: d=int(W-H*r)//2; c=c[:,d:W-d]
    else: H2=int(W/r); c=c[:H2]
    cv2.imwrite(f'a/{n}.png',cv2.resize(c,(w,h),interpolation=cv2.INTER_CUBIC))
P=(704,1152)
cr('o_piazza',6,545,80,991,810,*P); cr('o_portone',2,330,100,750,787,*P); cr('o_via',2,890,100,1290,755,*P); cr('o_casa',5,575,0,985,670,*P)
cr('o_bar',4,1000,62,1300,553,*P); cr('o_parco',3,790,400,1130,941,*P); cr('o_hero',3,0,236,430,941,*P)
V=(640,832)
cr('o_marco',4,620,165,955,600,*V)
for n,x in (('giulia',(501,686)),('lorenzo',(698,880)),('rossi',(897,1080)),('elena',(1091,1276))):
    c=im[1][15:110,x[0]+4:x[1]-4]; H,W=c.shape[:2]   # sotto c'e' il testo: si allunga il busto, il modello lo ridisegna
    w=int((x[1]-x[0])*.72); d=(W-w)//2 ; c=c[:,d:d+w]; b=c[-14:]; giu=int(w*832/640)-H
    c=np.vstack([c,cv2.resize(b,(w,giu),interpolation=cv2.INTER_CUBIC)]); cv2.imwrite(f'a/o_{n}.png',cv2.resize(c,V,interpolation=cv2.INTER_CUBIC))
c=im[3][100:941,150:1420]; c=cv2.resize(c,None,fx=1.6,fy=1.6,interpolation=cv2.INTER_LANCZOS4); g=cv2.GaussianBlur(c,(0,0),2); c=cv2.addWeighted(c,1.5,g,-.5,0); cv2.imwrite('citta.jpg',c,[cv2.IMWRITE_JPEG_QUALITY,80])
# busti: il ritaglio finisce al collo, si disegna una sagoma di vestito che il modello poi trasforma
COL={'giulia':((40,34,30),(250,445)),'lorenzo':((38,32,30),(215,400)),'rossi':((70,66,62),(230,420)),'elena':((205,210,214),(250,440))}
for n,x in (('giulia',(501,686)),('lorenzo',(698,880)),('rossi',(897,1080)),('elena',(1091,1276))):
    a=cv2.imread(f'a/o_{n}.png'); c,(l,r)=COL[n]; y=455
    f=cv2.GaussianBlur(a[:y],(0,0),40); a[y:]=cv2.resize(f[-60:],(640,832-y)); p=np.array([[l,y-14],[r,y-14],[590,y+95],[640,832],[0,832],[50,y+95]]); m=np.zeros(a.shape[:2],np.uint8); cv2.fillPoly(m,[p],255); m=cv2.GaussianBlur(m,(0,0),5)[...,None]/255.
    s=np.full_like(a,c); no=np.random.default_rng(1).normal(0,9,a.shape[:2]); s=np.clip(s+cv2.GaussianBlur(no,(0,0),6)[...,None]*4,0,255); a=(a*(1-m)+s*m).astype(np.uint8); cv2.imwrite(f'a/o_{n}.png',a)
a=cv2.imread('a/o_marco.png'); a[770:]=cv2.resize(a[740:768],(640,62)); cv2.imwrite('a/o_marco.png',a)
