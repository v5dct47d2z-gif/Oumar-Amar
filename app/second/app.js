// Démarrage, navigation, clics, temps de travail. Les écrans sont dans schermi.js, pratica.js et corpo.js.
const RAPIDO = { modelTier: 'default', cache: false };
const TENUTI = ['f', 'lez', 'rif', 'sim', 'pr', 'sed', 'ses', 'cr', 'gr', 'per', 'fin', 'lg', 'mis', 'man', 'rifai'];
let S = { f: {}, ...lire('sl-schermo', {}), occ: {}, err: {}, vivo: '' }, rotta = '', prec = [], sporco = false, tb = 0;
const vue = $('vue'), foglio = $('foglio'), nav = $('nav');
const salvaS = () => garder('sl-schermo', Object.fromEntries(TENUTI.filter(k => S[k] != null).map(k => [k, S[k]])));
const dire = (t, ms = 3200) => { const b = $('bulle'); b.textContent = t; b.hidden = false; clearTimeout(tb); tb = setTimeout(() => { b.hidden = true; }, ms); };
const foglioA = (t, h) => { foglio.innerHTML = `<header><h2>${t}</h2><button class="tondo" data-a="chiudi" aria-label="Fermer">${ic('x')}</button></header>${h}`; tipo(foglio); if (!foglio.open) foglio.showModal(); };
const chiudi = () => { if (foglio.open) foglio.close(); };
const chiedi1 = (t, s, a, si, id) => foglioA(t, `<p>${s}</p>${btn(a, si, 'pieno largo', { 'data-id': id })}${btn('chiudi', 'Non, garder', 'nudo largo')}`);

const TAB = [['accueil', 'casa', 'Accueil'], ['apprendre', 'scuola', 'Apprendre'], ['plan', 'piano', 'Plan'], ['evolution', 'barre', 'Évolution'], ['profil', 'io', 'Profil']];
const VISTE = { accueil: vCasa, apprendre: vImpara, plan: vPiano, evolution: vEvoluzione, profil: vProfilo, arbre: vAlbero, missions: vMissioni, mentor: vMentore, futur: vFuturoS, sport: vSport, seance: vSeduta, revision: vRipasso, reflexe: vRiflesso, simulation: vSim, session: vSessione };
const CON = { d: vDominio, l: vLezione, m: vMissione, s: vScena, p: x => { const [, d, n] = x.match(/^(.+)-(\d)$/) || []; return DOMINI[d] ? vProva(d, +n) : vImpara(); } };
// Typographie française : apostrophes courbes, espaces insécables devant » ? ! : ; et après «. Jamais dans ce qu'il est en train d'écrire.
const tipo = r => { const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (n.parentNode.tagName === 'TEXTAREA') continue; const t = n.data.replace(/'/g, '’').replace(/ ([»?!:;%])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); if (t !== n.data) n.data = t; } };
const tabDi = r => ({ accueil: 'accueil', plan: 'plan', evolution: 'evolution', profil: 'profil', mentor: 'accueil', sport: 'accueil', seance: 'accueil', futur: 'plan', session: 'plan', missions: 'plan' }[r] || (r[0] === 'm' && r[1] === '-' ? 'plan' : 'apprendre'));
const leggiR = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; } };
const vai = r => { if (leggiR() === r) disegna(1); else location.hash = r; };
const PIENI = () => rotta === 'seance' && S.sed || rotta === 'simulation' && S.sim && !S.sim.bilan || rotta === 'reflexe' && S.rif && !S.rif.fine || (rotta === 'revision' || rotta.startsWith('l-')) && S.lez && !S.lez.fine;

