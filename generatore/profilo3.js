const {chromium}=require('playwright'),fs=require('fs');
const hs=[34,70,120,62,170,250,130,300,190,250,110,170,64,110,40];
const bars=hs.map((h,i)=>`<rect x="${540+(i-7)*21-5.5}" y="${500-h/2}" width="11" height="${h}" rx="5.5"/>`).join('');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1080}});
await p.setContent(`<body style="margin:0"><svg width="1080" height="1080" viewBox="0 0 1080 1080" xmlns="http://www.w3.org/2000/svg">
<defs><radialGradient id="b" cx=".5" cy=".42" r=".56"><stop offset="0" stop-color="#FF3B30"/><stop offset=".42" stop-color="#B30E16"/><stop offset=".78" stop-color="#3A0408"/><stop offset="1" stop-color="#0A0203"/></radialGradient>
<filter id="f" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".0045 .008" numOctaves="5" seed="8"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.9 0 0 0 -.62"/></filter>
<filter id="n" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .13 0"/></filter>
<filter id="bl" x="-.5" y="-.5" width="2" height="2"><feGaussianBlur stdDeviation="20"/></filter><filter id="bs" x="-.2" y="-.2" width="1.4" height="1.4"><feGaussianBlur stdDeviation="5"/></filter>
<linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1014"/><stop offset=".45" stop-color="#12070A"/><stop offset="1" stop-color="#050203"/></linearGradient>
<radialGradient id="v" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000"/><stop offset=".85" stop-color="#020101"/><stop offset="1" stop-color="#0B0405"/></radialGradient>
<clipPath id="cp"><path id="hood" d="M540 138C455 150 372 232 338 352C312 446 322 560 300 640C270 715 130 752 70 872C40 940 30 1010 25 1090H1055C1050 1010 1040 940 1010 872C950 752 810 715 780 640C758 560 768 446 742 352C708 232 625 150 540 138Z"/></clipPath></defs>
<rect width="1080" height="1080" fill="url(#b)"/><rect width="1080" height="1080" filter="url(#f)" opacity=".75"/>
<use href="#hood" fill="none" stroke="#FF6A55" stroke-width="16" filter="url(#bs)" opacity=".9"/><use href="#hood" fill="url(#c)"/>
<g clip-path="url(#cp)" fill="none" stroke-linecap="round" filter="url(#bs)">
<path d="M540 160C440 190 385 300 372 430C362 560 395 690 470 770" stroke="#5A1A20" stroke-width="12"/><path d="M540 160C640 190 695 300 708 430C718 560 685 690 610 770" stroke="#5A1A20" stroke-width="12"/>
<path d="M330 660C360 780 430 860 520 900M750 660C720 780 650 860 560 900M210 800C260 880 280 980 285 1080M870 800C820 880 800 980 795 1080" stroke="#3A1216" stroke-width="16"/></g>
<path d="M540 232C445 250 398 360 396 480C396 610 450 716 540 752C630 716 684 610 684 480C682 360 635 250 540 232Z" fill="url(#v)" stroke="#1D0A0D" stroke-width="6"/>
<g fill="#FF2B2B" filter="url(#bl)" opacity=".9">${bars}</g><g fill="#fff">${bars}</g>
<rect width="1080" height="1080" filter="url(#n)" opacity=".5"/>
</svg></body>`);await p.screenshot({path:'../immagini/profilo-voce.png'});
await p.setViewportSize({width:1080,height:560});
await p.setContent(`<body style="margin:0;background:#fff;display:flex;gap:40px;align-items:center;padding:20px">${[500,200,96,48].map(s=>`<img width=${s} height=${s} style="border-radius:50%" src="data:image/png;base64,${fs.readFileSync('../immagini/profilo-voce.png').toString('base64')}">`).join('')}`);
await p.screenshot({path:process.argv[2]});await b.close()})();
