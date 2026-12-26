const W=1080,H=1920,g=document.querySelector('canvas').getContext('2d');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),out=x=>1-Math.pow(1-cl(x),3),lerp=(a,b,u)=>a+(b-a)*u;
const F=(w,s)=>g.font=`${w} ${s}px Inter`;
const M=[[2.9,'L','Non aprire la porta.'],[4.6,'R','Chi sei?'],[6.2,'L','Sono te.'],[7.6,'L','Tra 6 minuti.'],[9.4,'R','Che scherzo idiota. Ti blocco.'],
[11.6,'L','Tra poco Luca ti scrive: «Sono qui sotto».'],[17,'R','Come facevi a saperlo??'],[19,'L','Perché l’ho già vissuto.'],[21,'L','E quello non è Luca.',1],
[23.2,'R','Adesso lo chiamo.'],[28.2,'R','Ha risposto. Era a letto.'],[30.2,'R','A Milano.'],[32,'R','Allora chi c’è qui sotto?'],[34.2,'L','Non è più sotto.',1],
[41.2,'R','È dietro la porta'],[46.2,'R','COSA FACCIO'],[48,'L','Quello che io non ho fatto.'],[50.2,'R','COSA???'],[54,'L','Non guardare la porta.'],[56.3,'L','Guarda l’armadio.',1]];
const TY=[[5.2,6.2],[6.8,7.6],[10.4,11.6],[18,19],[20,21],[33.1,34.2],[47.1,48],[51.3,54],[55.1,56.3]];
const KN=[38.6,39.05,39.5];
const noise=document.createElement('canvas');noise.width=noise.height=512;{const n=noise.getContext('2d'),d=n.createImageData(512,512);let s=7;for(let i=0;i<d.data.length;i+=4){s=(s*16807)%2147483647;d.data[i]=d.data[i+1]=d.data[i+2]=s%255;d.data[i+3]=15}n.putImageData(d,0,0)}
function grain(t){const k=Math.floor(t*15);g.save();g.globalCompositeOperation='overlay';g.translate(-(k*137%500),-(k*211%500));for(let y=0;y<5;y++)for(let x=0;x<4;x++)g.drawImage(noise,x*512,y*512);g.restore()}
function vig(a,c='0,0,0'){const v=g.createRadialGradient(540,900,450,540,960,1250);v.addColorStop(0,`rgba(${c},0)`);v.addColorStop(1,`rgba(${c},${a})`);g.fillStyle=v;g.fillRect(-60,-60,W+120,H+120)}
function rr(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function T(s,x,y,w,sz,c,al='left'){F(w,sz);g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y)}
function wrap(s,max){const L=[];let l='';for(const w of s.split(' ')){const n=l?l+' '+w:w;if(g.measureText(n).width>max&&l){L.push(l);l=w}else l=n}L.push(l);return L}
F(600,58);const B=M.map(m=>{const L=wrap(m[2],680);return{t:m[0],s:m[1],L,k:m[3],w:Math.max(...L.map(l=>g.measureText(l).width))+84,h:L.length*74+52}});
const clock=t=>'02:'+(47+Math.min(6,Math.floor(t/9.6)));
function banner(t,a,b,txt){if(t<a||t>b)return;const y=lerp(-260,190,out((t-a)/.3))-450*out((t-b+.25)/.25);const sh=t-a<.7?Math.sin(t*140)*6:0;
 rr(60+sh,y,960,200,48,'#F2F3F7');rr(96+sh,y+40,120,120,60,'#F08A24');T('L',156+sh,y+103,800,64,'#fff','center');T('Luca',250+sh,y+66,800,46,'#111');T(txt,250+sh,y+132,600,50,'#222')}
