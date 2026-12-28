// "104 lunedì" : foto realistiche scure, un solo colore (rosso), numeri enormi. D tempi, IM foto, CL clip
const W=1080,H=1920,g=document.querySelector('canvas').getContext('2d'),L=D.L,RO='#FF2B3C',RR='255,43,60';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,u)=>a+(b-a)*u,io=u=>{u=cl(u);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2},out=u=>1-Math.pow(1-cl(u),3),back=u=>{u=cl(u);return 1+2.7*Math.pow(u-1,3)+1.7*Math.pow(u-1,2)};
const glow=(c,b)=>{g.shadowColor=c;g.shadowBlur=b},ng=()=>{g.shadowBlur=0},w_=(i,k)=>L[i].p[k][1];
const at=t=>{let i=0;for(let k=0;k<L.length;k++)if(t>=L[k].t-.08)i=k;return i};
function txt(s,x,y,f,c='#fff',w=900,st=0){g.font=`${w} ${f}px Inter`;g.textAlign='center';g.textBaseline='middle';if(st){g.lineJoin='round';g.lineWidth=st;g.strokeStyle='rgba(0,0,0,.8)';g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)}
const dim=a=>{g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(-90,-90,W+180,H+180)};
const pop=(p,x,y,f)=>{if(p<=0)return;g.save();g.translate(x,y);g.scale(p,p);f();g.restore()};
// cifre a 7 segmenti, come una radiosveglia
const SG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'};
function led(s,cx,cy,h,on=1){const w=h*.52,q=h*.115,sp=h*.24,n=[...s].map(c=>c==':'?h*.2:w),T=n.reduce((a,b)=>a+b,0)+sp*(s.length-1);let x=cx-T/2,y=cy-h/2;g.save();g.lineCap='butt';
 [...s].forEach((c,i)=>{if(c==':'){g.fillStyle=RO;g.globalAlpha=on;glow(RO,h*.16);for(const v of[.3,.7]){g.fillRect(x+n[i]/2-q/2,y+h*v-q/2,q,q)}g.globalAlpha=1}
 else{const m=h/2,S={a:[0,0,w,0],b:[w,0,w,m],c:[w,m,w,h],d:[0,h,w,h],e:[0,m,0,h],f:[0,0,0,m],g:[0,m,w,m]};for(const k in S){const[a,b,d,e]=S[k],o=SG[c].includes(k),r=q*.62;g.strokeStyle=o?RO:'rgba(255,43,60,.07)';if(o)glow(RO,h*.16);else ng();g.lineWidth=q;const dx=Math.sign(d-a)*r,dy=Math.sign(e-b)*r;g.beginPath();g.moveTo(x+a+dx,y+b+dy);g.lineTo(x+d-dx,y+e-dy);g.stroke()}}x+=n[i]+sp});g.restore()}
