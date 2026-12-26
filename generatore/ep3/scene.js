// D = tempi.json, IM = immagini, N = numero episodio
const W=1080,H=1920,g=document.querySelector('canvas').getContext('2d');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),out=x=>1-Math.pow(1-cl(x),3),lerp=(a,b,u)=>a+(b-a)*u;
const F=(w,s)=>g.font=`${w} ${s}px Inter`;const L=D.L;
function rr(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function T(s,x,y,w,sz,c,al='left'){F(w,sz);g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y)}
function wrap(s,max){const R=[];let l='';for(const w of s.split(' ')){const n=l?l+' '+w:w;if(g.measureText(n).width>max&&l){R.push(l);l=w}else l=n}R.push(l);return R}
const noise=document.createElement('canvas');noise.width=noise.height=512;{const n=noise.getContext('2d'),d=n.createImageData(512,512);let s=7;for(let i=0;i<d.data.length;i+=4){s=(s*16807)%2147483647;d.data[i]=d.data[i+1]=d.data[i+2]=s%255;d.data[i+3]=17}n.putImageData(d,0,0)}
function grain(t){const k=Math.floor(t*15);g.save();g.globalCompositeOperation='overlay';g.translate(-(k*137%500),-(k*211%500));for(let y=0;y<5;y++)for(let x=0;x<4;x++)g.drawImage(noise,x*512,y*512);g.restore()}
function vig(a,c='0,0,0'){const v=g.createRadialGradient(540,900,450,540,960,1250);v.addColorStop(0,`rgba(${c},0)`);v.addColorStop(1,`rgba(${c},${a})`);g.fillStyle=v;g.fillRect(-90,-90,W+180,H+180)}
// immagine 768x1344 con zoom z centrato su (cx,cy)
function pic(n,z,cx=384,cy=600,flip){const s=H/1344*z;g.save();if(flip){g.translate(W,0);g.scale(-1,1)}const w=768*s,h=1344*s;let x=540-cx*s,y=820-cy*s;x=cl(x,W+30-w,-30);y=cl(y,H+30-h,-30);g.imageSmoothingQuality='high';g.drawImage(IM[n],x,y,w,h);g.restore();return p=>[x+p[0]*s,y+p[1]*s,s]}