function disegna(su) {
  sporco = false; if (!caricato && !profilo()) { vue.innerHTML = `<div class="avvio">${LOGO}</div>`; return; }
  const inizio = !profilo(), t = document.activeElement, k = t?.dataset?.f, a = k && [t.selectionStart, t.selectionEnd], fin = !inizio && PIENI();
  const [, c, x] = rotta.match(/^([dlmsp])-(.+)$/) || []; vue.innerHTML = inizio ? vInizio() : c ? CON[c](x) : (VISTE[rotta] || vCasa)();
  tipo(vue); nav.hidden = inizio || !!fin; document.body.className = fin ? 'pieno' : inizio ? 'nuovo' : '';
  if (!nav.hidden) nav.innerHTML = TAB.map(([r, i, n]) => `<a href="#${r}"${tabDi(rotta || 'accueil') === r ? ' aria-current="page"' : ''}>${ic(i)}<span>${n}</span></a>`).join('');
  if (k) { const n = vue.querySelector(`[data-f="${CSS.escape(k)}"]`); if (n && !n.disabled) { n.focus({ preventScroll: true }); try { n.setSelectionRange(...a); } catch {} } }
  vue.querySelectorAll('textarea').forEach(cresci); if (su) scrollTo(0, 0); salvaS(); orologi(); if (!inizio && !fin && (!rotta || rotta === 'accueil')) salitaLiv();
}
function salitaLiv() { const e = evoluzione(), v = profilo().livVu || 1; if (e.n > v && !foglio.open) { scrivi('moi', 'profil', { livVu: e.n }); foglioA(`Niveau ${e.n}`, `<div class="centro-s"><span class="sigillo si grande">${e.n}</span><p>${e.prove} preuves. Aucune n’est venue toute seule.</p></div>${btn('chiudi', 'Continuer', 'pieno largo')}`); } }
const cresci = t => { t.style.height = 'auto'; t.style.height = Math.min(320, t.scrollHeight + 2) + 'px'; };
alCambio = () => { if (document.activeElement?.closest?.('#vue') && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) { sporco = true; return; } disegna(); };

// Un appel à Claude : occupé, erreur dite clairement, et la réponse vérifiée avant d'être montrée
async function chiama(k, fa, controlla, poi) {
  if (S.occ[k]) return; delete S.err[k]; if (!sample) { S.err[k] = claudeOk === false ? 'Claude ne répond pas ici. Ouvre l’appli depuis claude.ai, connecté à ton compte.' : 'Claude se connecte encore. Réessaie dans un instant.'; return disegna(); }
  S.occ[k] = 1; disegna(); try { const r = controlla(await fa()); if (!r) throw {}; delete S.occ[k]; poi(r); } catch (e) { delete S.occ[k]; S.err[k] = errore(e); } disegna(); if (k === 'sim') giu();
}

