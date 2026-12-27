{
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const eur = n => (Object.is(n, -0) ? 0 : n).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const num = v => { const n = parseFloat(String(v ?? '').replace(/\s/g, '').replace(',', '.')); return Number.isFinite(n) && n >= 0 ? n : 0; };
const jour = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const OK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l6 6L20 6"/></svg>';
const vue = $('vue');

// ---------- Mémoire locale et sauvegarde en ligne ----------
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const garder = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const COLS = ['fait', 'ventes', 'idees'];
const serveur = { fait: {}, ventes: {}, idees: {} };
let attente = lire('ecom-attente', {});   // écritures pas encore confirmées : { 'fait/d1': {...} ou null si supprimé }
let db = null;
const files = {}, pret = {};
const D = c => {
  const o = { ...serveur[c] };
  for (const k in attente) { const [a, id] = k.split('/'); if (a === c) { if (attente[k]) o[id] = attente[k]; else delete o[id]; } }
  return o;
};
const etat = t => { $('etat').textContent = t; };
function ecrire(col, id, val) {
  attente[col + '/' + id] = val; garder('ecom-attente', attente);
  envoyer(col + '/' + id); peindre(col);
}
function envoyer(k) {
  const [col, id] = k.split('/');
  if (!db || !pret[col]) return;
  files[k] = (files[k] || Promise.resolve()).then(async () => {
    if (!(k in attente)) return;
    const v = attente[k];
    try {
      const ref = db.doc(k);
      await (v ? ref.set(v) : ref.delete());
      if (v) serveur[col][id] = v; else delete serveur[col][id];
      if (attente[k] === v) { delete attente[k]; garder('ecom-attente', attente); }
      etat('Enregistré');
    } catch { etat('Gardé sur ce téléphone, pas encore en ligne'); }
  });
}
async function connecter() {
  etat('Connexion…');
  const alarme = setTimeout(() => etat('Pas de connexion : gardé sur ce téléphone'), 10000);
  try { db = window.claude?.use ? await window.claude.use('db') : null; } catch { db = null; }
  if (!db) { clearTimeout(alarme); etat('Gardé sur ce téléphone seulement'); return; }
  for (const c of COLS) db.collection(c).onSnapshot(s => {
    const o = {}; s.docs.forEach(d => { o[d.id] = d.data(); }); serveur[c] = o;
    if (!s.metadata.fromCache && !pret[c]) {
      pret[c] = true; Object.keys(attente).filter(k => k.startsWith(c + '/')).forEach(envoyer);
      if (COLS.every(x => pret[x])) { clearTimeout(alarme); etat('Progrès enregistré'); }
    }
    peindre(c);
  }, () => { clearTimeout(alarme); pret[c] = false; etat('Hors ligne : gardé sur ce téléphone'); });
}

// ---------- État de l’écran, conservé quand la page se met à jour ----------
let S = { f: {}, test: 'fournisseur', rep: {}, crit: {}, editV: null, editI: null, tout: false };
const CALC0 = { cPrix: '25', cProd: '7', cEmb: '0,60', cLiv: '5,50', cPct: '2,1', cFixe: '0,30', cPub: '0', cRet: '5', cMois: '32' };
const fait = id => !!D('fait')[id];
const nbFait = n => COURS.filter(c => (!n || c.n === n) && fait(c.id)).length;
const total = n => COURS.filter(c => c.n === n).length;
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const benef = v => num(v.prix) - num(v.cout);
const ventes = () => Object.entries(D('ventes')).map(([id, v]) => ({ id, ...v })).sort((a, b) => String(b.date).localeCompare(String(a.date)) || (b.le || 0) - (a.le || 0));

// ---------- Menu ----------
const MENU = [
  ['cours', 'Cours', '<path d="M4 5h7v15H4zM13 5h7v15h-7z"/>'],
  ['depart', 'Départ', '<path d="M5 21V4M5 5h13l-3 4 3 4H5"/>'],
  ['arnaques', 'Arnaques', '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM12 8v5M12 16v.5"/>'],
  ['grossistes', 'Grossistes', '<path d="M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9"/>'],
  ['outils', 'Outils', '<path d="M5 3h14v18H5zM8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/>']
];
$('nav').innerHTML = MENU.map(m => `<a href="#${m[0]}" data-m="${m[0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${m[2]}</svg>${m[1]}</a>`).join('');

// ---------- Cours ----------
function pageCours() {
  return `<section class="hero"><div class="colis"><div><h1>De zéro à ta boutique</h1><p>${COURS.length} leçons courtes, chacune avec un exemple, un exercice et deux questions. Chaque leçon finie remplit une partie du code-barres.</p><p><a class="btn" id="suite"></a></p></div>
<div class="etq"><div class="haut"><div><span>Contenu du colis</span><b>Le e-commerce de A&nbsp;à&nbsp;Z</b></div><div><span>Leçons finies</span><b id="nbl"></b></div></div>
<div><div class="barres" id="barres" role="img"></div></div>
<div class="haut"><div><span>Tu en es au</span><b id="nivo"></b></div><div><span>Expédié à</span><b>Toi</b></div></div></div></div></section>`
  + NIVEAUX.map(n => `<section class="bande ${n.n === 2 ? 'zone' : ''}"><div class="niv"><h2>${n.t}</h2><span class="mou" id="nv${n.n}"></span></div><p class="mou">${n.d}</p><ul class="lecons">${COURS.filter(c => c.n === n.n).map(c => `<li data-f="${c.id}"><a href="#l-${c.id}"><span class="rond">${OK}</span><span>${c.t}</span><small>${c.m} min</small></a></li>`).join('')}</ul></section>`).join('');
}
function peindreCours() {
  const s = COURS.find(c => !fait(c.id));
  $('suite').href = '#l-' + (s || COURS[0]).id;
  $('suite').textContent = !s ? 'Revoir la première leçon' : (nbFait() ? 'Continuer : ' : 'Commencer : ') + s.t;
  $('nbl').textContent = nbFait() + ' / ' + COURS.length;
  $('nivo').textContent = s ? 'Niveau ' + NIVEAUX[s.n - 1].t.toLowerCase() : 'Tout est fini';
  $('barres').innerHTML = COURS.map((c, i) => `<i class="${i % 3 === 1 || i % 7 === 2 ? 'l' : ''} ${fait(c.id) ? 'ok' : ''}"></i>${COURS[i + 1] && COURS[i + 1].n !== c.n ? '<i class="sep"></i>' : ''}`).join('');
  $('barres').setAttribute('aria-label', `Code-barres : ${nbFait()} leçons finies sur ${COURS.length}`);
  NIVEAUX.forEach(n => { $('nv' + n.n).textContent = nbFait(n.n) + ' sur ' + total(n.n); });
}
const ordre = (q, id, k) => { const g = (id.charCodeAt(1) + id.charCodeAt(0) + k * 2) % q[1].length; return q[1].map((_, i) => (i + g) % q[1].length); };
function pageLecon(c) {
  const i = COURS.indexOf(c), suiv = COURS[i + 1];
  return `<article class="bande"><div class="lecon"><a class="btn lien" href="#cours">Toutes les leçons</a><h1>${c.t}</h1><p class="mou" style="margin-top:10px">Niveau ${NIVEAUX[c.n - 1].t.toLowerCase()}, ${c.m} minutes</p>${c.b}
<div class="enc"><h3>Exemple</h3><p>${c.e}</p></div><h3>À toi de faire</h3><p>${c.a}</p>
<h2 style="margin-top:30px">Deux questions</h2>${c.q.map((q, k) => `<h3 id="q${k}">${q[0]}</h3><div class="rep" role="group" aria-labelledby="q${k}">${ordre(q, c.id, k).map(o => `<button data-a="rep" data-c="${c.id}" data-k="${k}" data-o="${o}">${q[1][o]}</button>`).join('')}</div><p class="expl" id="e${k}" role="status"></p>`).join('')}
<div class="pied"><button class="plein" data-a="fini" data-id="${c.id}">${suiv ? 'J’ai compris, leçon suivante' : 'J’ai compris, c’est fini'}</button><button data-a="cocher" data-id="${c.id}" data-lecon id="coche"></button></div></div></article>`;
}
function montrerRep(c, k, o) {
  const q = c.q[k];
  vue.querySelectorAll(`[data-a=rep][data-k="${k}"]`).forEach(b => { b.className = +b.dataset.o === q[2] ? 'juste' : +b.dataset.o === o ? 'faux' : ''; });
  $('e' + k).textContent = (o === q[2] ? 'Exact. ' : 'Pas tout à fait. ') + q[3];
}

// ---------- Départ ----------
const PALIERS = [50, 200, 500, 1000, 3000, 10000];
function pageDepart() {
  return `<section class="hero"><div class="duo"><div><h1>Mes premiers sous</h1><p>On commence avec ce que tu as déjà chez toi. Tu dépenses seulement l’argent que tu as gagné ici.</p></div><div><span>Bénéfice de tes ventes notées</span><div class="gros" id="gagne"></div><div class="jauge"><i id="gj"></i></div><p id="gt" style="margin-top:4px"></p><p><a class="btn" href="#ventes">Noter une vente</a></p></div></div></section>`
  + DEPART.map((e, i) => `<section class="bande ${i % 2 ? 'zone' : ''}"><div class="niv"><h2>${e.t}</h2><span class="mou" id="ph${i}"></span></div><p><b>${e.b}.</b> ${e.d}</p><div>${e.s.map(s => `<div class="etape" data-f="${s[0]}"><button role="checkbox" data-a="cocher" data-id="${s[0]}" aria-label="${s[1]}"><span class="rond">${OK}</span></button><details><summary>${s[1]}</summary><p>${s[2]}</p></details></div>`).join('')}</div></section>`).join('')
  + `<section class="bande"><h2>Huit trucs qui font vendre</h2><div class="tips">${TIPS.map(t => `<div><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join('')}</div><div class="enc"><p>Rien ici ne garantit un gain. Si quelqu’un te garantit de l’argent, va voir l’onglet Arnaques.</p></div></section>`;
}
function peindreDepart() {
  const g = ventes().reduce((a, v) => a + benef(v), 0), p = PALIERS.find(x => x > g) || PALIERS.at(-1);
  $('gagne').textContent = eur(g); $('gj').style.width = Math.max(0, Math.min(100, g / p * 100)) + '%';
  $('gt').textContent = g >= PALIERS.at(-1) ? 'Tu as dépassé tous les paliers.' : 'Encore ' + eur(p - g) + ' avant le palier de ' + p.toLocaleString('fr-FR') + ' €';
  DEPART.forEach((e, i) => { $('ph' + i).textContent = e.s.filter(s => fait(s[0])).length + ' sur ' + e.s.length; });
}

// ---------- Arnaques ----------
function pageArnaques() {
  return `<section class="hero"><h1>C’est une arnaque ?</h1><p>Choisis ce qui te fait douter et réponds. Le résultat te dit quoi faire avant de payer ou d’envoyer.</p></section>
<section class="bande"><div class="choix" role="group" aria-label="Type de test">${Object.entries(TESTS).map(([k, t]) => `<button data-a="test" data-t="${k}">${t.t}</button>`).join('')}</div><div id="test"></div></section>
<section class="bande zone"><h2>Les pièges connus</h2><div>${ARNAQUES.map(a => `<details class="pli"><summary><span>${a.t}<small class="mou">${a.c}</small></span></summary><ul>${a.s.map(s => `<li>${s}</li>`).join('')}</ul><p><b>Quoi faire :</b> ${a.f}</p></details>`).join('')}</div></section>
<section class="bande"><h2>Tu t’es déjà fait avoir ?</h2><p>Ça arrive à beaucoup de monde. Fais ces quatre choses aujourd’hui, dans l’ordre.</p><ol>${DEJA.map(d => `<li><b>${d[0]}.</b> ${d[1]}</li>`).join('')}</ol><p><a class="btn" href="https://www.commissariatodips.it">Site de la Polizia Postale</a></p></section>`;
}
function dessinerTest() {
  const t = TESTS[S.test], r = S.rep[S.test] || {};
  vue.querySelectorAll('[data-a=test]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === S.test));
  $('test').innerHTML = `<p>${t.i}</p>${t.q.map((q, i) => `<fieldset class="crit"><legend>${q[0]}</legend><div class="choix">${['Oui', 'Non', 'Je ne sais pas'].map((x, v) => `<button data-a="rt" data-i="${i}" data-v="${v}" aria-pressed="${r[i] === v}">${x}</button>`).join('')}</div></fieldset>`).join('')}<div id="verdict" role="status"></div><button class="lien" data-a="raz">Recommencer le test</button>`;
  verdict();
}
function verdict() {
  const t = TESTS[S.test], r = S.rep[S.test] || {}, n = Object.keys(r).length;
  const oui = t.q.filter((_, i) => r[i] === 0), flou = t.q.filter((_, i) => r[i] === 2);
  const grave = oui.some(q => q[1] === 3), pts = oui.reduce((a, q) => a + q[1], 0);
  if (!n) { $('verdict').innerHTML = ''; return; }
  const reste = t.q.length - n;
  let titre, txt, mal = true;
  if (grave) { titre = 'Stop'; txt = 'Ne paie rien, n’envoie rien, ne donne aucun code. Au moins un signe très grave est là.'; }
  else if (pts >= 3) { titre = 'Méfie-toi'; txt = 'Plusieurs mauvais signes. Ne continue pas tant que tout n’est pas éclairci.'; }
  else if (reste) { titre = 'Continue'; txt = `Encore ${reste} question${reste > 1 ? 's' : ''}.`; mal = false; }
  else if (flou.length) { titre = 'Vérifie d’abord'; txt = 'Pas de signe grave, mais il te manque des réponses.'; mal = false; }
  else { titre = 'Rien d’alarmant'; txt = 'Ce n’est pas une garantie. Garde un petit montant et un paiement protégé.'; mal = false; }
  $('verdict').innerHTML = `<div class="verdict ${mal ? 'mal' : ''}"><div class="gros">${titre}</div><p>${txt}</p>${oui.length ? '<ul>' + oui.map(q => `<li>${q[2]}</li>`).join('') + '</ul>' : ''}${flou.length ? '<p><b>À vérifier :</b></p><ul>' + flou.map(q => `<li>${q[2]}</li>`).join('') + '</ul>' : ''}</div>`;
}

// ---------- Grossistes ----------
function pageGrossistes() {
  return `<section class="hero"><h1>Où trouver tes produits</h1><p>Du plus simple au plus risqué. Je n’ai rien acheté sur ces sites : la liste vient de recherches faites le 27 décembre 2026. Vérifie toujours le vendeur, et commande un échantillon.</p></section>`
  + GROSSISTES.map(g => `<section class="bande ${g.n === 2 ? 'zone' : ''}"><div class="niv"><h2>${g.t}</h2></div><p>${g.d}</p>${g.n > 1 ? `<p class="mou" id="vr${g.n}"></p>` : ''}<div>${g.f.map(f => `<details class="pli fiche"><summary><span>${f.t}<small class="mou">${f.p}</small></span></summary><dl><dt>Partita IVA</dt><dd>${f.i}</dd><dt>Coût</dt><dd>${f.k}</dd><dt>Attention</dt><dd>${f.a}</dd></dl>${f.u ? `<p><a class="btn" href="${f.u}">Ouvrir le site</a></p>` : ''}</details>`).join('')}</div></section>`).join('')
  + `<section class="bande zone"><h2>Vérifier un vendeur en cinq minutes</h2><p>Services gratuits. Fais-les avant le premier paiement, puis passe le <a href="#arnaques">test anti-arnaque</a>.</p><div>${VERIF.map(v => `<div class="ligne"><span><a href="${v[2]}"><b>${v[0]}</b></a><br><small>${v[1]}</small></span></div>`).join('')}</div></section>
<section class="bande"><h2>Messages prêts à envoyer</h2><p>Copie, puis remplace ce qui est entre crochets.</p><div>${MESSAGES.map((m, i) => `<details class="pli"><summary><span>${m[0]}<small class="mou">${m[1]}</small></span></summary><pre id="msg${i}">${esc(m[2])}</pre><p><button class="plein" data-a="copier" data-i="${i}">Copier le message</button></p></details>`).join('')}</div></section>`;
}
function peindreGrossistes() {
  [2, 3].forEach(n => { const a = nbFait(n - 1), b = total(n - 1); $('vr' + n).textContent = a === b ? 'Tu as fini le niveau ' + NIVEAUX[n - 2].t.toLowerCase() + ' : tu es prêt pour cette étape.' : `Conseillé après le niveau ${NIVEAUX[n - 2].t.toLowerCase()} : tu as fini ${a} leçon${a > 1 ? 's' : ''} sur ${b}.`; });
}

// ---------- Outils ----------
const OUTILS = [['calcul', 'Calculateur'], ['ventes', 'Mes ventes'], ['idees', 'Idées de produits'], ['lexique', 'Lexique']];
const tete = (k, t, d) => `<section class="hero"><h1>${t}</h1><p>${d}</p></section><section class="bande" style="padding-bottom:0"><div class="choix">${OUTILS.map(o => `<a class="btn ${o[0] === k ? 'plein' : ''}" href="#${o[0]}" ${o[0] === k ? 'aria-current="page"' : ''}>${o[1]}</a>`).join('')}</div></section>`;
const champ = (id, l, x = '', cl = '') => `<label class="${cl}" for="${id}">${l}<input id="${id}" ${x || 'inputmode="decimal" autocomplete="off"'}></label>`;
const PRESETS = { vinted: ['Vinted, particulier', { cPct: '0', cFixe: '0', cLiv: '0', cMois: '0', cRet: '0', cPub: '0' }], boutique: ['Ma boutique', { cPct: '2,1', cFixe: '0,30', cLiv: '5,50', cMois: '32', cRet: '5' }], tiktok: ['TikTok Shop', { cPct: '9', cFixe: '0', cLiv: '5,50', cMois: '0', cRet: '5' }] };
function pageCalcul() {
  return tete('calcul', 'Combien il te reste ?', 'Les chiffres affichés au début sont un exemple. Mets les tiens.')
  + `<section class="bande"><div class="duo"><div><p class="mou">Remplir les frais pour :</p><div class="choix">${Object.entries(PRESETS).map(([k, p]) => `<button data-a="preset" data-k="${k}">${p[0]}</button>`).join('')}</div><div class="champs" style="grid-template-columns:repeat(2,minmax(0,1fr))">
${champ('cPrix', 'Prix de vente (€)')}${champ('cProd', 'Produit, IVA et transport compris (€)')}${champ('cEmb', 'Emballage (€)')}${champ('cLiv', 'Livraison payée par toi (€)')}${champ('cPct', 'Commission (%)')}${champ('cFixe', 'Frais fixes par vente (€)')}${champ('cPub', 'Pub par vente (€)')}${champ('cRet', 'Colis qui reviennent (%)')}${champ('cMois', 'Abonnements par mois (€)', '', 'large')}</div></div><div id="res" role="status"></div></div></section>`;
}
function compte(p, sansPub) {
  const v = k => num(S.f[k] ?? CALC0[k]);
  const prod = v('cProd'), emb = v('cEmb'), liv = v('cLiv'), fr = p * v('cPct') / 100 + v('cFixe'), pub = sansPub ? 0 : v('cPub'), r = Math.min(100, v('cRet')) / 100;
  const net = p - prod - emb - liv - fr - pub;
  // Un retour annule la vente et garde les frais d’envoi, d’emballage, de paiement et de pub. Le produit revient en état d’être revendu.
  const ret = r * (net + emb + liv + fr + pub);
  return { l: [['Produit', prod], ['Emballage', emb], ['Livraison', liv], ['Commission et paiement', fr], ['Pub', pub], ['Retours, en moyenne', ret]], net: net - ret };
}
function calculer() {
  const p = num(S.f.cPrix ?? CALC0.cPrix), c = compte(p), m = p ? c.net / p * 100 : 0, mois = num(S.f.cMois ?? CALC0.cMois);
  let mini = null; for (let x = 0.5; x <= 3000; x += 0.5) if (compte(x).net / x >= 0.3) { mini = x; break; }
  const maxPub = compte(p, true).net, nb = x => Math.ceil(x / c.net).toLocaleString('fr-FR');
  if (!p) { $('res').innerHTML = '<p>Mets un prix de vente pour voir le résultat.</p>'; return; }
  $('res').innerHTML = `<div class="verdict ${m < 15 ? 'mal' : ''}" style="margin-top:0"><span>Il te reste par vente</span><div class="gros">${eur(c.net)}</div><p style="margin:0">${m.toLocaleString('fr-FR', { maximumFractionDigits: 0 })} % du prix. ${c.net <= 0 ? 'Tu perds de l’argent à chaque vente.' : m < 15 ? 'C’est trop peu : un problème et tu perds.' : m < 30 ? 'Possible, mais serré.' : 'Bonne base.'}</p></div>
<div style="margin-top:18px">${c.l.filter(x => x[1] > 0).map(x => `<div class="part"><span>${x[0]}</span><span>${eur(x[1])}</span><div><i style="width:${Math.min(100, x[1] / p * 100)}%"></i></div></div>`).join('')}<div class="part r"><span>Pour toi</span><span>${eur(c.net)}</span><div><i style="width:${Math.max(0, Math.min(100, m))}%"></i></div></div></div>
<ul>${mini && m < 30 ? `<li>Pour garder 30 %, vends à <b>${eur(mini)}</b> ou plus.</li>` : ''}${!mini ? '<li>Avec ces frais, aucun prix ne laisse 30 %.</li>' : ''}${maxPub > 0 ? `<li>Pub maximum pour ne rien perdre : <b>${eur(maxPub)}</b> par vente.</li>` : ''}${c.net > 0 && mois ? `<li><b>${nb(mois)}</b> ventes par mois pour payer tes abonnements.</li>` : ''}${c.net > 0 ? `<li>Avec partita IVA, compte environ <b>${nb(mois + 4612 / 12)}</b> ventes par mois pour payer aussi l’INPS au tarif plein.</li>` : ''}</ul><p class="mou">Avant impôts.</p>`;
}
const OU = ['Vinted', 'Subito', 'eBay', 'Ma boutique', 'TikTok Shop', 'En main propre', 'Autre'];
function pageVentes() {
  return tete('ventes', 'Mes ventes', 'Note chaque vente avec tous ses coûts. Le bénéfice se met à jour ici et dans Départ.')
  + `<section class="bande"><h2 id="vt">Noter une vente</h2><form id="fv"><div class="champs">${champ('vNom', 'Objet', 'maxlength="80" autocomplete="off" placeholder="Giacca di jeans"', 'large')}${champ('vPrix', 'Encaissé (€)')}${champ('vCout', 'Tous les coûts (€)')}<label for="vOu">Vendu sur<select id="vOu">${OU.map(o => `<option>${o}</option>`).join('')}</select></label>${champ('vDate', 'Date (vide : aujourd’hui)', 'type="date"')}<label class="large" for="vPerso">Type<select id="vPerso"><option value="p">Un objet à moi</option><option value="r">Acheté ou fabriqué pour vendre</option></select></label></div><p id="verr" class="rouge" role="alert"></p><div class="pied" style="margin-top:0"><button class="plein" id="vok">Enregistrer</button><button type="button" class="lien" data-a="annulV" id="vann" hidden>Annuler</button></div></form></section>
<section class="bande zone" id="bilan"></section><section class="bande"><h2>Historique</h2><div id="lv"></div></section>`;
}
function peindreVentes() {
  const an = String(new Date().getFullYear()), v = ventes(), va = v.filter(x => String(x.date).startsWith(an));
  const enc = va.reduce((a, x) => a + num(x.prix), 0), g = va.reduce((a, x) => a + benef(x), 0), rev = va.filter(x => x.type === 'r').length;
  $('bilan').innerHTML = `<h2>Bilan ${an}</h2><div class="duo"><div><span class="mou">Bénéfice</span><div class="gros">${eur(g)}</div><p>${eur(enc)} encaissés</p></div><div><b>Limites après lesquelles une plateforme prévient le fisc</b><div class="part"><span>Ventes</span><span>${va.length} sur 30</span><div><i style="width:${Math.min(100, va.length / .3)}%"></i></div></div><div class="part"><span>Encaissé</span><span>${eur(enc)} sur 2 000 €</span><div><i style="width:${Math.min(100, enc / 20)}%"></i></div></div><p class="mou">Le compte se fait plateforme par plateforme. Ici, tout est additionné. Dépasser ne veut pas dire payer.</p></div></div>${rev >= 5 ? `<div class="verdict mal"><b>${rev} ventes d’objets achetés pour revendre.</b> Si ça continue, parle de la partita IVA à un commercialista.</div>` : ''}`;
  const l = S.tout ? v : v.slice(0, 40);
  $('lv').innerHTML = l.length ? l.map(x => `<div class="ligne"><span><b>${esc(x.nom)}</b><br><small>${esc(String(x.date).split('-').reverse().join('/'))}, ${esc(x.ou)}</small></span><span style="text-align:right"><b class="${benef(x) < 0 ? 'rouge' : ''}">${eur(benef(x))}</b><br><small>vendu ${eur(num(x.prix))}</small></span><div class="act"><button class="lien" data-a="modV" data-id="${esc(x.id)}">Modifier</button><button class="lien" data-a="supV" data-id="${esc(x.id)}">Supprimer</button></div></div>`).join('') + (v.length > l.length ? '<p><button data-a="tout">Voir toutes les ventes</button></p>' : '') : '<p>Aucune vente notée. La première sera sûrement un objet qui dort chez toi : <a href="#depart">commence par là</a>.</p>';
}
const score = n => Math.round(CRITERES.reduce((a, _, i) => a + (n?.[i] ?? 0), 0) / (CRITERES.length * 2) * 100);
const avis = s => s >= 80 ? 'À tester en petit' : s >= 70 ? 'Intéressant, à vérifier' : s >= 50 ? 'Moyen' : 'À laisser';
function pageIdees() {
  return tete('idees', 'Ton idée vaut le coup ?', 'Huit questions, un score sur 100. Garde les idées au-dessus de 70.')
  + `<section class="bande"><h2 id="it">Noter une idée</h2>${champ('iNom', 'Le produit', 'maxlength="80" autocomplete="off" placeholder="Organisateur de câbles"')}<div style="margin-top:14px">${CRITERES.map((c, i) => `<fieldset class="crit"><legend>${c[0]}</legend><div class="choix">${[0, 1, 2].map(v => `<button data-a="crit" data-i="${i}" data-v="${v}">${c[v + 1]}</button>`).join('')}</div></fieldset>`).join('')}</div><div id="sc" role="status"></div><p id="ierr" class="rouge" role="alert"></p><div class="pied" style="margin-top:0"><button class="plein" data-a="okI" id="iok">Enregistrer l’idée</button><button class="lien" data-a="annulI">Effacer</button></div></section>
<section class="bande zone"><h2>Mes idées</h2><div id="li"></div></section>
<section class="bande"><h2>Huit pistes pour démarrer</h2><p>C’est mon avis de départ, pas une promesse. J’ai mis 0 à la question sur les ventes déjà faites : c’est à toi de chercher la preuve.</p><div>${IDEES.map((x, i) => `<div class="ligne"><span><b>${x[0]}</b><br><small>${x[1]}</small></span><b>${score(x[2])}</b><div class="act"><button class="lien" data-a="piste" data-i="${i}">Reprendre et noter</button></div></div>`).join('')}</div></section>`;
}
function dessinerCrit() {
  vue.querySelectorAll('[data-a=crit]').forEach(b => b.setAttribute('aria-pressed', S.crit[b.dataset.i] === +b.dataset.v));
  const n = Object.keys(S.crit).length, s = score(S.crit);
  $('sc').innerHTML = n < 8 ? `<p class="mou">${n} réponse${n > 1 ? 's' : ''} sur 8</p>` : `<div class="verdict ${s < 50 ? 'mal' : ''}"><div class="gros">${s} / 100</div><p style="margin:0">${avis(s)}.${S.crit[5] === 0 ? ' Attention : produit risqué côté marque ou sécurité, évite-le pour débuter.' : ''}${S.crit[3] === 0 ? ' Trouve d’abord des preuves de vente.' : ''}</p></div>`;
  $('iok').textContent = S.editI ? 'Enregistrer les changements' : 'Enregistrer l’idée';
}
function peindreIdees() {
  const l = Object.entries(D('idees')).map(([id, v]) => ({ id, ...v })).sort((a, b) => score(b.n) - score(a.n));
  $('li').innerHTML = l.length ? l.map(x => `<div class="ligne"><span><b>${esc(x.nom)}</b><br><small>${avis(score(x.n))}</small></span><b>${score(x.n)}</b><div class="act"><button class="lien" data-a="modI" data-id="${esc(x.id)}">Modifier</button><button class="lien" data-a="supI" data-id="${esc(x.id)}">Supprimer</button></div></div>`).join('') : '<p>Pas encore d’idée enregistrée. Note la première au-dessus.</p>';
}
function pageLexique() {
  return tete('lexique', 'Les mots à connaître', 'Le mot français, le mot italien, et ce que ça veut dire.')
  + `<section class="bande">${champ('lCh', 'Chercher un mot', 'type="search" autocomplete="off"')}<div id="lx" style="margin-top:12px"></div></section><section class="bande zone"><h2>D’où viennent les infos</h2><p>Recherches faites le 27 décembre 2026. Les prix et les lois changent : vérifie avant une décision importante. Pour les impôts, c’est le commercialista qui décide, pas cette appli.</p><ul>${SOURCES.map(s => `<li><a href="${s[1]}">${s[0]}</a></li>`).join('')}</ul></section>`;
}
const plat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function dessinerLex() {
  const q = plat(S.f.lCh || ''), l = LEXIQUE.filter(x => plat(x.join(' ')).includes(q));
  $('lx').innerHTML = l.map(x => `<div class="ligne"><span><b>${x[0]}</b><br>${x[2]}</span><span class="mou" lang="it">${x[1]}</span></div>`).join('') || '<p>Aucun mot trouvé.</p>';
}

// ---------- Navigation ----------
let route = '';
const PAGES = {
  cours: ['cours', pageCours, peindreCours], depart: ['depart', pageDepart, peindreDepart], arnaques: ['arnaques', pageArnaques, null, dessinerTest],
  grossistes: ['grossistes', pageGrossistes, peindreGrossistes], outils: ['outils', pageCalcul, null, calculer], calcul: ['outils', pageCalcul, null, calculer],
  ventes: ['outils', pageVentes, peindreVentes, etatFormV], idees: ['outils', pageIdees, peindreIdees, dessinerCrit], lexique: ['outils', pageLexique, null, dessinerLex]
};
function etatFormV() { $('vann').hidden = !S.editV; $('vok').textContent = S.editV ? 'Enregistrer les changements' : 'Enregistrer'; $('vt').textContent = S.editV ? 'Modifier la vente' : 'Noter une vente'; }
function remplir() { vue.querySelectorAll('input,select').forEach(e => { const v = S.f[e.id] ?? CALC0[e.id]; if (v != null) e.value = v; }); }
function aller(haut = true) {
  route = location.hash.slice(1) || 'cours';
  const c = route.startsWith('l-') && COURS.find(x => 'l-' + x.id === route);
  if (!c && !PAGES[route]) route = 'cours';
  const p = c ? ['cours', () => pageLecon(c)] : PAGES[route];
  vue.innerHTML = p[1](); remplir(); p[3]?.(); peindre();
  document.querySelectorAll('nav a').forEach(a => a.dataset.m === p[0] ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (haut) scrollTo(0, 0);
}
function peindre(col) {
  if (!route) return;
  vue.querySelectorAll('[data-f]').forEach(e => { const f = fait(e.dataset.f); e.classList.toggle('fait', f); e.querySelector('[role=checkbox]')?.setAttribute('aria-checked', f); });
  const b = $('coche'); if (b) b.textContent = fait(b.dataset.id) ? 'Remettre à faire' : 'Marquer comme finie';
  if ((route === 'ventes' && col && col !== 'ventes') || (route === 'idees' && col && col !== 'idees')) return;
  PAGES[route]?.[2]?.();
}
let minuterie;
function dire(t, annuler) {
  const b = $('bulle'); b.textContent = ''; const s = document.createElement('span'); s.textContent = t; b.append(s);
  if (annuler) { const x = document.createElement('button'); x.textContent = 'Annuler'; x.onclick = () => { annuler(); b.hidden = true; }; b.append(x); }
  b.hidden = false; clearTimeout(minuterie); minuterie = setTimeout(() => { b.hidden = true; }, annuler ? 7000 : 3000);
}
const neuf = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const vider = ids => ids.forEach(i => { delete S.f[i]; if ($(i)) $(i).value = i === 'vOu' ? OU[0] : i === 'vPerso' ? 'p' : ''; });
const VCH = ['vNom', 'vPrix', 'vCout', 'vOu', 'vDate', 'vPerso'];

const ACT = {
  rep: d => montrerRep(COURS.find(c => c.id === d.c), +d.k, +d.o),
  fini: d => { if (!fait(d.id)) ecrire('fait', d.id, { le: Date.now() }); const i = COURS.findIndex(c => c.id === d.id), s = COURS[i + 1]; location.hash = s ? 'l-' + s.id : 'cours'; },
  cocher: d => ecrire('fait', d.id, fait(d.id) ? null : { le: Date.now() }),
  test: d => { S.test = d.t; dessinerTest(); },
  rt: (d, b) => { (S.rep[S.test] ??= {})[d.i] = +d.v; b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); verdict(); },
  raz: () => { S.rep[S.test] = {}; dessinerTest(); $('test').scrollIntoView({ block: 'center' }); },
  copier: async d => { try { await navigator.clipboard.writeText(MESSAGES[d.i][2]); dire('Message copié'); } catch { const r = document.createRange(); r.selectNodeContents($('msg' + d.i)); const s = getSelection(); s.removeAllRanges(); s.addRange(r); dire('Texte sélectionné : appuie sur Copier'); } },
  preset: d => { Object.assign(S.f, PRESETS[d.k][1]); remplir(); garderCalc(); calculer(); dire('Frais remplis : ' + PRESETS[d.k][0]); },
  crit: d => { S.crit[d.i] = +d.v; dessinerCrit(); },
  piste: d => { const x = IDEES[d.i]; S.editI = null; S.f.iNom = x[0]; S.crit = { ...x[2] }; remplir(); dessinerCrit(); $('it').scrollIntoView(); },
  okI: () => {
    const nom = (S.f.iNom || '').trim(), n = Object.keys(S.crit).length;
    $('ierr').textContent = !nom ? 'Écris le nom du produit.' : n < 8 ? 'Réponds aux huit questions.' : ''; if (!nom || n < 8) return;
    ecrire('idees', S.editI || neuf(), { nom, n: CRITERES.map((_, i) => S.crit[i]), le: Date.now() }); ACT.annulI(); dire('Idée enregistrée');
  },
  annulI: () => { S.editI = null; S.crit = {}; vider(['iNom']); $('ierr').textContent = ''; dessinerCrit(); },
  modI: d => { const x = D('idees')[d.id]; if (!x) return; S.editI = d.id; S.f.iNom = x.nom; S.crit = { ...x.n }; remplir(); dessinerCrit(); $('it').scrollIntoView(); },
  supI: d => { const x = D('idees')[d.id]; if (S.editI === d.id) ACT.annulI(); ecrire('idees', d.id, null); dire('Idée supprimée', () => ecrire('idees', d.id, { ...x })); },
  modV: d => { const x = D('ventes')[d.id]; if (!x) return; S.editV = d.id; Object.assign(S.f, { vNom: x.nom, vPrix: String(x.prix).replace('.', ','), vCout: String(x.cout).replace('.', ','), vOu: x.ou, vDate: x.date, vPerso: x.type }); remplir(); etatFormV(); $('vt').scrollIntoView(); },
  supV: d => { const x = D('ventes')[d.id]; if (S.editV === d.id) ACT.annulV(); ecrire('ventes', d.id, null); dire('Vente supprimée', () => ecrire('ventes', d.id, { ...x })); },
  annulV: () => { S.editV = null; vider(VCH); $('verr').textContent = ''; etatFormV(); },
  tout: () => { S.tout = true; peindreVentes(); }
};
const garderCalc = () => garder('ecom-calcul', Object.fromEntries(Object.keys(CALC0).filter(k => k in S.f).map(k => [k, S.f[k]])));

document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) ACT[b.dataset.a](b.dataset, b); });
vue.addEventListener('input', e => {
  const i = e.target.id; if (!i) return; S.f[i] = e.target.value;
  if (i in CALC0) { garderCalc(); calculer(); } else if (i === 'lCh') dessinerLex();
});
vue.addEventListener('submit', e => {
  e.preventDefault();
  const nom = (S.f.vNom || '').trim(), prix = num(S.f.vPrix);
  $('verr').textContent = !nom ? 'Écris le nom de l’objet.' : !prix ? 'Mets le montant encaissé.' : ''; if (!nom || !prix) return;
  const id = S.editV || neuf(), vieux = S.editV ? D('ventes')[id] : null;
  ecrire('ventes', id, { nom, prix, cout: num(S.f.vCout), ou: S.f.vOu || OU[0], date: S.f.vDate || jour(), type: S.f.vPerso || 'p', le: vieux?.le || Date.now() });
  ACT.annulV(); dire('Vente enregistrée');
});
addEventListener('hashchange', () => aller());

function demarrer(d) {
  Object.assign(S.f, lire('ecom-calcul', {}));
  if (d?.f) S = { ...S, ...d };
  aller(!d?.f); connecter();
}
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(demarrer) : demarrer(window.claude?.hot?.data ?? {});
}
