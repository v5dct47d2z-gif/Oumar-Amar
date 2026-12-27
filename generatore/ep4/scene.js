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

const COL={G:'#FFFFFF',Z:'#FFB3B3',M:'#FFD27A'};
// parole chiave in rosso
const KEY=new Set('mamma voce aprire nessuno spioncino capelli spalle giri giro mano messaggio autostrada vera scritto apri aprirai aperto apro vattene'.split(' '));
const nz=w=>w.toLowerCase().replace(/[^a-zàèéìòù]/g,'');
// sottotitoli: gruppi corti, ogni parola si accende quando la voce la dice
const CH=L.map(l=>{const R=[];if(!l.x||!l.p)return R;let c=[];const len=a=>a.reduce((n,w)=>n+w[0].length+1,0);for(const w of l.p){if(c.length&&len(c)+w[0].length>17){R.push(c);c=[]}c.push(w);if(/[.!?]$/.test(w[0])){R.push(c);c=[]}}if(c.length)R.push(c);return R});
function sub(i,t){const l=L[i];if(!l.x||t>l.t+l.d+.35)return;const c=CH[i].filter(c=>t>=c[0][1]-.05).pop();if(!c)return;let s=104;F(900,s);const full=c.map(w=>w[0]).join(' ');let w=g.measureText(full).width;if(w>860){s*=860/w;w=860}F(900,s);const sp=g.measureText(' ').width,p=out((t-c[0][1]+.05)/.12);g.save();g.translate(540,1450);g.scale(.88+.12*p,.88+.12*p);g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';let x=-w/2;for(const [q,q0] of c){const on=t>=q0-.05,ww=g.measureText(q).width,b=on?1+.10*(1-out((t-q0+.05)/.18)):1;g.save();g.translate(x+ww/2,0);g.scale(b,b);g.translate(-ww/2,0);g.globalAlpha=on?1:.38;g.lineWidth=24;g.strokeStyle='rgba(0,0,0,.9)';g.strokeText(q,0,0);g.fillStyle=on&&KEY.has(nz(q))?'#FF3B47':COL[l.w]||'#fff';g.fillText(q,0,0);g.restore();x+=ww+sp}g.restore()}
F(600,58);const B=[{t:-9,w:'X',x:'Falle una domanda.'},{t:-8,w:'X',x:'Si chiamava Nuvola.',k:1},...L.filter(l=>l.v=='chat')].map(m=>{const R=wrap(m.x.replace(/'/g,'’'),680);return{t:m.t,s:m.w=='G'?'R':'L',R,k:m.k,w:Math.max(...R.map(l=>g.measureText(l).width))+84,h:R.length*74+52}});
const chatL=L.filter(l=>l.v=='chat');
function chat(t){g.fillStyle='#0B0E17';g.fillRect(-60,-60,W+120,H+120);const vis=B.filter(b=>t>=b.t);
 const nx=chatL.find(l=>l.t>t),pv=chatL.filter(l=>l.t<=t).pop();const seg=L[L.indexOf(nx)-1];const ty=nx&&nx.w=='X'&&seg&&seg.v=='chat'&&pv&&t>pv.t+pv.d*.7&&t>nx.t-1.9;
 let y=1440;if(ty)y-=130;
 for(let i=vis.length-1;i>=0;i--){const b=vis[i],p=out((t-b.t)/.2),h=(b.h+(i&&vis[i-1].s==b.s?14:34))*p;y-=h;if(y<120)break;const x=b.s=='L'?90:990-b.w,ax=b.s=='L'?90:990;g.save();g.translate(ax,y+b.h);g.scale(.6+.4*p,.6+.4*p);g.translate(-ax,-y-b.h);g.globalAlpha=p*(i<vis.length-3?.5:1);rr(x,y,b.w,b.h,46,b.k?'#C4152B':b.s=='L'?'#262C3D':'#3D6BFF');b.R.forEach((l,j)=>T(l,x+42,y+63+j*74,600,58,'#fff'));g.restore()}
 if(ty){rr(90,1326,190,100,50,'#262C3D');for(let k=0;k<3;k++){g.globalAlpha=.35+.65*Math.max(0,Math.sin(t*8-k*.9));g.beginPath();g.arc(140+k*45,1376,13,0,7);g.fillStyle='#fff';g.fill()}g.globalAlpha=1}
 g.fillStyle='#141926';g.fillRect(-60,-60,W+120,430);rr(90,215,116,116,58,'#C4152B');T('?',148,277,800,68,'#fff','center');T('Il mio numero',236,248,800,52,'#fff');T(ty?'sta scrivendo…':'online',236,308,500,38,ty?'#6EE7A0':'#98A0B5');T('02:58',990,272,800,62,'#FF5468','right');vig(.5,'150,0,20')}


// inquadrature: [clip, inizio, zoom, cx, cy, movimento x, movimento y]
const USE={1:['sollievo',0,1.06,540,760,0,-10],3:['corridoio',0,1.05,540,900,0,0],4:['peek',.1,1.2,540,740,12,0],5:['handle',0,1.05,600,800,0,8],6:['giulia',1.0,1.12,540,800,0,-8],7:['occhio',0,1.05,540,820,10,0],8:['spalle',0,1.0,540,900,0,0],9:['spalle',1.0,1.45,540,760,0,0],10:['orecchio',0,1.06,540,820,-10,0],11:['spalle',.4,1.9,540,640,0,0],12:['mano',0,1.05,540,900,0,8],14:['auto',0,1.05,540,900,0,0],15:['pianto',0,1.06,540,780,0,-8],19:['giulia',1.9,1.35,540,740,0,0],20:['spalle2',0,1.04,540,860,0,0]};
const STILL={0:['chiave',1.05,1.22,384,560],2:['floor1',1.05,1.2,384,900],16:['chiave',1.2,1.65,384,520],17:['floor1',1.45,1.75,384,1000]};
const FL=[['spalle2',1.6,1.35],['close',.6,1.5],['pianto',1.0,1.4],['spalle2',2.0,1.9]];
const PEEP={8:.98,9:1.12,11:1.12};
const pp=(x,m)=>{x=x%(2*m);return x>m?2*m-x:x};
function idx(t){let i=0;for(let k=0;k<L.length;k++)if(t>=L[k].t-.06)i=k;return i}
function what(t){const i=idx(t),l=L[i],u=t-l.t+.06;
 if(l.v=='shock'){const f=FL[Math.min(3,Math.floor(u/l.d*4))];return{i,u,c:f[0],n:Math.floor(pp(f[1]+u%.33,CL[f[0]]/30-.05)*30),z:f[2],cx:540,cy:760,mx:0,my:0}}
 const q=USE[i];return q?{i,u,c:q[0],n:Math.floor(pp(q[1]+u,CL[q[0]]/30-.05)*30),z:q[2]+(CL[q[0]]>=200?.075:.045)*u,cx:q[3],cy:q[4],mx:q[5],my:q[6]}:{i,u}}
window.need=t=>{const w=what(t);return w.c?[w.c,w.n]:null};
function bubble(s,y,a,name='Mamma'){g.save();g.globalAlpha=cl(a);const k=.8+.2*out(a);g.translate(540,y);g.scale(k,k);g.translate(-540,-y);rr(80,y-105,860,210,54,'rgba(38,44,61,.96)');rr(116,y-62,124,124,62,'#E8A23A');T('M',178,y+3,800,70,'#fff','center');T(name,272,y-36,800,50,'#fff');T('ora',890,y-36,500,36,'#98A0B5','right');F(500,46);T(s,272,y+34,500,46,'#E6E9F2');g.restore()}
// telefono: schermata di blocco con la notifica di mamma
function lock(t,u){g.fillStyle='#070A12';g.fillRect(-90,-90,W+180,H+180);const G=g.createRadialGradient(540,700,50,540,800,1000);G.addColorStop(0,'rgba(70,100,170,.55)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(-90,-90,W+180,H+180);T('02:58',540,520,300,230,'#fff','center');T('domenica',540,680,500,52,'#C9CEDB','center');const m=L[13].p[4]?L[13].p[4][1]:L[13].t+1;bubble('Nuovo messaggio',900,(t-m)/.22);const b=t>m?Math.exp(-(t-m)*5):0;g.fillStyle=`rgba(180,205,255,${.25*b})`;g.fillRect(-90,-90,W+180,H+180);vig(.75)}
// vista dallo spioncino
function peep(r,t){const R=430*r;g.save();g.fillStyle='#000';g.beginPath();g.rect(-90,-90,W+180,H+180);g.moveTo(540+R,800);g.arc(540,800,R,0,Math.PI*2,true);g.fill();const G=g.createRadialGradient(540,800,R*.55,540,800,R);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(.8,'rgba(0,0,0,.45)');G.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=G;g.beginPath();g.arc(540,800,R+2,0,7);g.fill();g.strokeStyle='rgba(150,120,70,.55)';g.lineWidth=10;g.beginPath();g.arc(540,800,R+6,0,7);g.stroke();g.restore()}
window.draw=(t,img)=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;const w=what(t),{i,u}=w,l=L[i];let a=0;
 if(i==0)for(const k of[.06,.36,.66])if(u>=k)a=Math.max(a,30*Math.exp(-(u-k)*11));
 if(l.w=='K')for(const k of[.4,1.1,1.8])if(u>=k)a=Math.max(a,(26+(k>1.5?16:0))*Math.exp(-(u-k)*11));if(l.k&&i)a=Math.max(a,18*Math.exp(-u*7));if(l.v=='shock')a=16;
 const cut=i&&!l.k&&l.v!='chat'&&l.v!='end'?Math.exp(-u*13):0,dir=i%2?1:-1;
 g.save();g.translate(Math.sin(t*97)*a+dir*70*cut,Math.cos(t*83)*a);
 if(l.v=='chat')chat(t);
 else if(l.v=='mamma_chat')lock(t,u);
 else if(l.v=='end'){g.fillStyle='#000';g.fillRect(-90,-90,W+180,H+180);const d=out((u-.2)/.5);g.globalAlpha=d*.55;pic('chiave',1.08+.02*u,384,560);g.globalAlpha=1;vig(.9);g.globalAlpha=d;
  T('Fine episodio '+N,540,330,600,56,'#C9CEDB','center');T('E tu, avresti',540,450,900,112,'#fff','center');T('aperto?',540,570,900,112,'#fff','center');
  const q=(L[22].p||[]).find(p=>nz(p[0])=='scrivi'),m=q?q[1]:l.t+1.4;[['SÌ','#2FBF71',300],['NO','#C4152B',780]].forEach((q,j)=>{const p=out((t-m-.15-j*.45)/.25);g.globalAlpha=p;rr(q[2]-190,820,380,230,60,q[1]);T(q[0],q[2],940,900,130,'#fff','center')});
  g.globalAlpha=out((t-m-1.1)/.4);T('Scrivi SÌ o NO',540,1170,800,72,'#fff','center');rr(130,1260,820,130,65,'#C4152B');T('Segui · Ep. '+(N+1)+': Sei minuti',540,1328,800,56,'#fff','center');g.globalAlpha=1}
 else{
  const zi=1+.10*cut;
  if(w.c){const z=w.z*zi*(1+.004*Math.sin(t*2.1)),x=cl(540-w.cx*z,W-W*z,0)+cl(w.mx*u+Math.sin(t*1.7)*4,-30*(z-1)*10,30*(z-1)*10),y=cl(860-w.cy*z+w.my*u,H-H*z,0);g.imageSmoothingQuality='high';if(cut)g.fillStyle='#000',g.fillRect(-90,-90,W+180,H+180);g.drawImage(img,x-80*cut-4,y-4,W*z+160*cut+8,H*z+8)}
  else{const s=STILL[i],v=cl(u/(l.d+l.gap));pic(s[0],lerp(s[1],s[2],v)*zi,s[3],s[4])}
  if(PEEP[i]){let f=i==9?.12:0;if(i==11)f=Math.sin(t*41)>.55?.55:0;g.fillStyle=`rgba(0,0,0,${f})`;g.fillRect(-90,-90,W+180,H+180);peep(PEEP[i]*(1+.02*u),t)}
  let f=0;if(i==16||i==2||i==17)f=Math.sin(t*31)>.9?.4:0;else if(l.v=='maniglia')f=Math.sin(t*23)>.93?.35:0;else if(i==20)f=Math.sin(t*37)>.6?.6:0;if(u<.05&&i&&l.k)f=.8;g.fillStyle=`rgba(0,0,0,${f})`;g.fillRect(-90,-90,W+180,H+180);
  g.fillStyle='rgba(20,60,110,.08)';g.fillRect(-90,-90,W+180,H+180);vig(.68);
  if(i==14)bubble('Siamo ancora in autostrada.',460,(u-.05)/.22);
  if(l.w=='K')[.4,1.1,1.8].forEach((k,j)=>{if(u>=k)T('TOC',240+j*300,1320,900,130+50*(1-out((u-k)/.25)),j==2?'#FF3B47':'#fff','center')});
 }
 if(l.v!='chat'&&l.v!='end'){sub(i,t);rr(90,190,200,76,38,'rgba(196,21,43,.95)');T('Ep. '+N,190,230,800,44,'#fff','center')}
 g.restore();grain(t)};
