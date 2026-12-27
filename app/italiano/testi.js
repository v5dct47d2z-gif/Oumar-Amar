// node testi.js : liste de tous les textes à enregistrer (JSON), dans l'ordre de priorité
const fs = require('fs'), src = f => fs.readFileSync(__dirname + '/' + f, 'utf8');
const { P, S, D, A, G, K } = new Function(src('parole.js') + src('orale.js') + ';return {P:PERCORSI,S:SFIDE,D:DIALOGHI,A:ACCENTO,G:GIOCO,K:CHIACCHIERE}')();
const pulito = t => String(t).replace(/[«»]/g, '').replace(/…/g, '...').replace(/’/g, "'").replace(/\s+/g, ' ').trim();
const out = [], add = t => { t = pulito(t); if (!out.includes(t)) out.push(t); };
P.forEach(p => p.c.forEach(c => { add(c[0]); add(c[3]); }));
A.forEach(a => { a[4].forEach(p => { add(p[0]); add(p[2]); }); a[5].forEach(add); add(a[6]); }); G.flat().forEach(add);
D.forEach(d => d[2].forEach(b => add(b[1]))); K.forEach(k => add(k[4])); S.forEach(s => add(s[4]));
console.log(JSON.stringify(out));
