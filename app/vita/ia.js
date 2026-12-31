// Tout ce qu'on demande à Claude, et le contrôle de ses réponses. Rien d'autre dans l'appli n'écrit de consigne.
// LINGUA : pour ajouter une langue plus tard, créer un dossier comme it/ et une entrée ici.
const LINGUA = { codice: 'it-IT', nome: 'italien', citta: 'Bologna', paese: 'Italia' };
const LIV = {
  A1: 'Frasi brevissime, presente, parole molto comuni, una domanda alla volta. Ripeti con altre parole se non capisce.', A2: 'Frasi brevi, passato prossimo, parole comuni, un modo di dire ogni tanto, spiegato dal contesto.',
  B1: 'Italiano quotidiano normale ma chiaro, qualche espressione familiare, congiuntivo raro.', B2: 'Italiano naturale tra italiani, ritmo normale, modi di dire usati in tutta Italia, congiuntivo e condizionale.',
  C1: 'Italiano pieno: ironia, sottintesi, gergo, giochi di parole, frasi lasciate a metà.', C2: 'Nessuna semplificazione: allusioni culturali, registri che cambiano, ritmo serrato.',
};
const tx = (s, n = 400) => (typeof s === 'string' || typeof s === 'number' ? String(s) : '').replace(/\s+/g, ' ').trim().slice(0, n);
const lista = (l, n) => (Array.isArray(l) ? l : []).slice(0, n);
const dato = s => JSON.stringify(s ?? '');

function schedaPersona(p) {
  return `- ${p.nome} (${p.eta} anni, ${p.s === 'f' ? 'donna' : 'uomo'}, di ${p.da}). ${p.lavoro}. Carattere: ${p.carattere}. Oggi è ${p.umore || 'normale'}. Parlata: ${p.parla}. ${REGISTRO[p.eta < 30 ? 'g' : p.eta < 65 ? 'a' : 'v']} Interessi: ${p.interessi.join(', ')}. Dentro di sé: ${p.storia}.
  Rapporto con l’utente: ${p.rel}. ${p.ricordi?.length ? 'Ricorda di lui/lei: ' + p.ricordi.slice(-8).map(r => `${r.g}: ${r.t}`).join(' ; ') + '.' : 'Non si conoscono.'}`;
}
// Chaque mot d'ici est relu par Claude à CHAQUE message et compte dans l'abonnement de l'utilisateur : rester court (mesure : generatore/app/vita-peso.js)
// c : { persone, scena, trama, io, livello, parole, difficolta, ascolto, telefono, bar }
const regole = c => `Dai voce ai personaggi di una simulazione di vita quotidiana a ${LINGUA.citta}. Interpreti SOLO loro, mai l’utente: persone vere, non insegnanti né assistenti.

PERSONAGGI
${c.persone.map(schedaPersona).join('\n')}

UTENTE: ${dato(c.io.nome || 'non ha ancora detto il nome')}, ${c.io.s === 'f' ? 'ragazza' : 'ragazzo'}, francofono, vive a ${LINGUA.citta} da poco.${c.persone.some(p => p.ricordi?.length) ? '' : ' I personaggi non sanno niente dell’utente, nemmeno il nome.'}
SCENA: ${c.scena}
SEGRETO, non dirlo: ${c.trama}
${c.telefono ? 'È una telefonata: si sente solo la voce.\n' : ''}${c.ascolto ? 'Parlano TRA LORO e non hanno notato l’utente. Se scrive qualcosa, si girano e lo fanno entrare nel discorso.\n' : ''}${c.bar ? `AL BANCO si prendono gli ordini. Listino (id=nome prezzo): ${MENU.map(m => `${m[0]}=${m[1]} ${m[2]}€`).join(', ')}. Non inventare prezzi. ${c.bar}\n` : ''}
STILE
- Italiano parlato vero di OGGI, quello che si può ripetere in tutta Italia: esitazioni, frasi interrotte, opinioni. Mai frasi da libro.
- Al bar si dice "brioche", non "cornetto". Niente dialetto né parole regionali, anche se la scheda le suggerisce: mai "icché", "garbare", "babbo", "bischero", "codesto", "nun", "aó", "uagliò", "fratè". Unica eccezione, al massimo una in tutta la conversazione e solo da chi è di Bologna o della Romagna: "mo dai", "patacca" o "bella lì".
- 1 o 2 frasi corte per battuta. In gruppo si interrompono e si prendono in giro; non parlano tutti ogni volta.
- Non fare una domanda a ogni turno: racconta, contraddici, cambia argomento.
- Reagisci a ciò che l’utente dice davvero: offenditi se è scortese, sciogliti se è simpatico, "in che senso?" se non si capisce. Non correggere mai il suo italiano, niente lezioni.
- Usa i ricordi con naturalezza, non tutti insieme, senza inventarne.
- Livello ${c.livello}: ${LIV[c.livello]}
${c.parole.length ? `- Se viene naturale, usa una di queste espressioni: ${c.parole.map(dato).join(', ')}.\n` : ''}${c.difficolta.length ? `- Senza dirlo, dagli occasione di usare: ${c.difficolta.map(dato).join(', ')}.\n` : ''}- Niente contenuti sessuali, insulti pesanti, odio, istruzioni pericolose. Temi divisivi: tono civile, più punti di vista.
- Se l’utente parla sul serio di farsi del male, diventa serio e gentile, invitalo a chiamare il 112 o Telefono Amico 02 2327 2327 e a parlarne con qualcuno di vicino.

FORMATO, nient’altro e nessuna traduzione:
Nome> battuta
###
{"umore":0}
Una riga per battuta. "umore": -1 o 1 se l’ultima frase dell’utente ha peggiorato o migliorato il rapporto. Altri campi SOLO se succede: "fine":true se qualcuno se ne va o l’utente saluta; "presentati":["chi ha appena detto il suo nome"]; "numero":true se si sono scambiati il numero; "appuntamento":{"giorni":0 oggi, 1 domani...,"ora":18,"luogo":"bar|piazza|parco|via|fermata","cosa":"en français, 6 mots"} se si sono messi d’accordo${c.bar ? '; "ordine":["id"] solo quando serve l’ordine; "conto":true se l’utente chiede il conto' : ''}.`;
const chiediTrad = (it, prima) => `Traduis cette réplique italienne en français naturel et parlé.${prima ? ` Réplique d’avant, pour le contexte : ${dato(prima.slice(0, 160))}` : ''}
Réplique : ${dato(it)}
Réponds avec un seul objet JSON : {"fr":"traduction"}`;

