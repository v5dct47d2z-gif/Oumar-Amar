const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
const font=fs.readFileSync(__dirname+'/poppins-latin-900-normal.woff2').toString('base64');
function page(){
 const W=1080,H=1920,c=document.querySelector('canvas'),g=c.getContext('2d');
 const cl=x=>Math.max(0,Math.min(1,x)),out=x=>1-Math.pow(1-cl(x),4),back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)};
 const Q=[{a:['1.000 €','subito'],b:['10 € al giorno','per un anno'],c:['#FF4B3E','#1B2CC1']},
 {a:['Senza telefono','per un mese'],b:['Senza amici','per un mese'],c:['#7A1FE0','#00916E']},
 {a:['Sapere','cosa pensano tutti di te'],b:['Non saperlo','mai'],c:['#E8177F','#14213D']}];
 function txt(s,x,y,size,col,max=880){g.font=`900 ${size}px P`;const w=g.measureText(s).width;if(w>max){size*=max/w;g.font=`900 ${size}px P`}
  g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)}
 function stripes(y,h,t,d){g.save();g.beginPath();g.rect(0,y,W,h);g.clip();g.globalAlpha=.07;g.fillStyle='#fff';
  const o=(t*70*d)%180;for(let i=-14;i<16;i++){const X=i*180+o;g.beginPath();g.moveTo(X,y+h);g.lineTo(X+90,y+h);g.lineTo(X+90+h*.6,y);g.lineTo(X+h*.6,y);g.fill()}g.restore()}
 function pop(x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);f();g.restore()}
 window.draw=t=>{
  g.globalAlpha=1;
  if(t<2.4){g.fillStyle='#FFD60A';g.fillRect(0,0,W,H);stripes(0,H,t,1);
   const p=1+.02*Math.sin(t*4*Math.PI);
   pop(540,640,p*(.8+.2*back((t+.15)/.4)),()=>txt('3',0,0,620,'#111'));
   txt('scelte',540,1010,170,'#111');txt('impossibili',540,1180,170,'#111');
   pop(540,1400,back((t-.6)/.35),()=>{g.fillStyle='#111';g.beginPath();g.roundRect(-400,-65,800,130,65);g.fill();txt('Hai 3 secondi per rispondere',0,4,48,'#FFD60A')});
  }else if(t<21.6){const i=Math.min(2,Math.floor((t-2.4)/6.4)),u=t-2.4-i*6.4,q=Q[i];
   const ea=out(u/.45),eb=out((u-.0)/.45);
   g.fillStyle=i?Q[i-1].c[0]:'#FFD60A';g.fillRect(0,0,W,960);g.fillStyle=i?Q[i-1].c[1]:'#FFD60A';g.fillRect(0,960,W,960);
   g.save();g.translate(-W*(1-ea),0);g.fillStyle=q.c[0];g.fillRect(0,0,W,960);stripes(0,960,t,1);g.restore();
   g.save();g.translate(W*(1-eb),0);g.fillStyle=q.c[1];g.fillRect(0,960,W,960);stripes(960,960,t,-1);g.restore();
   txt(`${i+1} di 3`,540,250,54,'rgba(255,255,255,.85)');
   pop(540,530,back((u-.2)/.35),()=>{txt(q.a[0],0,0,170,'#fff');txt(q.a[1],0,140,72,'#fff')});
   pop(540,1300,back((u-.9)/.35),()=>{txt(q.b[0],0,0,170,'#fff');txt(q.b[1],0,140,72,'#fff')});
   const k=u-2.7,n=Math.floor(k);
   pop(540,960,back((u-.5)/.3),()=>{g.fillStyle='#fff';g.beginPath();g.arc(0,0,135,0,7);g.fill();
    if(k>=0&&k<3){g.strokeStyle='#FFD60A';g.lineWidth=22;g.beginPath();g.arc(0,0,122,-Math.PI/2,-Math.PI/2+2*Math.PI*(1-k/3));g.stroke();
     const s=1+.35*Math.pow(1-(k-n),6);pop(0,8,s,()=>txt(String(3-n),0,0,150,'#111'))}
    else if(k>=3)txt('Stop!',0,4,76,'#111');else txt('o',0,-8,140,'#111')});
  }else{const u=t-21.6;g.fillStyle='#FFD60A';g.fillRect(0,0,W,H);stripes(0,H,t,1);
   txt('Scrivi le tue',540,520,130,'#111',860);txt('3 risposte',540,680,150,'#111',860);
   [0,1,2].forEach(j=>pop(290+j*250,930,back((u-.3-j*.18)/.3),()=>{g.fillStyle=Q[j].c[0];g.beginPath();g.roundRect(-100,-100,200,200,44);g.fill();txt('?',0,6,140,'#fff')}));
   pop(540,1220,back((u-1)/.35),()=>{txt('Niente scuse:',0,0,84,'#111');txt('devi scegliere.',0,105,84,'#111')});
  }}
}
(async()=>{const b=await chromium.launch(),p=await b.newPage();
 await p.setContent(`<style>@font-face{font-family:P;font-weight:900;src:url(data:font/woff2;base64,${font})}</style><canvas width=1080 height=1920></canvas>`);
 await p.evaluate(()=>document.fonts.load('900 50px P','€a'));await p.evaluate(page);
 const shot=async t=>Buffer.from((await p.evaluate(t=>{draw(t);return document.querySelector('canvas').toDataURL('image/jpeg',.95)},t)).split(',')[1],'base64');
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-i','a.wav','-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',process.argv[2]],{stdio:['pipe','inherit','inherit']});
 for(let i=0;i<750;i++){if(!ff.stdin.write(await shot(i/30)))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()})();
