// uso: node vita-testi.js uscita.json  -> { voce: [testi da registrare] } per Lingua Life
const fs = require('fs'), D = __dirname + '/../../app/vita/', f = n => fs.readFileSync(D + n, 'utf8');
const { EVENTI, PRIMI, FRASI, VOLTI, PRINCIPALI } = new Function(f('it/persone.js') + f('it/eventi.js') + ';return { EVENTI, PRIMI, FRASI, VOLTI, PRINCIPALI }')();
const T = {}, p = t => t.replace(/[«»]/g, '').replace(/…/g, '...').replace(/’/g, "'").replace(/\s+/g, ' ').trim(), a = (v, x) => { (T[v] ??= []).includes(p(x[0])) || T[v].push(p(x[0])); };
EVENTI.forEach(e => Object.entries(e.apre).forEach(([v, x]) => a(v, x))); Object.entries(PRIMI).forEach(([v, x]) => a(v, [x.it])); Object.entries(FRASI).forEach(([v, x]) => { x.ri.forEach(y => a(v, y)); a(v, x.si); a(v, x.ciao); if (x.conto) a(v, x.conto); });
for (const v of [...VOLTI.map(x => x[3]), ...Object.values(PRINCIPALI).map(x => x.voce)]) if (!T[v]) throw 'voce senza frasi: ' + v;
fs.writeFileSync(process.argv[2], JSON.stringify(T, null, 1)); console.log(Object.values(T).flat().length, 'testi');
