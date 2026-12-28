// node monta-dati.js : lit fonte/*.txt, vérifie tout et écrit dati.js. Ordre des catégories : AREE. Identifiants : p. ex. psi-b1-3 (ne rien insérer au milieu d'un chapitre : ajouter à la fin)
const fs = require('fs'), dir = __dirname + '/fonte/';
const err = [], CAT = [], viste = {};
const G = { sm: 'Sostantivo m.', sf: 'Sostantivo f.', smf: 'Sostantivo m./f.', smp: 'Sostantivo m. pl.', sfp: 'Sostantivo f. pl.', ag: 'Aggettivo', v: 'Verbo' };
const lista = s => s.split(',').map(x => x.trim()).filter(Boolean);
for (const f of fs.readdirSync(dir).filter(x => /^\d+\.txt$/.test(x)).sort()) {
  let c, k;
  fs.readFileSync(dir + f, 'utf8').split('\n').forEach((r, n) => {
    const dove = f + ':' + (n + 1); if (!r.trim()) return;
    if (r[0] === '@') { const [id, t, d] = r.slice(1).split('|').map(x => x.trim()); c = { id, t, d, k: [] }; CAT.push(c); return; }
    if (r[0] === '#') { const [l, t] = r.slice(1).split('|').map(x => x.trim()); k = { l, t, p: [] }; if (l !== ['B1', 'B2', 'C1', 'C2'][c.k.length]) err.push(dove + ' niveau ' + l); c.k.push(k); return; }
    const p = r.split('|').map(x => x.trim());
    if (p.length !== 12) return err.push(dove + ' champs ' + p.length + ' ' + p[0]);
    const [it, g, pr, fr, de, sp, si, co, e1, e2, rg, cm] = p;
    if (!G[g]) err.push(dove + ' gram ' + g); if (!'FNI'.includes(rg)) err.push(dove + ' registre ' + rg);
    const es = [e1, e2].map(e => { const x = e.split(' = '); if (x.length !== 2 || !/\*[^*]+\*/.test(x[0])) err.push(dove + ' exemple ' + e); return x; });
    if (viste[it]) err.push(dove + ' doublon ' + it + ' (' + viste[it] + ')'); viste[it] = dove;
    if (!/[A-ZÀÈÉÌÒÙ]{2}/.test(pr) && !/(^|-)[A-ZÀÈÉÌÒÙ]($|-)/.test(pr)) err.push(dove + ' accent ' + pr);
    k.p.push({ i: `${c.id}-${k.l.toLowerCase()}-${k.p.length + 1}`, it, g, pr, fr, de, sp, si: lista(si), co: lista(co), es, rg, cm: cm.split(';').map(x => x.trim()).filter(Boolean) });
  });
}
const AREE = 'psi emo rap car com soc pol geo dir sto fil ast rel eco lav mar gio dig sci med amb nat edu let art cin mod spo vit cas cuc via bur cri'.split(' ');
CAT.forEach(c => { if (!AREE.includes(c.id)) err.push('hors ordre ' + c.id); if (c.k.length !== 4 || c.k.some(k => k.p.length !== 5)) err.push(c.id + ' chapitres ' + c.k.map(k => k.p.length)); });
CAT.sort((a, b) => AREE.indexOf(a.id) - AREE.indexOf(b.id));
const ESP = []; let e;
fs.readFileSync(dir + 'espressioni.txt', 'utf8').split('\n').forEach((r, n) => {
  if (!r.trim()) return; if (r[0] === '#') { const [id, t, d] = r.slice(1).split('|').map(x => x.trim()); e = { id, t, d, p: [] }; ESP.push(e); return; }
  const p = r.split('|').map(x => x.trim()); if (p.length !== 5) return err.push('espressioni:' + (n + 1) + ' champs ' + p.length);
  const x = p[3].split(' = '); if (x.length !== 2 || !x[0].includes('*')) err.push('espressioni:' + (n + 1) + ' exemple');
  e.p.push({ i: `x${e.id}-${e.p.length + 1}`, it: p[0], fr: p[1], sp: p[2], es: [x], rg: p[4] });
});
console.log(CAT.length, 'catégories,', CAT.flatMap(c => c.k.flatMap(k => k.p)).length, 'mots,', ESP.flatMap(x => x.p).length, 'expressions,', err.length, 'erreurs'); err.forEach(x => console.log(' -', x));
fs.writeFileSync(__dirname + '/dati.js', '// Généré par monta-dati.js à partir de fonte/*.txt : ne pas modifier ici\nconst GRAM = ' + JSON.stringify(G) + ';\nconst CATEGORIE = ' + JSON.stringify(CAT).replace(/\{"id"/g, '\n$&') + ';\nconst ESPRESSIONI = ' + JSON.stringify(ESP).replace(/\{"id"/g, '\n$&') + ';\n');