function sveglia(s,y,h,p=1,on=1,et){pop(p,540,y,()=>{g.fillStyle='rgba(4,4,6,.82)';g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=3;g.beginPath();g.roundRect(-h*1.85,-h*.8,h*3.7,h*1.6,h*.2);g.fill();g.stroke();led(s,0,0,h,on);if(et)txt(et,0,-h*1.08,h*.27,'#fff',800,10)})}
// messaggio scritto sul telefono
function msg(s,y,p,n=99){pop(p,540,y,()=>{g.font='800 68px Inter';const w=g.measureText(s).width+110;glow('rgba(0,0,0,.6)',40);g.fillStyle='#fff';g.beginPath();g.roundRect(-w/2,-74,w,148,[60,60,14,60]);g.fill();ng();g.fillStyle='#0a0a0c';g.textAlign='left';g.textBaseline='middle';g.fillText(s.slice(0,n),-w/2+55,4)})}
// giorno barrato
function giorno(s,t,a,b){const p=back((t-a)/.22);pop(p,540,1370,()=>{txt(s,0,0,132,'#fff',900,26);const q=io((t-b)/.25);if(q>0){g.font='900 132px Inter';const w=g.measureText(s).width/2+36;g.strokeStyle=RO;g.lineWidth=20;g.lineCap='round';glow(RO,26);g.beginPath();g.moveTo(-w,14);g.lineTo(lerp(-w,w,q),lerp(14,-14,q));g.stroke();ng()}})}
// parete di 104 fogli del calendario : 8 colonne x 13 righe
function fogli(n,spenti,t,a0){for(let i=0;i<104;i++){const c=i%8,r=Math.floor(i/8),x=88+c*113+((i*37)%9-4),y=520+r*88+((i*53)%9-4),k=cl((n-i+(n>=104))*.5);if(k<=0)continue;const f=out((spenti*1.6-(Math.abs(c-3.5)+Math.abs(r-6))*.07)/.4);g.save();g.translate(x+50,y+38);g.rotate((((i*71)%11)-5)*.008);g.scale(lerp(1.5,1,k),lerp(1.5,1,k));g.globalAlpha=k*lerp(1,.17,f);g.fillStyle='#e9e6df';g.fillRect(-47,-36,94,72);g.fillStyle=f>.5?'#555':RO;g.fillRect(-47,-36,94,20);g.fillStyle='#15151a';g.font='900 34px Inter';g.textAlign='center';g.textBaseline='middle';g.fillText('LUN',0,12);g.restore()}}
function telefono(V,t,u,q){g.save();g.translate(540,1130);g.rotate(-.03+.012*Math.sin(t));const s=lerp(.9,1.06,out(u));g.scale(s,s);glow('rgba(190,215,255,.75)',120);g.fillStyle='#050507';g.beginPath();g.roundRect(-300,-560,600,1120,70);g.fill();ng();g.save();g.beginPath();g.roundRect(-278,-538,556,1076,52);g.clip();const vv=q/.5,n=Math.floor(vv),off=io((vv-n-.45)/.55)*1076;for(const d of[0,1]){const img=V[(n+d)%V.length];g.save();g.translate(0,-off+d*1076);const z=Math.max(1076/img.height,556/img.width),ww=img.width*z;g.drawImage(img,-ww/2,-538,ww,1076);g.fillStyle='#fff';for(let k=0;k<3;k++){g.globalAlpha=.92;g.beginPath();g.arc(232,120+k*105,30,0,7);g.fill()}g.globalAlpha=1;g.fillStyle=RO;g.beginPath();g.arc(232,120,14,0,7);g.fill();g.restore()}g.restore();g.restore()}
// scene : [inizio, foto, zoom da, zoom a, x, y, luce]
const B=[];const add=(t,n,a,b,x=0,y=0,o={})=>B.push({t,n,a,b,x,y,...o});
add(0,'letto',1.02,1.12,0,0,{cl:1});add(w_(0,4)-.06,'viso',1.05,1.16,0,-20);
add(L[1].t-.06,'dorme',1.04,1.12,10,0);add(w_(1,4)-.06,'divano',1.04,1.12,-12,0);add(w_(1,7)-.06,'borsa',1.04,1.14,0,-10);
add(L[2].t-.06,'letto',1.25,1.42,0,60);
add(L[3].t-.06,'muro',1.02,1.2,0,0);
add(L[5].t-.06,'colpa',1.04,1.22,0,-20,{r:1});
add(L[6].t-.06,'pollice',1.04,1.14,0,0,{r:.6,cl:1});add(w_(6,7)-.06,'pollice',1.5,1.62,0,0,{r:.8,d:.72});
add(L[7].t-.06,'solo',1.04,1.14,0,0,{r:.5});add(w_(7,6)-.06,'solo',1.5,1.6,0,80,{r:.4,d:.6});
add(L[8].t-.06,'viso',1.3,1.36,0,-40,{d:.62});
add(L[9].t-.06,'scarpe',1.2,1.3,0,0,{oy:130});add(w_(9,5)-.05,'corsa',1.02,1.3,0,0,{cl:1});
B.forEach((s,i)=>s.e=B[i+1]?B[i+1].t:D.fine);
const bi=t=>{let i=0;B.forEach((s,k)=>{if(t>=s.t)i=k});return i};
const FP=30;window.need=t=>{const s=B[bi(t)];return s.cl&&CL[s.n]?[s.n,Math.floor((t-s.t)*FP)]:null};
function foto(s,t,img,al=1,ex=1){const u=cl((t-s.t)/(s.e-s.t)),z=lerp(s.a,s.b,u)*ex;g.save();g.globalAlpha=al;g.translate(540+s.x*u,960+s.y*u+(s.oy||0));g.rotate(Math.sin(t*.7)*.004);g.scale(z,z);const k=Math.max(W/img.width,H/img.height);g.imageSmoothingQuality='high';g.drawImage(img,-img.width*k/2,-img.height*k/2,img.width*k,img.height*k);g.restore();if(s.d){g.globalAlpha=al;dim(s.d);g.globalAlpha=1}}
function sopra(t){const i=at(t),l=L[i],u=t-l.t,on=Math.floor(t*2)%2?.25:1;
 if(i==0){const m=w_(0,4)-.06,k=w_(0,13);if(t<m)sveglia('23:47',1330,150,t<.3?1:1,on,'DOMENICA');else if(t>k-.02)msg('Da lunedì inizio',1330,back((t-k)/.2),Math.ceil((t-k)/.035));return}
 if(i==1){if(t<w_(1,4)-.06)giorno('LUNEDÌ',t,l.t,w_(1,3)+.1);else if(t<w_(1,7)-.06)giorno('MARTEDÌ',t,w_(1,4),w_(1,6)+.1);else giorno('MERCOLEDÌ',t,w_(1,7),w_(1,13)+.05);return}
 if(i==2){sveglia('23:47',1290,110,1,on,'DOMENICA');msg('Da lunedì!',1530,back((t-w_(2,2))/.18));return}
 if(i==3){const m=w_(3,9),n=Math.floor(104*io((t-l.t)/(m+.25-l.t)));dim(.45);fogli(104*io((t-l.t)/(m+.25-l.t)),0,t);const p=t>m?1.25+.35*(1-out((t-m)/.25)):1;pop(p,540,1080,()=>{glow('rgba(0,0,0,.95)',70);txt(String(n),0,0,t>m?380:260,'#fff',900,46);ng()});return}
 if(i==4){const m=w_(4,6);dim(.45);fogli(104,t>m?(t-m):0,t);if(t<m-.02){pop(1.25,540,1080,()=>{txt('104',0,0,380,'#fff',900,46)})}else{pop(1+1.6*(1-out((t-m)/.18)),540,1080,()=>{glow(RO,90);txt('0',0,0,760,RO,900,30);ng()});g.globalAlpha=out((t-m-.15)/.2);txt('LUNEDÌ USATI',540,1520,74,'#fff',900,20);g.globalAlpha=1}return}
 if(i==5){const m=w_(5,5);if(t>m)pop(back((t-m)/.18),540,1420,()=>{g.rotate(-.04);g.fillStyle=RO;g.beginPath();g.roundRect(-420,-85,840,170,26);g.fill();txt('"NON HO TEMPO"',0,6,92,'#fff')});return}
 if(i==6){const m=w_(6,7),k=w_(6,11);if(t<m-.06){pop(back(u/.2),540,1330,()=>{txt('3 ORE',0,0,220,'#fff',900,40);txt('OGNI GIORNO',0,150,76,RO,900,22)})}else{const q=io((t-m)/(k+.3-m)),n=Math.round(91*q);for(let j=0;j<91;j++){const c=j%13,r=Math.floor(j/13);g.fillStyle=j<n?RO:'rgba(255,255,255,.08)';if(j<n)glow(RO,14);else ng();g.fillRect(118+c*66,1250+r*42,52,28)}ng();const p=1+.3*(1-out((t-k)/.25))*(t>k?1:0);pop(p,540,900,()=>{glow(RO,60);txt(String(n),0,0,480,'#fff',900,30);ng()});txt('GIORNI',540,1165,96,RO,900,20)}return}
 if(i==7){const m=w_(7,6)-.06;if(t<m){const n=Math.floor((t-l.t)*7)%2;g.save();g.globalCompositeOperation=n?'color-dodge':'multiply';g.fillStyle=n?'rgba(150,95,45,.8)':'rgba(60,75,140,.9)';g.fillRect(-90,-90,W+180,H+180);g.restore();const M=Math.min(3,1+Math.floor((t-l.t)/(m-l.t)*3));pop(1,540,1360,()=>{txt(M+(M>1?' MESI':' MESE'),0,0,190,'#fff',900,38);txt(n?'GIORNO':'NOTTE',0,140,72,RO,900,20)})}else telefono([IM.altri,IM.altri2,IM.altri3],t,(t-m)/.5,t-m);return}
 if(i==8){const m=w_(8,3);const z=t>=m;pop(z?1+.18*(1-out((t-m)/.3)):1,540,1080,()=>{led(z?'00:00':'23:59',0,0,250,on);txt(z?'LUNEDÌ':'DOMENICA',0,-230,74,'#fff',900,18)});return}
 if(i==9){const a=w_(9,2),b=w_(9,3),c=w_(9,5)-.05;if(t<c&&t>a&&t<b)pop(back((t-a)/.2),540,1400,()=>txt('LUNEDÌ',0,0,170,'#fff',900,36));if(t>=b&&t<c)giorno('DOMANI',t,b,w_(9,4)+.12);if(t>=c)pop(1+.9*(1-out((t-c)/.2)),540,1380,()=>{glow(RO,50);txt('ADESSO',0,0,220,'#fff',900,40);ng()});return}
 if(i==10){const m=w_(10,6);dim(.28);if(t>m-.1){const X=['palestra','patente','lavoro','inglese'],q=Math.max(0,t-m-.1),j=Math.floor(q/.8)%4,f=q%.8,n=Math.min(X[j].length,Math.floor(f/.045));pop(back((t-m+.1)/.22),540,1090,()=>{txt('COSA RIMANDI?',0,-170,96,'#fff',900,26);glow('rgba(0,0,0,.6)',40);g.fillStyle='#fff';g.beginPath();g.roundRect(-400,-80,800,160,80);g.fill();ng();g.textAlign='left';g.textBaseline='middle';g.font='800 72px Inter';g.fillStyle='#0a0a0c';const s=X[j].slice(0,n);g.fillText(s,-330,4);if(Math.floor(t*4)%2){g.fillStyle=RO;g.fillRect(-326+g.measureText(s).width,-40,8,80)}});g.globalAlpha=out((t-m-1)/.4);txt('Seguimi per il prossimo.',540,1260,52,'#fff',800,14);g.globalAlpha=1}return}}