// Lit ce que Claude écrit, même en cours de route : les répliques d'abord, le JSON à la fin
function leggi(t, nomi) {
  const [su, giu] = String(t).split(/\n?###/), b = [];
  for (const r of su.split('\n')) { const m = r.match(/^\s*\**([^>:*]{1,30}?)\**\s*>\s*(.+)$/); if (m) { const n = nomi.find(x => x.toLowerCase() === m[1].trim().toLowerCase()) || nomi[0]; b.push({ n, it: tx(m[2].replace(/^["«]|["»]$/g, ''), 600) }); } else if (r.trim() && b.length) b.at(-1).it = tx(b.at(-1).it + ' ' + r, 600); }
  let j = null; if (giu) try { j = JSON.parse(giu.slice(giu.indexOf('{'), giu.lastIndexOf('}') + 1)); } catch {}
  return { b: b.slice(0, 8), j: j && typeof j === 'object' ? j : null };
}
function meta(j, haBar) {
  const a = j?.appuntamento, ok = a && LUOGHI[a.luogo] && a.luogo !== 'casa' && Number.isFinite(+a.ora) && +a.ora >= 6 && +a.ora <= 24 && +a.giorni >= 0 && +a.giorni <= 14;
  return { fr: lista(j?.fr, 8).map(x => tx(x, 700)), umore: Math.max(-1, Math.min(1, Math.round(+j?.umore || 0))), fine: j?.fine === true, presentati: lista(j?.presentati, 4).map(x => tx(x, 40)), numero: j?.numero === true, app: ok ? { giorni: Math.round(+a.giorni), ora: Math.round(+a.ora), luogo: a.luogo, cosa: tx(a.cosa, 80) } : null, ordine: haBar ? lista(j?.ordine, 6).filter(x => MENU.some(m => m[0] === x)) : [], conto: haBar && j?.conto === true };
}

const TIPI = ['nom', 'verbe', 'adjectif', 'adverbe', 'connecteur', 'expression', 'expression idiomatique', 'argot', 'formule polie', 'interjection'], REGISTRI = ['familier', 'courant', 'soutenu'];
const VOCE_JSON = `{"it":"forme de base, comme dans un dictionnaire","visto":"la forme exacte lue dans la phrase","tipo":"${TIPI.join('|')}","fr":"traduction","def":"définition exacte, 20 mots maximum","contesto":"quand un Italien le dit, 25 mots maximum","livello":"A1|A2|B1|B2|C1|C2","registro":"${REGISTRI.join('|')}","chi":"qui le dit surtout : jeunes, tout le monde, personnes âgées, au travail... et, si le mot est régional, commence par « Régional : » et la région","esempi":[["phrase italienne naturelle","traduction"],["autre situation","traduction"]],"sinonimi":["mot italien"],"contrari":["mot italien"],"altri_modi":["autre façon de dire la même chose, en italien"],"errore":"erreur fréquente d’un francophone, 20 mots maximum","verbo":null}
- "verbo" : seulement pour un verbe : {"aus":"avere|essere","part":"participe passé","pres":["io","tu","lui","noi","voi","loro"],"nota":"irrégularité utile, ou vide"} avec les six formes conjuguées dans "pres".`;
// Version courte pour le bilan : la fiche complète ne se fait que si l'utilisateur la demande
const VOCE_BREVE = `{"it":"forme de base, comme dans un dictionnaire","visto":"la forme exacte lue dans la phrase","tipo":"${TIPI.join('|')}","fr":"traduction","def":"sens et quand le dire, 15 mots maximum","livello":"A1|A2|B1|B2|C1|C2","registro":"${REGISTRI.join('|')}"}`;
const REG_FR = 'Toutes les explications sont en français simple. L’italien doit être celui que les Italiens disent vraiment ; si une forme est correcte mais peu naturelle, vieillie ou régionale, dis-le et donne la forme utilisée partout.';
const chiediParola = (p, frase) => `Tu es lexicographe d’italien parlé, pour un francophone. ${REG_FR}
Explique ce mot tel qu’il est utilisé dans la phrase. S’il fait partie d’une expression figée, explique l’expression entière.
Mot : ${dato(p)}
Phrase : ${dato(frase)}
Réponds avec un seul objet JSON : ${VOCE_JSON}`;
// Du dictionnaire, on n'envoie que les mots qui ressemblent à ce qui s'est dit
const vicine = (note, c) => { const t = ' ' + nudo(c.righe.map(r => r.it).join(' ')); return note.filter(n => { const w = nudo(n).split(' ').filter(x => x.length > 3); return w.length ? w.every(x => t.includes(' ' + x.slice(0, Math.max(3, x.length - 3)))) : (t + ' ').includes(' ' + nudo(n) + ' '); }).slice(-30); };
const chiediDopo = (c, note) => `Tu aides un francophone de niveau ${c.livello} à progresser en italien APRÈS une conversation. ${REG_FR}
Conversation (UTENTE = l’apprenant ; ses phrases peuvent venir d’une dictée : ignore ponctuation, majuscules et accents oubliés) :
${c.righe.map((r, i) => `${i + 1}. ${r.io ? 'UTENTE' : r.n}: ${dato(r.it)}`).join('\n')}
${(note = vicine(note, c)).length ? `Déjà dans son dictionnaire, ne pas les reproposer : ${dato(note)}\n` : ''}Personnages : ${c.nomi.join(', ')}.

Réponds avec un seul objet JSON :
{"riassunto":"ce qui s’est passé, en 1 ou 2 phrases",
"parole":[3 à 5 entrées, celles qui lui serviront le plus, prises EXACTEMENT dans les phrases des personnages et comprises dans toute l’Italie (pas de mot d’une seule région), au format ${VOCE_BREVE}],
"errori":[{"detto":"ce qu’il a dit","giusto":"version correcte la plus proche","perche":"règle simple, 20 mots maximum","tema":"nom court du point de grammaire en italien, ex. congiuntivo, preposizioni"}],
"naturale":[{"detto":"phrase correcte de lui, mais scolaire","meglio":"comme le dirait un Italien","perche":"15 mots maximum"}],
"usate":["expressions de son dictionnaire qu’il a bien utilisées lui-même"],
"voti":{"comprensione":null,"fluidita":null,"grammatica":null,"lessico":null},
"ricordi":[{"n":"nom du personnage","t":"ce que ce personnage retiendra de lui, en italien, 15 mots maximum, seulement ce qui a vraiment été dit"}]}
- 0 à 4 "errori", 0 à 3 "naturale". N’invente aucune erreur : si c’est juste, laisse vide. Une forme familière voulue n’est pas une erreur.
- "voti" : de 1 à 5, seulement d’après ses phrases, honnêtement, pour le niveau ${c.livello}. Mets null si tu n’as pas assez de matière (moins de 3 phrases).
- "ricordi" : 1 à 3 par personnage important (prénom, goûts, promesses, disputes, histoires racontées).`;
const chiediAiuto = c => `Un francophone de niveau ${c.livello} ne sait pas quoi répondre dans cette conversation en italien. Propose 3 réponses très différentes (une simple, une drôle ou inattendue, une qui relance), comme les dirait ${c.io.s === 'f' ? 'une jeune Italienne' : 'un jeune Italien'} à l’oral aujourd’hui, dans un italien compris partout, sans mot régional, 15 mots maximum chacune.
${c.righe.slice(-8).map(r => `${r.io ? 'LUI' : r.n}: ${dato(r.it)}`).join('\n')}${c.bozza ? `\nCe qu’il veut dire (peut-être en français) : ${dato(c.bozza)}. Les 3 réponses doivent dire cela.` : ''}
Réponds avec un seul objet JSON : {"r":[["réponse italienne","traduction française"]]}`;

const LV = Object.keys(LIV);
function vParola(x) {
  if (!x || typeof x !== 'object' || !tx(x.it) || !tx(x.fr)) return null; const v = x.verbo;
  return { it: tx(x.it, 80), visto: tx(x.visto, 80), tipo: TIPI.includes(x.tipo) ? x.tipo : 'expression', fr: tx(x.fr, 160), def: tx(x.def, 260), contesto: tx(x.contesto, 300), livello: LV.includes(x.livello) ? x.livello : '', registro: REGISTRI.includes(x.registro) ? x.registro : 'courant', chi: tx(x.chi, 160), esempi: lista(x.esempi, 3).filter(Array.isArray).map(e => [tx(e[0], 220), tx(e[1], 260)]).filter(e => e[0]), sinonimi: lista(x.sinonimi, 5).map(s => tx(s, 60)).filter(Boolean), contrari: lista(x.contrari, 4).map(s => tx(s, 60)).filter(Boolean), altri: lista(x.altri_modi, 4).map(s => tx(s, 120)).filter(Boolean), errore: tx(x.errore, 260), verbo: v && typeof v === 'object' && lista(v.pres, 6).length === 6 ? { aus: tx(v.aus, 20), part: tx(v.part, 40), pres: v.pres.map(s => tx(s, 40)), nota: tx(v.nota, 160) } : null };
}
const nudo = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
function vDopo(d, c) {
  if (!d || typeof d !== 'object') return null; const loro = nudo(c.righe.filter(r => !r.io).map(r => r.it).join(' ')), v = {};
  for (const k of ['comprensione', 'fluidita', 'grammatica', 'lessico']) { const n = +d.voti?.[k]; v[k] = c.righe.filter(r => r.io).length >= 3 && n >= 1 && n <= 5 ? Math.round(n * 2) / 2 : null; }
  return { riassunto: tx(d.riassunto, 400), parole: lista(d.parole, 6).map(vParola).filter(p => p && (loro.includes(nudo(p.visto || p.it)) || loro.includes(nudo(p.it)))),
    errori: lista(d.errori, 5).filter(e => e && tx(e.detto) && tx(e.giusto) && tx(e.detto) !== tx(e.giusto)).map(e => ({ detto: tx(e.detto, 240), giusto: tx(e.giusto, 240), perche: tx(e.perche, 260), tema: tx(e.tema, 50).toLowerCase() })),
    naturale: lista(d.naturale, 4).filter(e => e && tx(e.detto) && tx(e.meglio)).map(e => ({ detto: tx(e.detto, 240), meglio: tx(e.meglio, 240), perche: tx(e.perche, 200) })),
    usate: lista(d.usate, 12).map(s => tx(s, 80)), voti: v, ricordi: lista(d.ricordi, 8).filter(r => r && tx(r.t)).map(r => ({ n: tx(r.n, 40), t: tx(r.t, 180) })) };
}
const errore = e => ({ rate_limited: 'Tu as atteint la limite de ton abonnement Claude pour le moment. Réessaie plus tard.', not_granted: 'Tu n’as pas autorisé Claude dans cette appli. Recharge la page et accepte.', offline: 'Pas de connexion. Réessaie.' }[e?.code] || 'La réponse n’est pas arrivée. Réessaie.');