function chat(t){
 g.fillStyle='#0B0E17';g.fillRect(-60,-60,W+120,H+120);
 const vis=B.filter(b=>t>=b.t),ty=TY.some(q=>t>=q[0]&&t<q[1]);
 let off=0;for(const b of vis)off+=0;
 let y=1440;if(ty)y-=130*out((t-TY.find(q=>t>=q[0]&&t<q[1])[0])/.2);
 for(let i=vis.length-1;i>=0;i--){const b=vis[i],p=out((t-b.t)/.22),h=(b.h+(i&&vis[i-1].s==b.s?14:34))*p;y-=h;if(y<120)break;
  const x=b.s=='L'?90:990-b.w,ax=b.s=='L'?90:990;g.save();g.translate(ax,y+b.h);g.scale(.6+.4*p,.6+.4*p);g.translate(-ax,-y-b.h);g.globalAlpha=p*(i<vis.length-3?.55:1);
  rr(x,y,b.w,b.h,46,b.k?'#C4152B':b.s=='L'?'#262C3D':'#3D6BFF');b.L.forEach((l,j)=>T(l,x+42,y+26+37+j*74,600,58,'#fff'));g.restore()}
 if(ty){rr(90,1326,190,100,50,'#262C3D');for(let k=0;k<3;k++){g.globalAlpha=.35+.65*Math.max(0,Math.sin(t*8-k*.9));g.beginPath();g.arc(140+k*45,1376,13,0,7);g.fillStyle='#fff';g.fill()}g.globalAlpha=1}
 g.fillStyle='#141926';g.fillRect(-60,-60,W+120,430);rr(90,215,116,116,58,'#C4152B');T('?',148,277,800,68,'#fff','center');
 T('Il mio numero',236,248,800,52,'#fff');T(ty?'sta scrivendo…':'online',236,308,500,38,ty?'#6EE7A0':'#98A0B5');T(clock(t),990,272,800,62,t>45?'#FF5468':'#fff','right');
}
function call(t){const u=t-25;g.fillStyle='#10131D';g.fillRect(-60,-60,W+120,H+120);for(let k=0;k<3;k++){const p=(u*.7+k/3)%1;g.globalAlpha=(1-p)*.35;g.beginPath();g.arc(540,760,170+p*260,0,7);g.fillStyle='#F08A24';g.fill()}g.globalAlpha=1;
 rr(370,590,340,340,170,'#F08A24');T('L',540,770,800,190,'#fff','center');T('Luca',540,1090,800,110,'#fff','center');T(t>27.1?'00:01':'Sta squillando…',540,1200,500,58,t>27.1?'#6EE7A0':'#A9B0C2','center')}
function door(t){const u=t-36;g.fillStyle='#07080D';g.fillRect(-60,-60,W+120,H+120);g.save();const z=1+.035*u;g.translate(540,1150);g.scale(z,z);g.translate(-540,-1150);
 g.fillStyle='#0D0F18';g.fillRect(-60,-60,W+120,1560);g.fillStyle='#1B1713';g.fillRect(225,330,630,1170);g.fillStyle='#2C231C';g.fillRect(255,360,570,1125);
 g.fillStyle='#231B15';for(const[a,b]of[[430,430],[930,470]]){g.fillRect(325,a,430,b);g.strokeStyle='#3A2E24';g.lineWidth=5;g.strokeRect(325,a,430,b)}
 g.save();g.translate(780,960);const hd=cl((t-40.2)/.6);g.fillStyle='#A98B52';g.beginPath();g.arc(0,0,22,0,7);g.fill();g.rotate(hd*.55);g.beginPath();g.roundRect(-105,-11,115,22,11);g.fill();g.restore();
 const fl=(Math.sin(t*37)>.93)?.55:1;const L=g.createLinearGradient(0,1485,0,1850);L.addColorStop(0,`rgba(255,196,110,${.75*fl})`);L.addColorStop(1,'rgba(255,170,80,0)');g.fillStyle=L;g.beginPath();g.moveTo(255,1490);g.lineTo(825,1490);g.lineTo(1010,1850);g.lineTo(70,1850);g.fill();g.fillStyle=`rgba(255,226,165,${fl})`;g.fillRect(255,1484,570,15);
 const s=lerp(-420,0,out((t-37)/1.1));g.save();g.beginPath();g.rect(60,1484,960,370);g.clip();g.fillStyle='rgba(4,4,8,.93)';for(const f of[430,575]){const X=f+s;if(X>200){g.beginPath();g.moveTo(X,1484);g.lineTo(X+85,1484);g.lineTo(X+(X+42-540)*.35+115,1850);g.lineTo(X+(X+42-540)*.35-30,1850);g.fill()}}g.restore();g.restore();
 KN.forEach((k,i)=>{if(t>=k&&t<41)T('TOC',240+i*300,250,900,120+40*(1-out((t-k)/.25)),'#fff','center')});vig(.75)}
