const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1080}});
await p.setContent(`<body style="margin:0"><svg width="1080" height="1080" viewBox="0 0 1080 1080" xmlns="http://www.w3.org/2000/svg">
<defs><radialGradient id="b" cx=".5" cy=".45" r=".65"><stop offset="0" stop-color="#7B3BFF"/><stop offset=".6" stop-color="#4315B8"/><stop offset="1" stop-color="#1A0657"/></radialGradient>
<linearGradient id="g" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".65" stop-color="#F1ECFF"/><stop offset="1" stop-color="#BFAEF5"/></linearGradient>
<linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C6FF3D"/><stop offset="1" stop-color="#8EDB0B"/></linearGradient></defs>
<rect width="1080" height="1080" fill="url(#b)"/>
<ellipse cx="540" cy="905" rx="215" ry="26" fill="#12033F" opacity=".55"/>
<g transform="rotate(-5 540 540)">
<path d="M290 500C290 340 400 235 540 235S790 340 790 500V800Q790 862 742 828Q706 792 664 830Q622 868 582 828Q540 792 498 828Q458 868 416 830Q374 792 338 828Q290 862 290 800Z" fill="url(#g)"/>
<path d="M272 520C262 300 390 178 540 178S818 300 808 520" fill="none" stroke="#150638" stroke-width="50" stroke-linecap="round"/>
<path d="M300 400C330 280 425 205 540 205" fill="none" stroke="#5B3BB0" stroke-width="10" stroke-linecap="round"/>
<rect x="208" y="430" width="118" height="210" rx="54" fill="url(#h)"/><rect x="754" y="430" width="118" height="210" rx="54" fill="url(#h)"/>
<rect x="290" y="448" width="40" height="174" rx="20" fill="#150638"/><rect x="750" y="448" width="40" height="174" rx="20" fill="#150638"/>
<ellipse cx="450" cy="500" rx="46" ry="66" fill="#150638"/><ellipse cx="630" cy="500" rx="46" ry="66" fill="#150638"/>
<circle cx="466" cy="474" r="17" fill="#fff"/><circle cx="646" cy="474" r="17" fill="#fff"/>
<ellipse cx="540" cy="655" rx="44" ry="58" fill="#150638"/><ellipse cx="540" cy="688" rx="27" ry="20" fill="#FF4F8B"/>
</g></svg></body>`);await p.screenshot({path:'../immagini/profilo-account.png'});
await p.setContent(`<body style="margin:0;background:#fff;display:flex;gap:40px;align-items:center;padding:20px">${[500,200,96,48].map(s=>`<img width=${s} height=${s} style="border-radius:50%" src="data:image/png;base64,${fs.readFileSync('../immagini/profilo-account.png').toString('base64')}">`).join('')}`);
await p.screenshot({path:process.argv[2],fullPage:true});await b.close()})();