// ---------- Temps ----------
// Temps actif : compté seulement si l'écran est ouvert et touché depuis moins d'une minute, et rangé dans le bon domaine.
let tocco = Date.now(), conto = {}, ultimo = Date.now();
const aggSec = (d, s) => { if (s < 1) return; const g = oggi(), x = giorno(g).sec || {}; scrivi('jours', g, { sec: { ...x, [d]: Math.round((x[d] || 0) + s) } }); };
const domOra = () => rotta.startsWith('d-') || rotta.startsWith('l-') ? domDi2(rotta.slice(2)) : rotta.startsWith('p-') ? rotta.slice(2).replace(/-\d$/, '') : rotta === 'reflexe' ? 'repartie' : rotta === 'simulation' && S.sim ? ({ it: 'italien', en: 'anglais' }[S.sim.lg] || 'communication') : rotta === 'revision' && S.lez?.coda?.[S.lez.n] ? domDi(S.lez.coda[S.lez.n].l) : null;
const domDi2 = x => DOMINI[x] ? x : domDi(x);
const scarica = () => { Object.entries(conto).forEach(([d, s]) => { if (s >= 5) { aggSec(d, s); conto[d] = 0; } }); };
setInterval(() => { const o = Date.now(), dt = (o - ultimo) / 1000; ultimo = o; const d = profilo() && !S.cr && domOra(); if (d && DOMINI[d] && document.visibilityState === 'visible' && dt < 5 && o - tocco < 60000) { conto[d] = (conto[d] || 0) + dt; if (conto[d] >= 60) scarica(); } orologi(); }, 1000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { scarica(); salvaS(); } });
['pointerdown', 'keydown', 'scroll'].forEach(e => addEventListener(e, () => { tocco = Date.now(); }, { passive: true }));
function orologi() {
  document.querySelectorAll('[data-da]').forEach(e => { e.textContent = cifre(Math.max(0, (Date.now() - e.dataset.da) / 1000)); });
  document.querySelectorAll('[data-fino]').forEach(e => { const r = (e.dataset.fino - Date.now()) / 1000; if (r <= 0) { if (S.sed) S.sed.rip = 0; dire('Repos fini. Série suivante.'); disegna(); } else e.textContent = cifre(r); });
  const t = document.querySelector('.timer'); if (t) { const p = (Date.now() - t.dataset.t0) / 1000; t.querySelector('b').textContent = Math.max(0, Math.ceil(TEMPO_R - p)); t.querySelector('.su').style.strokeDashoffset = Math.min(100, p / TEMPO_R * 100); if (p >= TEMPO_R) { if (document.activeElement?.dataset?.f === 'rif' && (S.f.rif || '') && p < TEMPO_R + 10) return; scaduto(); } }
}
const foglioCrono = () => S.cr ? foglioA(`${DOM_T(S.cr.d)}`, `<div class="centro-s"><p class="crono" data-da="${S.cr.t0}">${cifre((Date.now() - S.cr.t0) / 1000)}</p></div>${nota('Il continue même si tu fermes l’appli.')}${btn('stopC', 'Arrêter et enregistrer', 'pieno largo')}${btn('buttaC', 'Ne pas compter', 'nudo largo')}`) : foglioA('Chronométrer', `<p>Pour ce que tu fais hors de l’appli : lire, travailler, t’entraîner.</p><div class="lista">${[...Object.keys(DOMINI), 'sport', 'altro'].map(d => `<button class="riga" data-a="iniC" data-d="${d}"><span class="ico">${ic(DOMINI[d]?.ic || (d === 'sport' ? 'haltere' : 'etoile'))}</span><span class="tt"><b>${DOM_T(d)}</b></span>${ic('play')}</button>`).join('')}</div>`);

