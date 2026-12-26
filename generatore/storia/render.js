// uso: node render.js uscita.mp4 cartella_temporanea
const {chromium}=require('playwright'),fs=require('fs'),{spawn,execFileSync}=require('child_process');
const [,,OUT,TMP]=process.argv,N=65.5*30|0,K=4;
async function seg(b,k){const p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});
 await p.setContent('<canvas width=1080 height=1920></canvas>');await p.addScriptTag({path:__dirname+'/scene.js'});
 const f=`${TMP}/s${k}.mp4`,ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-threads','1','-preset','veryfast','-crf','25','-pix_fmt','yuv420p',f],{stdio:['pipe','inherit','inherit']});
 for(let i=Math.floor(N*k/K);i<Math.floor(N*(k+1)/K);i++){const d=await p.evaluate(t=>{draw(t);return document.querySelector('canvas').toDataURL('image/jpeg',.93)},i/30);if(!ff.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));return f}
(async()=>{const bs=await Promise.all([...Array(K)].map(()=>chromium.launch()));const fs_=await Promise.all(bs.map(seg));await Promise.all(bs.map(b=>b.close()));
 fs.writeFileSync(TMP+'/l.txt',fs_.map(f=>`file '${f}'`).join('\n'));
 execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',TMP+'/l.txt','-i',TMP+'/a.wav','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',OUT],{stdio:'inherit'})})();
