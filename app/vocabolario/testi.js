// node testi.js : textes à enregistrer, par priorité (1 : mots et premiers exemples, 2 : deuxièmes exemples) ; « node testi.js pacchi » : avec le paquet de sons de chacun
const fs = require('fs'), { C, E } = new Function(fs.readFileSync(__dirname + '/dati.js', 'utf8') + ';return {C:CATEGORIE,E:ESPRESSIONI}')();
const pulito = t => String(t).replace(/[«»*]/g, '').replace(/…/g, '...').replace(/’/g, "'").replace(/\s+/g, ' ').trim();
const out = {}, add = (t, k) => { t = pulito(t); out[t] ??= k; };
E.forEach(x => x.p.forEach(p => add(p.es[0][0], 'x' + x.id)));
for (const l of [2, 1, 0, 3]) C.forEach(c => c.k[l].p.forEach(p => { const k = c.id + '-' + c.k[l].l.toLowerCase(); add(p.it, k); add(p.es[0][0], k); }));
E.forEach(x => x.p.forEach(p => add(p.it, 'x' + x.id)));
for (const l of [2, 1, 0, 3]) C.forEach(c => c.k[l].p.forEach(p => add(p.es[1][0], c.id + '-' + c.k[l].l.toLowerCase())));
console.log(JSON.stringify(process.argv[2] === 'pacchi' ? out : Object.keys(out)));