// ---------- Actions ----------
const cambiaP = f => { f(S.p); if (rotta === 'profil') S.camb = 1; disegna(); };
const leggiProfilo = () => { const p = S.p, a = kgDi(S.f.peso0 ?? p.peso0), b = kgDi(S.f.peso1 ?? p.peso1), m = p.ob.some(o => o.dom === 'peso'); if (!p.ob.length) return dire('Garde au moins un objectif.'), null; if (m && (!a || !b || a === b)) return dire('Vérifie les deux poids, entre 30 et 250 kg.'), null; if (m && b < a * .8) return dire('Ce poids visé est trop bas. Parle d’abord avec un médecin.'), null; return { ob: p.ob, min: p.min, sed: p.sed, luogo: p.luogo, peso0: m ? a : null, peso1: m ? b : null }; };
const A = {
  ...A_CORPO, ...A_LEZ, ...A_RIF, ...A_SIM, ...A_PROVA, chiudi, dire: d => dire(d.t),
  indietro: d => { if (rotta === 'reflexe' && S.rif) S.rif = null; if (rotta === 'simulation' && S.sim) S.sim = null; if (S.lez?.fine) S.lez = null; if (leggiR() === d.r) disegna(1); else if (prec.length > 1) { prec.pop(); history.back(); } else vai(d.r); },
  campana: () => { const a = avvisi(); foglioA('Rappels', a.length ? `<div class="lista">${a.map(([r, i, t, s]) => riga(r, i, t, s)).join('')}</div>` : '<p>Rien à te rappeler. Les révisions, les missions en cours et la pesée arrivent ici.</p>'); },
  ob: d => cambiaP(p => { const i = p.ob.findIndex(o => o.dom === d.k); if (i >= 0) p.ob.splice(i, 1); else { p.ob.push({ dom: d.k, t: d.k === 'peso' ? 1 : 2 }); if (d.k === 'peso') { p.peso0 ||= 55; p.peso1 ||= 65; } } }), obT: d => cambiaP(p => { p.ob.find(o => o.dom === d.k).t = +d.n; }),
  min: d => cambiaP(p => { p.min = +d.k; }), sed: d => cambiaP(p => { p.sed = +d.k; }), luogo: d => cambiaP(p => { p.luogo = d.k; }),
  inizia: () => { const p = leggiProfilo(); if (!p) return; scrivi('moi', 'profil', { ...p, inizio: oggi(), livVu: 1 }); delete S.f.peso0; delete S.f.peso1; S.p = null; vai('accueil'); disegna(1); },
  salvaP: () => { const p = leggiProfilo(); if (!p) return; scrivi('moi', 'profil', p); delete S.f.peso0; delete S.f.peso1; S.p = null; S.camb = 0; dire('Enregistré.'); disegna(); },
  azzera: () => chiedi1('Tout effacer ?', 'Leçons, missions, séances, poids, plan et discussions seront supprimés pour toujours.', 'azzera2', 'Oui, tout effacer'),
  azzera2: () => { COLS.forEach(c => Object.keys(D(c)).forEach(id => cancella(c, id))); garder('sl-schermo', null); conto = {}; S = { f: {}, occ: {}, err: {}, vivo: '' }; chiudi(); prec = []; vai('accueil'); disegna(1); },
  gruppo: d => { S.gr = d.k; disegna(); }, periodo: d => { S.per = d.k; disegna(); }, finestra: d => { S.fin = d.k; disegna(); }, lingua: d => { S.lg = d.k; disegna(); }, diff: d => { S.df = +d.k; disegna(); }, mesi: d => { S.f.mesi = d.k; disegna(); },
  spunta: d => { const m = D('taches')[d.id], g = oggi(), z = giorno(g).az || {}; if (m && !m.rip) scrivi('taches', d.id, { fatto: m.fatto ? '' : g }); else scrivi('jours', g, { az: { ...z, [d.id]: z[d.id] ? 0 : 1 } }); disegna(); },
  nuovaT: () => { const t = (S.f.tarea || '').trim(); if (!t) return dire('Écris la tâche.'); scrivi('taches', 't' + Date.now(), { t: t.slice(0, 90), rip: !!S.f.rip }); delete S.f.tarea; delete S.f.rip; document.activeElement?.blur?.(); disegna(); }, viaT: d => { cancella('taches', d.id); disegna(); },
  sessione: () => { S.ses = { t0: Date.now(), gia: compiti().filter(t => t.ok).map(t => t.id), salta: [] }; vai('session'); }, salta: d => { S.ses.salta.push(d.id); disegna(1); }, fineS: () => { const m = Math.round((Date.now() - S.ses.t0) / 6e4); S.ses = null; dire(`Session de ${Math.max(1, m)} min.`); vai('plan'); },
  crono: foglioCrono, iniC: d => { scarica(); S.cr = { d: d.d, t0: Date.now() }; salvaS(); foglioCrono(); disegna(); }, buttaC: () => { S.cr = null; chiudi(); disegna(); },
  stopC: () => { const s = (Date.now() - S.cr.t0) / 1000; if (s > 10800 && S.f.vero == null) { S.f.vero = ''; return foglioA('Tout ce temps ?', `<p>Le chrono a tourné ${durata(s)}. Combien de minutes as-tu vraiment travaillé ?</p>${campo('vero', 'Minutes', { inputmode: 'numeric', 'aria-label': 'Minutes' })}${btn('stopC', 'Enregistrer', 'pieno largo')}`); } let v = s; if (S.f.vero != null) { const m = parseInt(S.f.vero, 10); if (!(m > 0 && m * 60 <= s)) return dire('Écris un nombre de minutes possible.'); v = m * 60; } if (v < 60) dire('Moins d’une minute, je ne compte pas.'); else { aggSec(S.cr.d, v); dire(`${durata(v)} ajoutées à ${DOM_T(S.cr.d)}.`); } delete S.f.vero; S.cr = null; chiudi(); disegna(); },
  iniM: d => { const m = D('missions')[d.id]; scrivi('missions', d.id, { dom: missione(d.id).dom, st: 'corso', d0: oggi(), ...(m?.sfida ? { sfida: m.sfida } : {}) }); dire('C’est noté. Reviens ici quand c’est fait.'); disegna(1); }, viaM: d => { cancella('missions', d.id); vai('missions'); },
  crit: (d, b) => { const c = S.mis[d.id].si, i = +d.i; b.checked ? c.push(i) : c.splice(c.indexOf(i), 1); salvaS(); },
  finM: d => { const m = missione(d.id), c = S.mis[d.id].si, t = (S.f['mis-' + d.id] || '').trim(); if (c.length < m.k.length) return dire('Une mission est réussie quand tout est coché. Sinon, garde-la en cours.'); if (t.length < 30) return dire('Raconte un peu plus : c’est ta preuve.'); scrivi('missions', d.id, { st: 'fatta', d1: oggi(), testo: t }); delete S.f['mis-' + d.id]; delete S.mis[d.id]; prova('mis', 3); dire('Mission réussie. Trois preuves de plus.'); disegna(1); },
  avisM: d => { const m = missione(d.id); chiama('avisM', () => sample.json(chiediAvis('une mission dans la vraie vie', m.c, m.k, D('missions')[d.id].testo), RAPIDO), vAvis, r => scrivi('missions', d.id, { avis: r.avis + (r.mieux ? ' ' + r.mieux : '') })); },
  misura: d => { const t = (S.f['tema-' + d.d] || '').trim(); if (t.length < 3) return dire('Dis-moi ce que tu veux apprendre.'); chiama('misura', () => sample.json(chiediLezione(d.d, t, livello(d.d)), RAPIDO), vLezione_, l => { const id = 'x' + Date.now(); scrivi('perso', id, { ...l, dom: d.d }); delete S.f['tema-' + d.d]; vai('l-' + id); }); },
  mentore: () => chiama('mentore', () => sample.json(chiediMentore(perMentore(), D('moi').mentore?.sfida?.t), RAPIDO), vMentore_, m => scrivi('moi', 'mentore', { ...m, d: oggi(), mid: '' })),
  sfida: () => { const m = D('moi').mentore, id = 'sf-' + Date.now(); scrivi('missions', id, { dom: m.dom === 'sport' ? 'mental' : m.dom, st: 'corso', d0: oggi(), sfida: { ...m.sfida, k: m.sfida.k.length ? m.sfida.k : ['C’est fait'] } }); scrivi('moi', 'mentore', { mid: id }); vai('m-' + id); },
  chiedi: async d => { const t = (d.t || S.f.chat || '').trim(); if (!t || S.occ.chat) return; const l = [...(D('moi').chat?.l || []), { io: 1, t }].slice(-30); if (sample) { scrivi('moi', 'chat', { l }); delete S.f.chat; } S.vivo = ''; await chiama('chat', async () => (await sample(messaggiMentore(perMentore(), l), { ...RAPIDO, onText: ({ text }) => { S.vivo = text; const c = vue.querySelector('.chat .attesa, .chat .vivo'); if (c) { c.className = 'vivo'; c.textContent = text; } } })).text, x => x?.trim() || null, x => scrivi('moi', 'chat', { l: [...l, { t: x.slice(0, 1600) }] })); S.vivo = ''; },
  viaChat: () => { scrivi('moi', 'chat', { l: [] }); disegna(); },
  futuro: () => { const t = (S.f.visione ?? D('moi').futuro?.testo ?? '').trim(), mesi = +(S.f.mesi || 6), ore = Math.max(1, Math.min(60, parseInt(S.f.ore, 10) || Math.round(profilo().min * 7 / 60 + profilo().sed))); if (t.length < 40) return dire('Décris un peu plus : deux ou trois phrases suffisent.'); chiama('futuro', () => sample.json(chiediFuturo({ testo: t, mesi, ore }, perMentore()), RAPIDO), x => vFuturo(x, Math.round(mesi * 4.3)), r => salvaF({ ...r, testo: t, mesi })); },
  futuroM: () => { const t = (S.f.visione ?? D('moi').futuro?.testo ?? '').trim(), mesi = +(S.f.mesi || 6), r = k => (S.f[k] || '').split('\n').map(x => x.trim()).filter(Boolean).slice(0, 6), e = r('tappeM'), a = r('azioniM'), sett = Math.round(mesi * 4.3); if (!e.length) return dire('Écris au moins une étape.'); salvaF({ testo: t, mesi, riassunto: '', verita: '', tappe: e.map((x, i) => ({ t: x.slice(0, 80), s: Math.max(1, Math.round(sett * (i + 1) / e.length)), m: '', ok: 0 })), azioni: a.map((x, i) => { const m = x.match(/^(\d)\s*(?:x|fois)?\s+(.+)/i); return { id: 'z' + Date.now().toString(36) + i, t: (m ? m[2] : x).slice(0, 90), n: m ? entro(+m[1], 1, 7) : 1, dom: 'altro' }; }) }); disegna(1); },
  manuale: () => { S.man = 1; disegna(); }, rifaiF: () => { S.rifai = 1; disegna(1); }, annullaF: () => { S.rifai = 0; S.man = 0; disegna(1); },
  tappa: d => { const t = D('moi').futuro.tappe.map((x, i) => i === +d.i ? { ...x, ok: x.ok ? 0 : oggi() } : x); scrivi('moi', 'futuro', { tappe: t }); disegna(); },
};
const salvaF = f => { scrivi('moi', 'futuro', { ...f, d: oggi() }); S.rifai = S.man = 0; ['visione', 'mesi', 'ore', 'tappeM', 'azioniM'].forEach(k => delete S.f[k]); scrollTo(0, 0); };

addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a]?.(b.dataset, b); else if (e.target === foglio) chiudi(); else if (e.target.closest('dialog a')) chiudi(); });
addEventListener('input', e => { const t = e.target, k = t.dataset.f; if (k) { S.f[k] = t.value; if (t.tagName === 'TEXTAREA') cresci(t); if (k === 'sim' && S.sim && !S.sim.primo) S.sim.primo = Date.now(); if (rotta === 'profil' && /^peso[01]$/.test(k) && !S.camb) { S.camb = 1; disegna(); } salvaS(); } });
addEventListener('change', e => { const t = e.target; if (t.dataset.c) { S.f[t.dataset.c] = t.checked; salvaS(); } if (t.dataset.a2) { A[t.dataset.a2](t.dataset, t); salvaS(); } });
addEventListener('keydown', e => { if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return; const t = e.target, k = t.dataset?.f, a = t.dataset?.invio || { sim: 'diSim', chat: 'chiedi', tarea: 'nuovaT', peso: 'peso' }[k] || (k?.startsWith('tema-') ? 'misura' : ''); if (!a) return; e.preventDefault(); (vue.querySelector(`[data-a="${a}"]`) || t).click(); });
addEventListener('focusout', () => setTimeout(() => { if (sporco) alCambio(); }, 150));
addEventListener('hashchange', () => { scarica(); rotta = leggiR(); if (prec.at(-1) !== rotta) prec.push(rotta); if (S.lez?.fine) S.lez = null; if (S.rif?.fine) S.rif = null; if (rotta !== 'reflexe' && S.rif) S.rif = null; if (rotta !== 'profil') { S.camb = 0; S.p = profilo() ? null : S.p; } S.err = {}; chiudi(); disegna(1); });
// Courbes : toucher ou glisser pour lire une valeur
const leggiG = e => { const g = e.target.closest?.('.grafico'); if (!g) return; const p = JSON.parse(g.dataset.p), b = g.getBoundingClientRect(), i = Math.round(entro((e.clientX - b.left) / b.width) * (p.length - 1)), [d, v, y] = p[i], x = i / (p.length - 1) * 100, o = g.querySelector('output'), t = g.querySelector('.testimone'); o.hidden = false; o.textContent = `${d} : ${v}`; o.style.left = entro(x, 18, 82) + '%'; t.style.left = x + '%'; t.style.top = y * 100 + '%'; };
addEventListener('pointerdown', leggiG); addEventListener('pointermove', leggiG);

rotta = leggiR(); prec = [rotta]; if (S.rif && (S.rif.fine || Date.now() - S.rif.t0 > 60000)) S.rif = null; if (S.lez?.id && !lezione(S.lez.id)) S.lez = null;
disegna(); collega();
