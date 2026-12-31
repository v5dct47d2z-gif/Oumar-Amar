// Construit corsi.js à partir de fonte/*.txt. node monta.js
// Format : @niveau, # titre, > idée, = exemple, ? question | bonne | fausses :: explication, ! à écrire | réponses / acceptées :: explication, ~ situation | modèles :: points à vérifier ; ...
// L'identifiant d'une leçon est sa position (repartie-1-3) : ajouter seulement à la fin d'un niveau, ne rien insérer ni supprimer.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, 'fonte'), out = {}, err = []; let n = 0, ex = 0;
for (const f of fs.readdirSync(D).filter(f => f.endsWith('.txt'))) {
  const dom = f.slice(0, -4); let niv = 1, l = null, pos = 0; out[dom] = [];
  fs.readFileSync(path.join(D, f), 'utf8').split('\n').forEach((r, i) => {
    const k = r[0], t = r.slice(2).trim(), ko = m => err.push(`${f}:${i + 1} ${m} : ${r.slice(0, 60)}`); if (!r.trim()) return;
    const [a, expl = ''] = t.split(' :: '), p = a.split(' | ').map(x => x.trim());
    if (k === '@') { niv = +r.slice(1); pos = 0; } else if (k === '#') { l = { id: `${dom}-${niv}-${++pos}`, niv, t, idee: [], es: '', ex: [] }; out[dom].push(l); n++; }
    else if (!l) ko('avant une leçon'); else if (k === '>') l.idee.push(t); else if (k === '=') l.es = t;
    else if (k === '?') { ex++; if (p.length < 3 || !expl || new Set(p).size !== p.length) ko('qcm'); l.ex.push({ k: 'q', q: p[0], r: p.slice(1), e: expl }); }
    else if (k === '!') { ex++; if (p.length !== 2 || !expl) ko('écrit'); l.ex.push({ k: 'e', q: p[0], r: p[1].split(' / '), e: expl }); }
    else if (k === '~') { ex++; if (p.length < 2 || !expl) ko('libre'); l.ex.push({ k: 'l', q: p[0], r: p.slice(1), c: expl.split(' ; ') }); } else ko('ligne inconnue');
  });
  out[dom].forEach(l => { if (l.idee.length !== 3 || !l.es || l.ex.length !== 4) err.push(`${l.id} incomplète (${l.idee.length} idées, ${l.ex.length} exercices)`); });
}
if (err.length) { console.log(err.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(__dirname, 'corsi.js'), '// Généré par monta.js à partir de fonte/*.txt : ne pas modifier à la main\nconst CORSI = {\n' + Object.entries(out).map(([k, v]) => ` ${k}: [\n${v.map(l => '  ' + JSON.stringify(l)).join(',\n')}\n ]`).join(',\n') + '\n};\n');
console.log(n, 'leçons', ex, 'exercices', Object.entries(out).map(([k, v]) => k + ' ' + v.length).join(', '));
