// uso: node render_ep.js cartella_episodio numero audio.wav uscita.mp4 cartella_temp [t1,t2,... solo anteprima]
const {chromium}=require('playwright'),fs=require('fs'),{spawn,execFileSync}=require('child_process');
const [,,EP,N,AU,OUT,TMP,PV]=process.argv,D=JSON.parse(fs.readFileSync(EP+'/tempi.json')),NF=Math.round(D.fine*30),K=4;
const im=Object.fromEntries(fs.readdirSync(EP+'/img').filter(f=>f[0]!='.').map(f=>[f.split('.')[0],'data:image/jpeg;base64,'+fs.readFileSync(EP+'/img/'+f).toString('base64')]));
async function pg(b){const p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.setContent('<canvas width=1080 height=1920></canvas>');
 await p.exposeFunction('clipFrame',(c,n)=>'data:image/jpeg;base64,'+fs.readFileSync(`${CLD}/${c}/${String(Math.max(1,Math.min(CL[c],n+1))).padStart(4,'0')}.jpg`).toString('base64'));
 await p.evaluate(async([D,N,im,CL])=>{window.D=D;window.N=N;window.CL=CL;window.IM={};for(const k in im){const i=new Image();i.src=im[k];await i.decode();IM[k]=i}},[D,+N,im,CL]);await p.addScriptTag({path:EP+'/scene.js'});return p}
const CLD=process.env.CLIP,CL=CLD?Object.fromEntries(fs.readdirSync(CLD).map(d=>[d,fs.readdirSync(CLD+'/'+d).length])):{};
const fr=async(p,t)=>Buffer.from((await p.evaluate(async t=>{const q=window.need&&need(t);let i;if(q){i=new Image();i.src=await clipFrame(q[0],q[1]);await i.decode()}draw(t,i);return document.querySelector('canvas').toDataURL('image/jpeg',.93)},t)).split(',')[1],'base64');
async function seg(b,k){const p=await pg(b),f=`${TMP}/s${k}.mp4`,ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-threads','1','-preset','veryfast','-crf','23','-pix_fmt','yuv420p',f],{stdio:['pipe','inherit','inherit']});
 for(let i=Math.floor(NF*k/K);i<Math.floor(NF*(k+1)/K);i++)if(!ff.stdin.write(await fr(p,i/30)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await new Promise(r=>ff.on('close',r));return f}
(async()=>{if(PV){const b=await chromium.launch(),p=await pg(b);let i=0;for(const t of PV.split(','))fs.writeFileSync(`${TMP}/p${String(i++).padStart(2,'0')}.jpg`,await fr(p,+t));return b.close()}
 const bs=await Promise.all([...Array(K)].map(()=>chromium.launch())),fs_=await Promise.all(bs.map(seg));await Promise.all(bs.map(b=>b.close()));fs.writeFileSync(TMP+'/l.txt',fs_.map(f=>`file '${f}'`).join('\n'));
 execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',TMP+'/l.txt','-i',AU,'-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',OUT],{stdio:'inherit'})})();