function ward(t){const u=t-58.4,o=out((u-.5)/2.2)*.42;g.fillStyle='#06070B';g.fillRect(-60,-60,W+120,H+120);g.save();const z=1.02+.13*u*u/3;g.translate(540,960);g.scale(z,z);g.translate(-540,-820);
 g.fillStyle='#0C0E16';g.fillRect(-200,-200,1500,1800);g.fillStyle='#241C17';g.fillRect(170,270,740,1290);g.fillStyle='#000';g.fillRect(200,300,680,1230);
 const e=cl((u-1.5)/.35),bl=(u>2.15&&u<2.27)?.08:1;if(e>0){g.globalAlpha=e;for(const x of[590,672]){const G=g.createRadialGradient(x,790,2,x,790,60);G.addColorStop(0,'rgba(255,60,50,.5)');G.addColorStop(1,'rgba(255,40,40,0)');g.fillStyle=G;g.fillRect(x-60,730,120,120);g.fillStyle='#FFF3E0';g.beginPath();g.ellipse(x,790,21,14*bl,0,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.ellipse(x,790,6,12*bl,0,0,7);g.fill()}g.globalAlpha=1}
 g.fillStyle='#33281F';g.fillRect(200,300,338,1230);g.strokeStyle='#48392C';g.lineWidth=5;g.strokeRect(245,350,248,1130);
 const xl=lerp(542,740,o/.42),d=60*o/.42;g.fillStyle='#3B2E24';g.beginPath();g.moveTo(880,300);g.lineTo(xl,300-d);g.lineTo(xl,1530+d);g.lineTo(880,1530);g.fill();g.fillStyle='#A98B52';g.beginPath();g.arc(500,930,13,0,7);g.arc(xl+28,930,13,0,7);g.fill();
 g.restore();T('02:53',540,250,800,100,'#FF5468','center');vig(.7)}
function hook(t){g.fillStyle='#07090F';g.fillRect(-60,-60,W+120,H+120);T('02:47',540,360,800,230,'#fff','center');
 const y=lerp(700,620,out((t-.1)/.3)),sh=t>.35&&t<1.1?Math.sin(t*140)*8:0;rr(60+sh,y,960,250,52,'#F2F3F7');rr(100+sh,y+55,140,140,70,'#C4152B');T('?',170+sh,y+130,800,84,'#fff','center');T('Il mio numero',280+sh,y+82,700,46,'#555');T('Non aprire la porta.',280+sh,y+160,800,64,'#111');
 T('Stanotte mi ha scritto',540,1130,800,74,'#fff','center');T('il mio stesso numero.',540,1230,800,74,'#FF5468','center');vig(.4)}
function end(t){const u=t-61.2;g.fillStyle='#000';g.fillRect(-60,-60,W+120,H+120);if(u<.7)return;g.globalAlpha=out((u-.7)/.4);T('Fine episodio 1',540,640,600,58,'#98A0B5','center');T('Porta o armadio?',540,800,900,102,'#fff','center');T('Tu cosa faresti?',540,930,800,80,'#fff','center');g.globalAlpha=out((u-1.5)/.4);rr(150,1080,780,140,70,'#C4152B');T('Segui per l’episodio 2',540,1153,800,60,'#fff','center');g.globalAlpha=1}
window.draw=t=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;let a=0;for(const k of KN)if(t>=k)a=Math.max(a,26*Math.exp(-(t-k)*12));for(const k of[21,34.2,56.3])if(t>=k)a=Math.max(a,16*Math.exp(-(t-k)*8));
 g.save();g.translate(Math.sin(t*97)*a,Math.cos(t*83)*a);
 if(t<2.9)hook(t);else if(t>=61.2)end(t);else if(t>=58.4)ward(t);else if(t>=36&&t<41)door(t);else if(t>=25&&t<27.9)call(t);else{chat(t);vig(cl((t-20)/40)*.5,'150,0,20');banner(t,14.2,17.6,'Sono qui sotto. Mi apri?');banner(t,42.8,46,'So che sei sveglia.')}
 g.restore();grain(t)};
