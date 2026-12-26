const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1080}});
await p.setContent(`<body style="margin:0"><svg width="1080" height="1080" viewBox="0 0 1080 1080" xmlns="http://www.w3.org/2000/svg">
<defs><radialGradient id="w" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#D3182F"/><stop offset=".6" stop-color="#8E0C1E"/><stop offset="1" stop-color="#3A030B"/></radialGradient>
<linearGradient id="d" x1="0" x2="1"><stop offset="0" stop-color="#6E0A18"/><stop offset="1" stop-color="#B51429"/></linearGradient>
<linearGradient id="s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="#FFE9B0" stop-opacity=".55"/><stop offset="1" stop-color="#FF5A2A" stop-opacity="0"/></radialGradient></defs>
<rect width="1080" height="1080" fill="url(#w)"/>
<rect x="318" y="0" width="444" height="1080" fill="#040306"/>
<path d="M762 0H1080V1080H762Z" fill="url(#d)"/><rect x="762" width="70" height="1080" fill="url(#s)"/>
<rect x="306" width="14" height="1080" fill="#FF5367" opacity=".55"/><rect x="760" width="8" height="1080" fill="#FF5367" opacity=".45"/>
<circle cx="258" cy="560" r="24" fill="#F2C25B"/><circle cx="822" cy="560" r="24" fill="#F2C25B"/>
<g id="e"><circle cx="446" cy="440" r="125" fill="url(#g)"/><path d="M362 452Q440 362 528 470Q440 512 362 452Z" fill="#FFF4D6"/><ellipse cx="452" cy="446" rx="16" ry="42" fill="#0A0508"/></g>
<use href="#e" transform="translate(1080 0) scale(-1 1)"/>
<text x="540" y="770" font-family="Inter" font-weight="900" font-size="146" letter-spacing="-5" text-anchor="middle" fill="#fff">02:47</text>
</svg></body>`);await p.screenshot({path:'../immagini/profilo.png'});
await p.setContent(`<body style="margin:0;background:#fff;display:flex;gap:40px;align-items:center;padding:40px">${[500,200,96,48].map(s=>`<img width=${s} height=${s} style="border-radius:50%" src="data:image/png;base64,${require('fs').readFileSync('../immagini/profilo.png').toString('base64')}">`).join('')}`);
await p.screenshot({path:process.argv[2],clip:{x:0,y:0,width:1080,height:580}});await b.close()})();