const COL={G:'#FFFFFF',Z:'#FF5A5A',P:'#FFB02E'};
// sottotitoli a gruppi di parole
const CH=L.map(l=>{const R=[];if(!l.x)return R;let c='';for(const w of l.x.split(' ')){if(c&&(c+' '+w).length>17){R.push(c);c=w}else c=c?c+' '+w:w;if(/[.!?]$/.test(w)&&c.length>=3){R.push(c);c=''}}if(c)R.push(c);const n=R.reduce((a,s)=>a+s.length+3,0);let t=l.t;return R.map(s=>{const o={s,t};t+=l.d*(s.length+3)/n;return o})});
function sub(i,t){const l=L[i];if(!l.x||t>l.t+l.d+.4)return;const c=CH[i].filter(c=>t>=c.t-.04).pop();if(!c)return;const p=out((t-c.t+.04)/.12);let s=104;F(900,s);const w=g.measureText(c.s).width;if(w>860)s*=860/w;g.save();g.translate(540,1470);g.scale(.8+.2*p,.8+.2*p);F(900,s);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=24;g.strokeStyle='rgba(0,0,0,.9)';g.strokeText(c.s,0,0);g.fillStyle=COL[l.w]||'#fff';g.fillText(c.s,0,0);g.restore()}
F(600,58);const B=[{t:-9,w:'X',x:'Chiedile dov’è.',k:1},{t:-8,w:'X',x:'Quella non sono io.',k:1},...L.filter(l=>l.v=='chat')].map(m=>{const R=wrap(m.x.replace(/'/g,'’'),680);return{t:m.t,s:m.w=='G'?'R':'L',R,k:m.k,w:Math.max(...R.map(l=>g.measureText(l).width))+84,h:R.length*74+52}});
const chatL=L.filter(l=>l.v=='chat');
function chat(t){g.fillStyle='#0B0E17';g.fillRect(-60,-60,W+120,H+120);const vis=B.filter(b=>t>=b.t);
 const nx=chatL.find(l=>l.t>t),pv=chatL.filter(l=>l.t<=t).pop();const seg=L[L.indexOf(nx)-1];const ty=nx&&nx.w=='X'&&seg&&seg.v=='chat'&&pv&&t>pv.t+pv.d*.7&&t>nx.t-1.9;
 let y=1440;if(ty)y-=130;
 for(let i=vis.length-1;i>=0;i--){const b=vis[i],p=out((t-b.t)/.2),h=(b.h+(i&&vis[i-1].s==b.s?14:34))*p;y-=h;if(y<120)break;const x=b.s=='L'?90:990-b.w,ax=b.s=='L'?90:990;g.save();g.translate(ax,y+b.h);g.scale(.6+.4*p,.6+.4*p);g.translate(-ax,-y-b.h);g.globalAlpha=p*(i<vis.length-3?.5:1);rr(x,y,b.w,b.h,46,b.k?'#C4152B':b.s=='L'?'#262C3D':'#3D6BFF');b.R.forEach((l,j)=>T(l,x+42,y+63+j*74,600,58,'#fff'));g.restore()}
 if(ty){rr(90,1326,190,100,50,'#262C3D');for(let k=0;k<3;k++){g.globalAlpha=.35+.65*Math.max(0,Math.sin(t*8-k*.9));g.beginPath();g.arc(140+k*45,1376,13,0,7);g.fillStyle='#fff';g.fill()}g.globalAlpha=1}
 g.fillStyle='#141926';g.fillRect(-60,-60,W+120,430);rr(90,215,116,116,58,'#C4152B');T('?',148,277,800,68,'#fff','center');T('Il mio numero',236,248,800,52,'#fff');T(ty?'sta scrivendo…':'online',236,308,500,38,ty?'#6EE7A0':'#98A0B5');T(t>30?'02:57':'02:56',990,272,800,62,'#FF5468','right');vig(.5,'150,0,20')}

// uso delle clip: [clip, inizio, zoom, cx, cy]  (tempi in secondi)
const USE={0:['eyes',0,1.12,540,860],1:['wide',0,1.25,560,800],2:['peek',0,1.15,540,760],3:['giulia',.9,1.05,540,820],4:['face',0,1.1,540,800],7:['plush',0,1.05,540,960],8:['face',1.2,1.35,540,700],9:['giulia',1.9,1.3,540,760],10:['close',0,1.12,540,860],11:['giulia',0,1.4,520,640],13:['wide',0,1.75,560,740],14:['close',.4,1.35,540,820],16:['handle',0,1.05,600,800]};
const FL=[['handle',2.2,1.3],['close',1.4,1.5],['giulia',1.3,1.5],['eyes',.1,1.7]];
const pp=(x,m)=>{x=x%(2*m);return x>m?2*m-x:x};
function what(t){let i=0;for(let k=0;k<L.length;k++)if(t>=L[k].t-.06)i=k;const l=L[i],u=t-l.t+.06;
 if(l.v=='shock'){const f=FL[Math.min(3,Math.floor(u/l.d*4))];return{i,u,c:f[0],n:Math.floor(pp(f[1]+u%.33,CL[f[0]]/30-.05)*30),z:f[2],cx:540,cy:760}}
 const q=USE[i];return q?{i,u,c:q[0],n:Math.floor(pp(q[1]+u,CL[q[0]]/30-.05)*30),z:q[2]+.035*u,cx:q[3],cy:q[4]}:{i,u}}
window.need=t=>{const w=what(t);return w.c?[w.c,w.n]:null};
window.draw=(t,img)=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;const w=what(t),{i,u}=w,l=L[i];let a=0;
 if(l.w=='K')for(const k of[.4,.85,1.3,2.5])if(u>=k)a=Math.max(a,(k>2?46:30)*Math.exp(-(u-k)*11));if(l.k)a=Math.max(a,20*Math.exp(-u*7));if(l.v=='shock')a=16;
 g.save();g.translate(Math.sin(t*97)*a,Math.cos(t*83)*a);
 if(l.v=='chat')chat(t);
 else if(l.v=='end'){g.fillStyle='#000';g.fillRect(-90,-90,W+180,H+180);const d=out((u-.25)/.5);g.globalAlpha=d*.5;[['giulia1',360,480,1],['cold1',360,470,0],['handle1',330,330,0]].forEach((q,j)=>{g.save();g.beginPath();g.rect(j*360+4,640,352,520);g.clip();g.translate(j*360-360,80);pic(q[0],1.05,q[1],q[2],q[3]);g.restore()});g.globalAlpha=d;
  T('Fine episodio '+N,540,330,600,56,'#C9CEDB','center');T('Chi è la vera',540,450,900,112,'#fff','center');T('Giulia?',540,565,900,112,'#fff','center');
  [['1','Numero','#6FA0FF'],['2','Armadio','#FF5A5A'],['3','Porta','#FFB02E']].forEach((q,j)=>{g.globalAlpha=out((u-.3-j*.55)/.3);T(q[0],180+j*360,800,900,190,q[2],'center');T(q[1],180+j*360,1050,800,70,'#fff','center')});
  g.globalAlpha=out((u-2.4)/.4);T('Scrivi 1, 2 o 3',540,1250,800,72,'#fff','center');rr(150,1330,780,130,65,'#C4152B');T('Segui per l’episodio '+(N+1),540,1398,800,58,'#fff','center');g.globalAlpha=1}
 else{
  if(w.c){const z=w.z*(1+.004*Math.sin(t*2.1)),x=cl(540-w.cx*z,W-W*z,0)+Math.sin(t*1.7)*4*(z>1.06),y=cl(860-w.cy*z,H-H*z,0);g.imageSmoothingQuality='high';g.drawImage(img,x-4,y-4,W*z+8,H*z+8)}
  else pic('door1',lerp(1.08,1.55,cl(u/3.6)),330,650);
  let f=0;if(l.v=='door')f=Math.sin(t*31)>.9?.45:0;else if(i==0)f=Math.sin(t*47)>.86?.5:0;else if(l.v=='handle')f=Math.sin(t*23)>.93?.35:0;if(u<.07&&i)f=.75;g.fillStyle=`rgba(0,0,0,${f})`;g.fillRect(-90,-90,W+180,H+180);
  g.fillStyle='rgba(20,60,110,.10)';g.fillRect(-90,-90,W+180,H+180);vig(.72);
  if(l.w=='K'){[.4,.85,1.3].forEach((k,j)=>{if(u>=k)T('TOC',240+j*300,1300,900,120+40*(1-out((u-k)/.25)),'#fff','center')});if(u>=2.5)T('TOC!',540,1440,900,170+60*(1-out((u-2.5)/.25)),'#FF5A5A','center')}
  sub(i,t);rr(90,190,200,76,38,'rgba(196,21,43,.95)');T('Ep. '+N,190,230,800,44,'#fff','center')}
 g.restore();grain(t)};
