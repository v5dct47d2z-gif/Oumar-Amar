// Crea dati-corsi.js da fonte/*.txt. Uso: node monta.js
// Lezioni: # titolo, > tre spiegazioni, = situazione, + stile | risposta, - da evitare | perché, ? domanda | giusta | altre :: perché, ~ esercizio | esempio :: punti ; da ; controllare
// Situazioni: @luogo, poi livello|area|contesto|battuta|risposta|altra|altra|evitare|perché. Identificativo = posizione: aggiungere solo in fondo (al luogo, nell'ultimo file).
const fs = require('fs'), path = require('path'), D = path.join(__dirname, 'fonte'), L = f => fs.readFileSync(path.join(D, f), 'utf8').split('\n'), err = [], corsi = {}, sit = [], n = {}, visti = new Set();
const pul = t => t.trim().replace(/'/g, '’');
for (const p of ['ragazze', 'amicizia', 'intelligenza', 'umorismo', 'presenza']) {
  let l; corsi[p] = [];
  L(p + '.txt').forEach((r, i) => { if (!r.trim()) return; const k = r[0], [a, e = ''] = r.slice(2).split(' :: ').map(pul), x = a.split(' | ').map(pul), ko = m => err.push(`${p}:${i + 1} ${m} ${r.slice(0, 50)}`);
    if (k === '#') corsi[p].push(l = { id: `${p}-${corsi[p].length + 1}`, t: a, idee: [], sit: '', r: [], no: null, q: [], ex: null });
    else if (k === '>') l.idee.push(a); else if (k === '=') l.sit = a; else if (k === '+') x.length === 2 ? l.r.push(x) : ko('stile'); else if (k === '-') { x.length === 2 ? l.no = x : ko('evitare'); }
    else if (k === '?') { if (x.length !== 4 || !e || new Set(x).size !== 4) ko('domanda'); l.q.push({ q: x[0], r: x.slice(1), e }); } else if (k === '~') { if (x.length !== 2 || !e) ko('esercizio'); l.ex = { q: x[0], m: x[1], k: e.split(' ; ') }; } else ko('riga'); });
  corsi[p].forEach(l => { if (l.idee.length !== 3 || !l.sit || l.r.length !== 5 || l.r.map(x => x[0]).join() !== 'sicuro,simpatico,ironico,spontaneo,diretto' || !l.no || l.q.length !== 2 || !l.ex) err.push(l.id + ' incompleta'); });
}
for (const f of fs.readdirSync(D).filter(f => f.startsWith('situazioni-')).sort()) { let g; L(f).forEach((r, i) => { if (!r.trim()) return; if (r[0] === '@') { g = r.slice(1).trim(); return; } const x = r.split('|').map(pul); if (x.length !== 9 || !'1234'.includes(x[0]) || !'cras'.includes(x[1]) || x.some(y => !y)) err.push(`${f}:${i + 1} ${r.slice(0, 60)}`); if (visti.has(x[2])) err.push('doppione ' + x[2]); visti.add(x[2]); n[g] = (n[g] || 0) + 1; sit.push({ id: `${g}-${n[g]}`, luogo: g, liv: +x[0], area: x[1], c: x[2], lei: x[3], r: x.slice(4, 7), no: x[7], e: x[8] }); }); }
const esp = L('espressioni.txt').filter(Boolean).map((r, i) => { const x = r.split('|').map(pul); if (x.length !== 4 || !['informale', 'neutra', 'formale', 'ironica', 'regionale'].includes(x[3])) err.push('espressione ' + r); return { id: 'e' + (i + 1), t: x[0], s: x[1], es: x[2], reg: x[3] }; });
if (new Set(esp.map(e => e.t)).size !== esp.length) err.push('espressione doppia');
if (err.length) { console.log(err.join('\n')); process.exit(1); }
const righe = l => '[\n' + l.map(x => '  ' + JSON.stringify(x)).join(',\n') + '\n]';
fs.writeFileSync(path.join(__dirname, 'dati-corsi.js'), `// Generato da monta.js a partire da fonte/*.txt: non modificare a mano\nconst CORSI = {\n${Object.entries(corsi).map(([k, v]) => `${k}: ${righe(v)}`).join(',\n')}\n};\nconst SITUAZIONI = ${righe(sit)};\nconst ESPRESSIONI = ${righe(esp)};\n`);
console.log(Object.entries(corsi).map(([k, v]) => k + ' ' + v.length).join(', '), '| situazioni', sit.length, JSON.stringify(n), '| aree', JSON.stringify(sit.reduce((a, s) => (a[s.area] = (a[s.area] || 0) + 1, a), {})), '| espressioni', esp.length);