// sottotitoli : parole piccole in gruppo, numeri scritti in cifre, parola chiave rossa
const CIF={'ventitré':'23:47','centoquattro':'104','novantuno':'91'},HOT=/^(23:47|lunedì|104|zero|tempo|91|tre|altri|mezzanotte|adesso|inizio|andata|parola|ore|mesi)$/i;
const SUB=L.map((l,i)=>{let p=l.p.map(q=>[CIF[q[0]]||q[0],q[1]]);if(i==0)p.splice(2,2);const R=[];let c=[];p.forEach(q=>{if(c.length&&[...c,q].map(a=>a[0]).join(' ').length>17){R.push(c);c=[]}c.push(q);if(/[.,:?!]$/.test(q[0])||q[0]=='23:47'){R.push(c);c=[]}});if(c.length)R.push(c);return R});
function sub(i,t){const G=SUB[i],l=L[i],z0=L[i+1]?.5:1.6;if(t>l.t+l.d+z0)return;let c=G[0];for(const q of G)if(t>=q[0][1]-.05)c=q;const f=104,p=out((t-c[0][1]+.05)/.12);g.save();g.translate(540,350);g.scale(.86+.14*p,.86+.14*p);const S=a=>HOT.test(a.replace(/[.,?!]/g,'').replace(/:$/,'').replace(/^.*'/,'')),fo=a=>`${S(a)?'italic ':''}900 ${f}px Inter`;let tw=0;const ws=c.map(q=>{g.font=fo(q[0]);const m=g.measureText(q[0]).width;tw+=m;return m}),sp=26;tw+=sp*(c.length-1);const z=Math.min(1,900/tw);g.scale(z,z);let x=-tw/2;g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';c.forEach((q,k)=>{const on=t>=q[1]-.05;g.globalAlpha=on?1:.34;g.font=fo(q[0]);g.lineWidth=20;g.strokeStyle='rgba(0,0,0,.8)';g.strokeText(q[0],x,0);g.fillStyle=S(q[0])?RO:'#fff';g.fillText(q[0],x,0);x+=ws[k]+sp});g.restore()}
const CO=[[()=>w_(0,13),16],[()=>w_(2,2),14],[()=>w_(3,9),20],[()=>w_(4,6),34],[()=>L[5].t,26],[()=>w_(5,5),18],[()=>L[6].t,18],[()=>w_(6,11),30],[()=>L[7].t,20],[()=>w_(8,3),20],[()=>w_(9,5),34]];
window.draw=(t,img)=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;ng();g.fillStyle='#000';g.fillRect(0,0,W,H);const k=bi(t),s=B[k],i=at(t),q=k?cl((t-s.t)/.2):1;let a=i>4&&i<8?2.2:0;for(const[f,p]of CO){const m=f();if(t>m)a+=p*Math.exp(-(t-m)*5)}
 g.save();g.translate(Math.sin(t*97)*a,Math.cos(t*83)*a);
 if(q<1)foto(B[k-1],t,IM[B[k-1].n],1,1+.35*q*q);foto(s,t,img||IM[s.n],q,1+.3*(1-out(q)));
 // luce dello schermo che trema, polvere nell'aria
 if(['letto','viso','pollice'].includes(s.n)&&!s.d){const G=g.createRadialGradient(540,900,40,540,900,900),b=.07+.05*Math.sin(t*9)*Math.sin(t*3.7);G.addColorStop(0,`rgba(170,205,255,${b})`);G.addColorStop(1,'rgba(170,205,255,0)');g.fillStyle=G;g.fillRect(-90,-90,W+180,H+180)}
 for(let j=0;j<34;j++){const v=.3+((j*37)%60)/80,x=((j*197.3+t*26*v+30*Math.sin(t*.6+j))%1180)-50,y=((j*311.7-t*38*v)%2000+2000)%2000-40;g.fillStyle=`rgba(255,255,255,${.06+.16*v})`;g.beginPath();g.arc(x,y,1.2+2.6*v,0,7);g.fill()}
 {const G=g.createLinearGradient(0,0,0,640);G.addColorStop(0,'rgba(0,0,0,.8)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(-90,-90,W+180,740);const F=g.createLinearGradient(0,1150,0,1920);F.addColorStop(0,'rgba(0,0,0,0)');F.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=F;g.fillRect(-90,1150,W+180,900)}
 if(s.r){const G=g.createRadialGradient(540,960,360,540,960,1200);G.addColorStop(0,`rgba(${RR},0)`);G.addColorStop(1,`rgba(${RR},${s.r*(.34+.2*Math.exp(-(t-s.t)*3))})`);g.fillStyle=G;g.fillRect(-90,-90,W+180,H+180)}
 sopra(t);g.restore();sub(i,t);
 const m=w_(9,5);if(t>=m-.05&&t<m+.15){g.fillStyle=`rgba(255,255,255,${.8*(1-(t-m+.05)/.2)})`;g.fillRect(0,0,W,H)}if(t>D.fine-.35){g.fillStyle=`rgba(0,0,0,${cl((t-D.fine+.35)/.35)})`;g.fillRect(0,0,W,H)}};
