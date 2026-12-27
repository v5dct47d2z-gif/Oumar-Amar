// node testi.js : liste de tous les textes à enregistrer (JSON), dans l'ordre de priorité ; « node testi.js pacchi » : avec le paquet de chacun
const fs = require('fs'), src = f => fs.readFileSync(__dirname + '/' + f, 'utf8');
const { P, S, D, A, G, K } = new Function(src('parole.js') + src('orale.js') + ';return {P:PERCORSI,S:SFIDE,D:DIALOGHI,A:ACCENTO,G:GIOCO,K:CHIACCHIERE}')();
const pulito = t => String(t).replace(/[«»]/g, '').replace(/…/g, '...').replace(/’/g, "'").replace(/\s+/g, ' ').trim();
const out = {}, add = (t, k) => { t = pulito(t); out[t] ??= k; };   // texte -> paquet de sons
P.forEach(p => p.c.forEach(c => { add(c[0], p.id); add(c[3], p.id); }));
A.forEach(a => { a[4].forEach(p => { add(p[0], 'accento'); add(p[2], 'accento'); }); a[5].forEach(x => add(x, 'accento')); add(a[6], 'accento'); }); G.flat().forEach(x => add(x, 'accento'));
D.forEach(d => d[2].forEach(b => add(b[1], 'dialoghi'))); K.forEach(k => add(k[4], 'dialoghi')); S.forEach(s => add(s[4], 'sfide'));
console.log(JSON.stringify(process.argv[2] === 'pacchi' ? out : Object.keys(out)));
