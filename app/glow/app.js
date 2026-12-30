{
const $ = i => document.getElementById(i), vue = $('vue');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICO = {
  home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>', piano: '<path d="M12 3l8 4v10l-8 4-8-4V7zM8.500 12l2.500 2.500 4.500-5"/>', vero: '<path d="M4 8l3 3 5-6M14 14l6 6M20 14l-6 6"/>', prod: '<path d="M9 3h6v4H9zM8 7h8l2 4v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8zM6 13h12"/>',
  viso: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M12 6.500c2.800 0 4.200 1.800 4.200 5S14.500 18 12 18s-4.200-3.300-4.200-6.500 1.400-5 4.200-5zM10 11.500h.01M14 11.500h.01M10.500 15c1 .5 2 .5 3 0"/>',
  siero: '<path d="M10 9V6h4v3M11 6V3.500h2V6M9 9h6l1 3v8a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-8zM8 14h8"/>', capelli: '<path d="M4 20c1-8 6-14 16-16-4 2-6 5-7 8M8 20c0-6 3-10 9-12M12 20c0-3 1.500-6 5-8"/>', denti: '<path d="M7.500 4C5 4 4 6 4.300 8.500 4.700 12 6 20 8 20c1.800 0 1.500-6 4-6s2.200 6 4 6c2 0 3.300-8 3.700-11.500C20 6 19 4 16.500 4c-2 0-3 1.200-4.500 1.200S9.500 4 7.500 4z"/>',
  look: '<path d="M10 7a2 2 0 1 1 2.500 2c-.4.200-.5.500-.5 1v1l8.500 5.500c1 .7.500 2.500-1 2.500h-15c-1.500 0-2-1.800-1-2.500L12 11"/>', salute: '<path d="M12 20S4 15 4 9a4.300 4.300 0 0 1 8-2 4.300 4.300 0 0 1 8 2c0 6-8 11-8 11zM5 12h4l1.500-3 2.500 6 1.500-3H19"/>',
  goccia: '<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11zM9.500 14.500a2.500 2.500 0 0 0 2.500 2.500"/>', crema: '<path d="M4 9h16v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM3 5h18v4H3zM8 13h4"/>', sole: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>',
  forbici: '<circle cx="6" cy="6" r="2.500"/><circle cx="6" cy="18" r="2.500"/><path d="M8 7.500 20 17M8 16.500 20 7"/>', luna: '<path d="M20 14.500A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10.500z"/>', occhio: '<path d="M2.500 12S6 6 12 6s9.500 6 9.500 6-3.500 6-9.500 6-9.500-6-9.500-6z"/><circle cx="12" cy="12" r="2.500"/>', foto: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',
  ok: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', non: '<path d="M6 6l12 12M18 6 6 18"/>', ret: '<path d="m15 5-7 7 7 7"/>', va: '<path d="m9 5 7 7-7 7"/>', su: '<path d="M6 18 18 6M9 6h9v9"/>',
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICO[n]}</svg>`;
const STELLA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1c.9 6.500 4.500 10.100 11 11-6.500.9-10.100 4.500-11 11-.9-6.500-4.500-10.100-11-11C7.500 11.100 11.100 7.500 12 1z"/></svg>';

// ---------- Dates : avant 4 h du matin, on compte encore la veille ----------
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const base = () => { const d = new Date(); d.setHours(d.getHours() - 4); d.setHours(12, 0, 0, 0); return d; };
const plus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const jour = (n = 0) => iso(plus(base(), n));
const deIso = s => { const [a, m, j] = s.split('-').map(Number); return new Date(a, m - 1, j, 12); };
const lundi = () => { const d = base(); return iso(plus(d, -((d.getDay() + 6) % 7))); };

// ---------- Sauvegarde : téléphone tout de suite, en ligne dès que possible ----------
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const garder = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const COLS = ['jours', 'semaines', 'profil'];
const serveur = Object.fromEntries(COLS.map(c => [c, {}])), files = {}, pret = {};
let attente = lire('gl-attente', {}), db = null, txtEtat = '', charge = false;
const D = c => { const o = { ...serveur[c] }; for (const k in attente) { const [a, id] = k.split('/'); if (a === c) o[id] = attente[k]; } return o; };
const etat = t => { txtEtat = t; if ($('etat')) $('etat').textContent = t; };
// Tant que la sauvegarde n’a pas répondu, on n’écrit que ce qui change ; la fusion se fait à l’envoi.
function ecrire(col, id, ch) { const k = col + '/' + id; attente[k] = { ...D(col)[id], ...ch }; modifs[k] = { ...modifs[k], ...ch }; garder('gl-attente', attente); garder('gl-modifs', modifs); envoyer(k); }
let modifs = lire('gl-modifs', {});
function envoyer(k) {
  const [col, id] = k.split('/');
  if (!db || !pret[col]) return;
  files[k] = (files[k] || Promise.resolve()).then(async () => {
    if (!modifs[k]) return;
    const m = modifs[k], v = { ...serveur[col][id], ...m };
    try { await db.doc(k).set(v); serveur[col][id] = v; if (modifs[k] === m) { delete modifs[k]; delete attente[k]; garder('gl-attente', attente); garder('gl-modifs', modifs); } etat('Enregistré en ligne'); }
    catch { etat('Gardé sur ce téléphone, pas encore en ligne'); }
  });
}
async function connecter() {
  const fini = () => { charge = true; rafraichir(); };
  const alarme = setTimeout(() => { etat('Pas de connexion : gardé sur ce téléphone'); fini(); }, 10000);
  try { db = window.claude?.use ? await window.claude.use('db') : null; } catch { db = null; }
  if (!db) { clearTimeout(alarme); etat('Gardé sur ce téléphone seulement'); return fini(); }
  for (const c of COLS) db.collection(c).onSnapshot(s => {
    const o = {}; s.docs.forEach(d => { o[d.id] = d.data(); }); serveur[c] = o;
    if (!s.metadata.fromCache && !pret[c]) {
      pret[c] = true; Object.keys(modifs).filter(k => k.startsWith(c + '/')).forEach(k => { attente[k] = { ...o[k.split('/')[1]], ...modifs[k] }; envoyer(k); });
      if (COLS.every(x => pret[x])) { clearTimeout(alarme); etat('Enregistré en ligne'); charge = true; }
    }
    rafraichir();
  }, () => { clearTimeout(alarme); pret[c] = false; etat('Hors ligne : gardé sur ce téléphone'); fini(); });
}

// ---------- Suivi : de vrais chiffres, calculés sur les cases cochées ----------
const prof = () => D('profil').moi || {};
const complet = p => QUESTIONS.every(q => p[q.id]);
const part = (d, r) => { const l = [...r.matin, ...r.soir], j = D('jours')[d] || {}; return l.filter(x => j[x.id]).length / l.length; };
const tenu = (d, r) => part(d, r) >= .5;
const serie = r => { let n = 0, k = tenu(jour(), r) ? 0 : 1; while (tenu(jour(-k), r)) { n++; k++; } return n; };

// ---------- Photos : fichier, zoom et cadrage de chaque zone ----------
const FOTO = { mascella: ['mascella', 170, '22% 45%'], capelli: ['capelli'], denti: ['denti', 220, '50% 80%'], look: ['look'], salute: ['salute'], fiducia: ['fiducia'], pelle: ['viso', 420, '39% 53%'], sopracciglia: ['viso', 260, '52% 36%'], occhi: ['viso', 420, '66% 40%'], naso: ['viso', 400, '52% 51%'], labbra: ['viso', 400, '52% 65%'] };
const sfondo = z => { const [f, s, p] = FOTO[z]; return `background-image:url(img/${f}.jpg);background-size:${s ? s + '% auto' : 'cover'};background-position:${p || 'center 25%'}`; };
// zone, point sur le visage (x, y en %), hauteur de l’étiquette, côté
const PUNTI = [['capelli', 38, 12, 14, 's'], ['sopracciglia', 41, 38, 35, 's'], ['pelle', 37, 54, 55, 's'], ['mascella', 36, 65, 75, 's'], ['occhi', 63, 42, 32, 'd'], ['naso', 52, 51, 51, 'd'], ['labbra', 54, 62, 70, 'd']];

// ---------- Pages ----------
let S = { rep: {}, edit: false, forme: null, sch: null };
const zona = id => ZONES.find(z => z.id === id);
const tache = (x, col, fait) => `<button class="tache" data-a="coche" data-c="${col}" data-n="${x.id}" aria-pressed="${!!fait}">${ic(x.o)}<span><b lang="it">${x.i}</b><span>${x.d}</span></span><span class="spu">${ic('ok')}</span></button>`;

function pHome() {
  const p = prof(), ok = complet(p), r = ok && routine(p), s = ok ? serie(r) : 0, j = D('jours')[jour()] || {}, l = ok ? [...r.matin, ...r.soir] : [], f = l.filter(x => j[x.id]).length;
  return `<div class="eroe"><div class="logo">${STELLA}Glow</div><h1>Ciao</h1><p class="mou">${ok ? (s > 1 ? `${s} jours de suite. Continue comme ça.` : 'Ta peau change en 6 à 8 semaines. Un jour à la fois.') : 'Ton guide pour la peau, le visage et le style.'}</p></div>
  <div class="tuili">${[['analisi', 'viso', 'Analisi del viso'], ['pelle', 'siero', 'Skincare'], ['capelli', 'capelli', 'Capelli'], ['denti', 'denti', 'Denti'], ['look', 'look', 'Look e stile']].map(([h, i, t]) => `<a class="vetro" href="#${h}">${ic(i)}${t}</a>`).join('')}</div>
  <a class="vetro banda" href="#salute"><span class="ligne">${ic('salute')}<span>Salute<br><span class="mou">Sommeil, sport, repas</span></span></span><span class="fr">${ic('va')}</span></a>
  <a class="vetro banda" href="#${ok ? 'piano' : 'analisi'}"><svg class="scia" viewBox="0 0 200 90" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="g1"><stop stop-color="#7d5fe0" stop-opacity="0"/><stop offset=".6" stop-color="#a98cff"/><stop offset="1" stop-color="#f4cda6"/></linearGradient></defs><path d="M0 90C90 84 150 60 200 0 165 66 95 90 0 90z" fill="url(#g1)" opacity=".55"/></svg><span><span class="num" style="font-size:22px">Il tuo piano</span><span class="mou">${ok ? `Aujourd’hui : ${f} sur ${l.length}` : '7 questions, une minute'}</span></span><span class="fr">${ic('va')}</span></a>
  <a class="vetro banda" href="#fiducia"><span>Fiducia<br><span class="mou">Les rejets, et comment aborder quelqu’un</span></span><span class="fr">${ic('va')}</span></a>
  <section class="vetro carte piatta"><h2 lang="it">Consiglio del giorno</h2><p>${CONSEILS[Math.round(deIso(jour()) / 864e5) % CONSEILS.length]}</p></section>`;
}
const viso = () => `<div class="viso"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="#d9ccff" stroke-width=".7"><path vector-effect="non-scaling-stroke" d="M4 14V7h7M89 7h7v7M4 82v7h7M89 89h7v-7" stroke-width="2"/>${PUNTI.map(([, x, y, h, l]) => `<path vector-effect="non-scaling-stroke" stroke-width="1" d="M${x} ${y}L${l === 's' ? 12 : 88} ${h}"/>`).join('')}</svg>${PUNTI.map(([z, x, y, h, l]) => `<i style="left:${x}%;top:${y}%"></i><a href="#${z}" style="${l === 's' ? 'left' : 'right'}:16px;top:${h}%"><span lang="it">${zona(z).t}</span></a>`).join('')}</div>`;
const domande = () => {
  const p = { ...prof(), ...S.rep }, n = QUESTIONS.filter(q => !p[q.id]).length;
  return QUESTIONS.map(q => `<section class="vetro carte piatta" id="q-${q.id}"><h2>${q.q}</h2>${q.d ? `<p class="mou">${q.d}</p>` : ''}<div class="choix">${q.r.map(([v, t]) => `<button class="btn" data-a="rep" data-q="${q.id}" data-v="${v}" aria-pressed="${p[q.id] === v}">${t}</button>`).join('')}</div></section>`).join('') + `<button class="btn pri" data-a="valider">${n ? `Encore ${n} réponse${n > 1 ? 's' : ''}` : 'Voir mon analyse'}</button>`;
};
function pAnalisi() {
  const p = prof(), testa = t => `<header class="testa"><h1 lang="it">Analisi del viso</h1><p class="mou">${t}</p></header>`;
  if (!complet(p) && !charge && !Object.keys(S.rep).length) return testa('Ouverture…') + viso();
  if (!complet(p) || S.edit) return testa('Touche une zone du visage, ou réponds aux 7 questions pour avoir ton plan.') + viso() + domande();
  const { f, a } = bilan(p), area = ([z, t, d]) => `<a class="area" href="#${z}"><i style="${sfondo(z)}"></i><span><b lang="it">${t}</b><span>${d}</span></span></a>`;
  return testa('Touche une zone pour savoir quoi faire.') + viso() +
    (p.boutons === 'fort' ? '<section class="vetro carte"><h2>Vois un médecin pour les boutons</h2><p class="mou">Nombreux ou douloureux, ils peuvent laisser des cicatrices. Demande au medico di base de t’envoyer chez un dermatologue. En attendant, garde la routine douce.</p></section>' : '') +
    (f.length ? `<section class="vetro carte piatta"><div class="tit"><span class="spu">${ic('ok')}</span><h2 lang="it">Punti di forza</h2></div>${f.map(area).join('')}</section>` : '') +
    (a.length ? `<section class="vetro carte piatta"><div class="tit m"><span class="spu">${ic('su')}</span><h2 lang="it">Aree da migliorare</h2></div>${a.map(area).join('')}</section>` : '') +
    `<p class="mou">Basé sur tes réponses, pas sur une photo. Pas de note : aucune appli ne mesure la beauté.</p><a class="btn pri" href="#piano">Vai al piano</a><button class="btn" data-a="modifier">Changer mes réponses</button>`;
}
function pPiano() {
  const p = prof(), testa = '<header class="testa"><h1 lang="it">Il tuo piano</h1>';
  if (!complet(p)) return testa + `<p class="mou">${charge ? 'Réponds d’abord aux 7 questions : ton plan en dépend.' : 'Ouverture…'}</p></header>` + (charge ? '<a class="btn pri" href="#analisi">Répondre aux questions</a>' : '');
  const r = routine(p), j = D('jours')[jour()] || {}, sm = D('semaines'), w = sm[lundi()] || {}, deb = deIso(p.debut || jour()), n = Math.max(1, Math.round((deIso(jour()) - deb) / 864e5) + 1);
  const h = new Date().getHours(), sch = S.sch || (h >= 16 || h < 4 ? 'soir' : 'matin'), sem = sch === 'semaine', l = r[sch], o = sem ? w : j, fatti = l.filter(x => o[x.id]).length;
  let tn = 0; for (let k = 0; k < Math.min(n, 56); k++) if (tenu(iso(plus(deb, k)), r)) tn++;
  const pc = Math.round(tn / 56 * 100), C = 2 * Math.PI * 44, m = Math.min(n, 14), pts = Array.from({ length: m }, (_, k) => [m === 1 ? 6 : 6 + k * 288 / (m - 1), 84 - 72 * part(jour(k - m + 1), r)]), der = pts[m - 1];
  const avis = Object.entries(sm).filter(([, v]) => v.avis).sort((a, b) => b[0].localeCompare(a[0]));
  return testa + `<p class="mou">Jour ${n}${n <= 56 ? ' sur 56' : ''}. La peau change en 6 à 8 semaines.</p></header>
  <div class="schede">${[['matin', 'Mattina', r.matin, j], ['soir', 'Sera', r.soir, j], ['semaine', 'Settimana', r.semaine, w]].map(([k, t, x, y]) => `<button data-a="scheda" data-v="${k}" aria-pressed="${k === sch}"><span lang="it">${t}</span><small>${x.filter(i => y[i.id]).length} sur ${x.length}</small></button>`).join('')}</div>
  <section class="vetro carte"><div class="ligne"><h2 lang="it">${sem ? 'Questa settimana' : 'Routine di oggi'}</h2><span class="mou">${fatti}/${l.length}</span></div><div>${l.map(x => tache(x, sem ? 'semaines' : 'jours', o[x.id])).join('')}</div></section>
  <section class="vetro carte"><div class="prog"><div class="anello"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="g2" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#f4cda6"/><stop offset=".35" stop-color="#a98cff"/><stop offset="1" stop-color="#d9ccff"/></linearGradient></defs><circle cx="50" cy="50" r="44" fill="none" stroke="#2c2935" stroke-width="7"/>${tn ? `<circle cx="50" cy="50" r="44" fill="none" stroke="url(#g2)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C * tn / 56} ${C}" transform="rotate(-90 50 50)"/>` : ''}</svg><div><span class="num">${pc}%</span>du programme</div></div>
  <div><h2 lang="it">Progressi</h2><p class="mou">${tn} jour${tn > 1 ? 's' : ''} tenu${tn > 1 ? 's' : ''} sur 56. Un jour compte dès la moitié de la routine.</p></div></div>
  <svg class="curva" viewBox="0 0 300 92" role="img" aria-label="Part de la routine faite, ${m} derniers jours"><defs><linearGradient id="g3" x2="0" y2="1"><stop stop-color="#a98cff" stop-opacity=".6"/><stop offset="1" stop-color="#a98cff" stop-opacity="0"/></linearGradient></defs><path d="M6 84H294" stroke="#36333f"/>${m > 1 ? `<path d="M${pts.map(q => q.join(' ')).join('L')}L${der[0]} 84L6 84z" fill="url(#g3)"/><path d="M${pts.map(q => q.join(' ')).join('L')}" fill="none" stroke="#c5b0ff" stroke-width="2" stroke-linejoin="round"/>` : ''}${pts.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="3" fill="#efe9ff"/>`).join('')}</svg><p class="mou">${m > 1 ? `Ta routine sur les ${m} derniers jours` : 'Ta courbe commence aujourd’hui'}</p></section>
  <section class="vetro carte piatta"><h2>Ta peau, comparée à la semaine dernière ?</h2><div class="choix l">${[['mieux', 'Mieux'], ['pareil', 'Pareil'], ['pire', 'Pire']].map(([v, t]) => `<button class="btn" data-a="avis" data-v="${v}" aria-pressed="${w.avis === v}">${t}</button>`).join('')}</div>${w.avis === 'pire' ? `<p class="mou">${p.boutons !== 'non' ? 'Un gel anti-boutons peut empirer un peu les choses au début. Si ça brûle ou si ça pèle beaucoup, arrête-le quelques jours.' : 'Arrête le dernier produit ajouté.'} Garde seulement nettoyant et crème. Si ça gonfle ou si ça dure, vois un médecin.</p>` : ''}${n >= 56 && avis.length && avis[0][1].avis !== 'mieux' ? '<p>Après 8 semaines sans vrai mieux, passe voir un médecin ou un dermatologue.</p>' : ''}</section>
  <p class="mou" id="etat">${txtEtat}</p>`;
}
function pZona(z) {
  const p = prof(), li = (l, c, i) => `<ul class="li ${c}">${l.map(x => `<li>${ic(i)}<span>${x}</span></li>`).join('')}</ul>`, f = FORMES.find(x => x.id === (S.forme || p.forme));
  return `<div class="foto" style="${sfondo(z.id)}"><a class="ret" href="#analisi">${ic('ret')}Viso</a><div><h1 lang="it">${z.t}</h1><p>${z.q}</p></div></div><p>${z.v}</p>` +
    (z.id === 'capelli' ? `<section class="vetro carte"><h2>La forme de ton visage</h2><p class="mou">Cheveux tirés en arrière, face au miroir.</p><div class="choix l">${FORMES.map(x => `<button class="btn" data-a="forme" data-v="${x.id}" aria-pressed="${f === x}">${x.t}</button>`).join('')}</div>${f ? `<p>${f.c} ${f.b}</p><h3>À dire au coiffeur</h3><p class="it" lang="it">${f.i}</p><button class="btn" data-a="copier" data-t="${esc(f.i)}">Copier la phrase</button>` : ''}</section>` : '') +
    `<section class="vetro carte"><h2 lang="it">Cosa fare</h2>${li(z.f, '', 'ok')}</section><section class="vetro carte piatta"><h2 lang="it">Da evitare</h2>${li(z.e, 'non', 'non')}</section>` +
    (z.id === 'pelle' && p.teint === 'fonce' ? '<section class="vetro carte piatta"><h2>Pour ton teint</h2><p>Sur une peau foncée, une irritation laisse plus facilement une tache. Va doucement avec le gel anti-boutons, et ne perce rien. Pour les taches qui restent, un dermatologue a de bons traitements.</p></section>' : '') +
    (z.id === 'mascella' && p.barbe !== 'non' ? '<section class="vetro carte piatta"><h2>Boutons de rasage ?</h2><p>Rase après la douche, dans le sens du poil, sans tendre la peau. S’ils restent, laisse pousser une barbe courte : tu devrais en voir moins en un mois. S’ils durent, vois un dermatologue.</p></section>' : '') +
    (z.n ? `<section class="vetro carte"><p>${z.n}</p></section>` : '') +
    `<h2 lang="it">Altre zone</h2><div class="griglia">${ZONES.filter(x => x !== z).map(x => `<a href="#${x.id}"><i style="${sfondo(x.id)}"></i><span lang="it">${x.t}</span></a>`).join('')}</div>`;
}
const pVerita = () => `<header class="testa"><h1 lang="it">Vero o falso</h1><p class="mou">Les conseils looksmaxxing de TikTok, triés.</p></header>${MYTHES.map(([g, t, d]) => `<section class="vetro carte piatta" style="gap:6px"><p class="verd ${g}" lang="it">${VERDICT[g]}</p><h2>${t}</h2><p class="mou">${d}</p></section>`).join('')}<section class="vetro carte piatta"><h2 lang="it">Fonti</h2><div class="src">${SOURCES.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</div><p class="mou">Conseils généraux, décembre 2026. Ils ne remplacent pas un médecin.</p></section>`;
const phrase = x => x.i + (x.id === 'p3' && prof().teint === 'fonce' ? ', invisibile, senza scia bianca' : '');
function pProdotti() {
  const p = prof(), ok = complet(p), a = D('profil').achats || {}, l = PRODUITS.filter(x => x.g === 'base' || x.g === 'plus' || (x.g === 'boutons' && ok && p.boutons !== 'non') || (x.g === 'barbe' && p.barbe === 'courte') || (x.g === 'rase' && p.barbe === 'rase'));
  const bloc = (t, d, g) => { const m = l.filter(x => g.includes(x.g)); return m.length ? `<section class="vetro carte"><h2 lang="it">${t}</h2><p class="mou">${d}</p><div>${m.map(x => `<button class="tache" data-a="achat" data-n="${x.id}" aria-pressed="${!!a[x.id]}">${ic(x.o)}<span><b>${x.t}</b><span class="it" lang="it">${phrase(x)}</span><span>${x.w}</span></span><span class="spu">${ic('ok')}</span></button>`).join('')}</div></section>` : ''; };
  return `<header class="testa"><h1 lang="it">Prodotti</h1><p class="mou">En violet, la phrase à dire à la farmacia. Coche ce que tu as déjà.</p></header>` + bloc('Prima questi tre', 'Ils font presque tout le travail. Le supermarché en a aussi, et une petite marque suffit.', ['base']) + bloc('Contro i brufoli', 'À ajouter après deux semaines de routine de base.', ['boutons']) + bloc('Dopo, con calma', 'Un à la fois.', ['barbe', 'rase', 'plus']) +
    `<button class="btn pri" data-a="copier" data-t="${esc(l.filter(x => !a[x.id]).map(x => '- ' + phrase(x)).join('\n'))}">Copier ma liste en italien</button>`;
}

// ---------- Navigation et actions ----------
const NAV = [['home', 'Home', 'home', pHome], ['piano', 'Piano', 'piano', pPiano], ['analisi', 'Analisi', '', pAnalisi], ['verita', 'Verità', 'vero', pVerita], ['prodotti', 'Prodotti', 'prod', pProdotti]];
function aller(haut = true) {
  const h = location.hash.slice(1), z = zona(h), pg = NAV.find(n => n[0] === h) || NAV[0], foc = document.activeElement?.dataset, y = scrollY;
  vue.innerHTML = z ? pZona(z) : pg[3]();
  $('nav').innerHTML = NAV.map(([r, t, i]) => `<a href="#${r}" ${(z ? 'analisi' : pg[0]) === r ? 'aria-current="page"' : ''}>${i ? ic(i) : `<span class="sfera">${STELLA}</span>`}${t}</a>`).join('');
  scrollTo(0, haut ? 0 : y);
  if (!haut && foc?.a) [...vue.querySelectorAll('[data-a]')].find(b => ['a', 'n', 'v', 'q', 'c'].every(k => b.dataset[k] === foc[k]))?.focus({ preventScroll: true });
}
const rafraichir = () => aller(false);
let tb; const dire = t => { const b = $('bulle'); b.textContent = t; b.hidden = false; clearTimeout(tb); tb = setTimeout(() => { b.hidden = true; }, 2200); };
const ACT = {
  rep: d => { S.rep[d.q] = d.v; aller(false); },
  valider: () => {
    const p = { ...prof(), ...S.rep }, q = QUESTIONS.find(x => !p[x.id]);
    if (q) { $('q-' + q.id).scrollIntoView({ block: 'center' }); return dire('Il manque cette réponse'); }
    ecrire('profil', 'moi', { ...S.rep, ...(prof().debut ? {} : { debut: jour() }) }); S.rep = {}; S.edit = false; aller(); dire('Ton plan est prêt');
  },
  modifier: () => { S.edit = true; aller(false); $('q-peau').scrollIntoView(); },
  scheda: d => { S.sch = d.v; aller(false); },
  coche: d => { const id = d.c === 'jours' ? jour() : lundi(); ecrire(d.c, id, { [d.n]: D(d.c)[id]?.[d.n] ? 0 : 1 }); aller(false); },
  avis: d => { ecrire('semaines', lundi(), { avis: d.v }); aller(false); },
  forme: d => { S.forme = d.v; ecrire('profil', 'moi', { forme: d.v }); aller(false); },
  achat: d => { ecrire('profil', 'achats', { [d.n]: D('profil').achats?.[d.n] ? 0 : 1 }); aller(false); },
  copier: async d => { if (!d.t) return dire('Tu as déjà tout'); try { await navigator.clipboard.writeText(d.t); dire('Copié'); } catch { dire('Copie impossible ici'); } },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) ACT[b.dataset.a]({ ...b.dataset }); });
addEventListener('hashchange', () => { S.edit = false; aller(); });
let vu = jour(); document.addEventListener('visibilitychange', () => { if (!document.hidden && jour() !== vu) { vu = jour(); S.sch = null; rafraichir(); } });
window.claude?.hot?.snapshot?.(() => ({ S }));
const lancer = d => { if (d?.S) S = { ...S, ...d.S }; aller(!d?.S); connecter(); };
window.claude?.hot?.ready ? window.claude.hot.ready(lancer) : lancer(window.claude?.hot?.data ?? {});
}
