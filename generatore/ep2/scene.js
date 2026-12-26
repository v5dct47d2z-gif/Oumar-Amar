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
const COL={G:'#FFFFFF',Z:'#FF5A5A'};
function sub(l,t){if(!l.x||t>l.t+l.d+.35)return;const p=out((t-l.t+.05)/.15);F(800,78);const R=wrap(l.x,840),n=R.length;g.save();g.translate(540,1420);g.scale(.85+.15*p,.85+.15*p);g.globalAlpha=p;g.lineJoin='round';
 R.forEach((q,i)=>{F(800,78);g.textAlign='center';g.textBaseline='middle';const y=(i-(n-1)/2)*96;g.lineWidth=20;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(q,0,y);g.fillStyle=COL[l.w]||'#fff';g.fillText(q,0,y)});g.restore()}
F(600,58);const B=[{t:-9,w:'X',x:'Non guardare la porta.'},{t:-8,w:'X',x:'Guarda l’armadio.'},...L.filter(l=>l.v=='chat')].map(m=>{const R=wrap(m.x.replace(/'/g,'’'),680);return{t:m.t,s:m.w=='G'?'R':'L',R,k:m.k,w:Math.max(...R.map(l=>g.measureText(l).width))+84,h:R.length*74+52}});
const chatL=L.filter(l=>l.v=='chat');
function chat(t){g.fillStyle='#0B0E17';g.fillRect(-60,-60,W+120,H+120);const vis=B.filter(b=>t>=b.t);
 const nx=chatL.find(l=>l.t>t),pv=chatL.filter(l=>l.t<=t).pop();const seg=L[L.indexOf(nx)-1];const ty=nx&&nx.w=='X'&&seg&&seg.v=='chat'&&pv&&t>pv.t+pv.d*.7&&t>nx.t-1.9;
 let y=1440;if(ty)y-=130;
 for(let i=vis.length-1;i>=0;i--){const b=vis[i],p=out((t-b.t)/.2),h=(b.h+(i&&vis[i-1].s==b.s?14:34))*p;y-=h;if(y<120)break;const x=b.s=='L'?90:990-b.w,ax=b.s=='L'?90:990;g.save();g.translate(ax,y+b.h);g.scale(.6+.4*p,.6+.4*p);g.translate(-ax,-y-b.h);g.globalAlpha=p*(i<vis.length-3?.5:1);rr(x,y,b.w,b.h,46,b.k?'#C4152B':b.s=='L'?'#262C3D':'#3D6BFF');b.R.forEach((l,j)=>T(l,x+42,y+63+j*74,600,58,'#fff'));g.restore()}
 if(ty){rr(90,1326,190,100,50,'#262C3D');for(let k=0;k<3;k++){g.globalAlpha=.35+.65*Math.max(0,Math.sin(t*8-k*.9));g.beginPath();g.arc(140+k*45,1376,13,0,7);g.fillStyle='#fff';g.fill()}g.globalAlpha=1}
 g.fillStyle='#141926';g.fillRect(-60,-60,W+120,430);rr(90,215,116,116,58,'#C4152B');T('?',148,277,800,68,'#fff','center');T('Il mio numero',236,248,800,52,'#fff');T(ty?'sta scrivendo…':'online',236,308,500,38,ty?'#6EE7A0':'#98A0B5');T(t>35?'02:55':'02:54',990,272,800,62,'#FF5468','right');vig(.5,'150,0,20')}
const EYES=[[203,526],[434,523]];
window.draw=t=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;let i=0;for(let k=0;k<L.length;k++)if(t>=L[k].t-.06)i=k;const l=L[i],u=t-l.t+.06,nx=L[i+1];
 let st=i;while(st&&L[st-1].v==l.v)st--;const su=t-L[st].t;
 let a=0;if(l.w=='K')for(const k of[.4,.85,1.3,2.5])if(t>=l.t+k)a=Math.max(a,(k>2?44:28)*Math.exp(-(t-l.t-k)*11));if(l.k)a=Math.max(a,18*Math.exp(-u*8));
 g.save();g.translate(Math.sin(t*97)*a,Math.cos(t*83)*a);const hx=Math.sin(t*1.7)*5,hy=Math.cos(t*1.3)*6;
 if(l.v=='chat')chat(t);
 else if(l.v=='end'){const d=out((t-l.t+.06-.2)/.5);g.fillStyle='#000';g.fillRect(-90,-90,W+180,H+180);g.globalAlpha=d*.35;g.save();g.beginPath();g.rect(0,0,540,H);g.clip();g.translate(-250,0);pic('giulia1',1.12,360,470,1);g.restore();g.save();g.beginPath();g.rect(540,0,540,H);g.clip();g.translate(250,0);pic('cold1',1.12,360,470);g.restore();g.globalAlpha=d;
  T('Fine episodio '+N,540,560,600,58,'#C9CEDB','center');T('Di chi ti fidi?',540,720,900,124,'#fff','center');T('Numero 📱'.replace(' 📱',''),300,900,800,76,'#fff','center');T('o',540,900,700,60,'#C9CEDB','center');T('Ragazza',780,900,800,76,'#FF5A5A','center');g.globalAlpha=out((u-1.8)/.4);rr(150,1060,780,140,70,'#C4152B');T('Segui per l’episodio '+(N+1),540,1133,800,60,'#fff','center');g.globalAlpha=1}
 else{let m;
  if(l.v=='ward')m=pic('ward2',lerp(1.06,1.75,Math.pow(cl(su/2),1.4)),lerp(384,480,cl(su/2)),lerp(650,480,cl(su/2)));
  else if(l.v=='giulia')pic('giulia1',lerp(1.22,1.4,cl(su/4))+.003*Math.sin(t*9),300+hx,470+hy,1);
  else if(l.v=='door')pic('door1',lerp(1.05,1.5,cl(su/3.3)),330,650);
  else if(l.v=='face'){const z=[1.08,1.3,1.18,1.45,1.6,1.75][(i*2+st)%6];pic(i%2?'cold1':'face1',z+.03*u,340+hx,(i%2?430:460)+hy)}
  else if(l.v=='face2')pic('cold1',1.35+.09*u,360+hx,450+hy);
  else if(l.v=='smile'){m=pic('smile1',lerp(1.05,1.75,Math.pow(cl(u/3.4),1.6)),318,560);const e=cl((u-.7)/1.5);if(e>0)for(const p of EYES){const[x,y,s]=m(p);const r=46*s;const G=g.createRadialGradient(x,y,0,x,y,r*1.5);G.addColorStop(0,`rgba(0,0,0,${e})`);G.addColorStop(.6,`rgba(0,0,0,${e})`);G.addColorStop(1,'rgba(0,0,0,0)');g.save();g.translate(x,y);g.scale(1,.62);g.translate(-x,-y);g.fillStyle=G;g.beginPath();g.arc(x,y,r*1.5,0,7);g.fill();g.restore();if(e>=1){g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(x+8*s,y-9*s,2.6*s,0,7);g.fill()}}}
  if(l.v=='giulia'){g.fillStyle='rgba(70,120,255,.10)';g.fillRect(-90,-90,W+180,H+180)}
  let fl=0;if(l.v=='smile')fl=Math.sin(t*53)>.75?.55:0;else if(l.v=='door')fl=Math.sin(t*31)>.93?.4:0;if(su<.09&&st)fl=.8;g.fillStyle=`rgba(0,0,0,${fl})`;g.fillRect(-90,-90,W+180,H+180);vig(.8);
  if(l.w=='K')[.4,.85,1.3].forEach((k,j)=>{if(u>=k)T('TOC',240+j*300,1290,900,120+40*(1-out((u-k)/.25)),'#fff','center')});
  if(l.w=='K'&&u>=2.5){T('TOC!',540,1430,900,170+60*(1-out((u-2.5)/.25)),'#FF5A5A','center')}
  sub(l,t);rr(90,190,200,76,38,'rgba(196,21,43,.95)');T('Ep. '+N,190,230,800,44,'#fff','center')}
 g.restore();grain(t)};
