// Sauvegarde : sur le téléphone tout de suite, en ligne dès que possible. Collections : vita (stato, io), persone, conv, parole, giorni, frasi.
const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const garder = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const COLS = ['vita', 'persone', 'conv', 'parole', 'giorni', 'frasi'];
const online = Object.fromEntries(COLS.map(c => [c, {}])), code = {}, pronto = {};
let attesa = lire('lv-attesa', {}), modifiche = lire('lv-modifiche', {}), db = null, sample = null, tts = null, claudeOk = null, caricato = false, statoRete = '', alCambio = () => {};
const D = c => { const o = { ...online[c] }; for (const k in attesa) { const [a, id] = k.split('/'); if (a === c) { if (attesa[k]) o[id] = attesa[k]; else delete o[id]; } } return o; };
const rete = t => { statoRete = t; if ($('rete')) $('rete').textContent = t; };
const libera = k => { delete modifiche[k]; delete attesa[k]; garder('lv-attesa', attesa); garder('lv-modifiche', modifiche); };
function scrivi(col, id, ch) { const k = col + '/' + id; attesa[k] = { ...D(col)[id], ...ch }; modifiche[k] = { ...modifiche[k], ...ch }; garder('lv-attesa', attesa); garder('lv-modifiche', modifiche); return invia(k); }
function cancella(col, id) { const k = col + '/' + id; attesa[k] = null; modifiche[k] = null; garder('lv-attesa', attesa); garder('lv-modifiche', modifiche); return invia(k); }
function invia(k) {
  const [col, id] = k.split('/'); if (!db || !pronto[col]) return;
  return code[k] = (code[k] || Promise.resolve()).then(async () => {
    if (!(k in modifiche)) return; const m = modifiche[k];
    try {
      if (m === null) { await db.doc(k).delete(); delete online[col][id]; } else { const v = { ...online[col][id], ...m }; await db.doc(k).set(v); online[col][id] = v; }
      if (modifiche[k] === m) libera(k); rete('Enregistré en ligne');
    } catch { rete('Gardé sur ce téléphone, pas encore en ligne'); }
  });
}
async function collega() {
  const fine = () => { caricato = true; alCambio(); }, allarme = setTimeout(() => { rete('Pas de connexion : gardé sur ce téléphone'); fine(); }, 10000);
  const usa = async n => { try { return window.claude?.use ? await window.claude.use(n) : null; } catch { return null; } };
  usa('sample').then(x => { sample = x; claudeOk = !!x; alCambio(); }); usa('tts').then(x => { tts = x; alCambio(); });
  db = await usa('db');
  if (!db) { clearTimeout(allarme); rete('Gardé sur ce téléphone seulement'); return fine(); }
  for (const c of COLS) db.collection(c).onSnapshot(s => {
    const o = {}; s.docs.forEach(d => { o[d.id] = d.data(); }); online[c] = o;
    if (!s.metadata.fromCache && !pronto[c]) {
      pronto[c] = true; Object.keys(modifiche).filter(k => k.startsWith(c + '/')).forEach(k => { if (modifiche[k]) attesa[k] = { ...o[k.split('/')[1]], ...modifiche[k] }; invia(k); });
      if (COLS.every(x => pronto[x])) { clearTimeout(allarme); rete('Enregistré en ligne'); caricato = true; }
    }
    alCambio();
  }, () => { clearTimeout(allarme); pronto[c] = false; rete('Hors ligne : gardé sur ce téléphone'); fine(); });
}
