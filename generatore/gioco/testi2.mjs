// D'abord "node app/faenza/fonte/monta.js tout", puis : node testi2.mjs > testi.json : textes à enregistrer, par groupes, dans l'ordre (les premiers sont jouables avant les autres)
import { ALTRI, DIALOGHI2, PASSANTI2 } from '../../app/faenza/storie2.js'; import { ASCOLTI, PERSONE } from '../../app/faenza/storie.js';
const G = []; let T; const nuovo = () => G.push(T = {}), m = (v, t) => (T[v] ??= new Set).add(t), base = ASCOLTI.slice(0, 12);
const A = (a, b) => { nuovo(); for (const c of ALTRI.slice(a, b)) for (const [k, it] of c.b) m((c.p || base[c.g].p)[k][0], it); }, D = i => { nuovo(); for (const k in DIALOGHI2) for (const n of DIALOGHI2[k][i]?.n || []) m(PERSONE[k].voce, n.it); };
A(0, 6); D(0); A(6, 12); nuovo(); for (const p of PASSANTI2) { m(p.v, p.it); m(p.v, p.f[0]); } A(12, 20); D(1); A(20, 99);
console.log(JSON.stringify(G.map(t => Object.fromEntries(Object.entries(t).map(([k, s]) => [k, [...s]])))));
