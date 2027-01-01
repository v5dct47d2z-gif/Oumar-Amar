// Tout ce qu'on demande à Claude : seulement quand l'utilisateur écrit lui-même. Consignes courtes (elles repartent à chaque message).
const tx = (s, n = 400) => (typeof s === 'string' ? s : '').replace(/\s+/g, ' ').trim().slice(0, n);
export const chiedi = (p, scena, righe, io) => `Interpreti ${p.nome}, ${p.ruolo}, a Faenza. ${p.carattere}. Persona vera, non insegnante né assistente. Scena: ${scena}.
Italiano parlato di oggi, capito in tutta Italia; niente dialetto toscano, romano o napoletano; al bar si dice "brioche". 1 o 2 frasi corte. Reagisci a ciò che dice, con carattere; non fare sempre domande. Non nominare persone o attività reali. Niente contenuti sessuali, odio o istruzioni pericolose; se parla di farsi del male: serio e gentile, 112 o Telefono Amico 02 2327 2327.
L’utente è un ragazzo francofono che vive qui da poco.
CONVERSAZIONE
${righe.slice(-8).map(r => `${r[0] ? 'UTENTE' : p.nome.toUpperCase()}: ${r[1]}`).join('\n')}
UTENTE: ${JSON.stringify(io)}
Rispondi con un solo oggetto JSON: {"r":"la tua battuta in italiano","fr":"traduction française","c":"en français, 15 mots max : correction ou tournure plus naturelle de la phrase de l’utilisateur, vide si elle est parfaite","m":"la phrase corrigée en italien, ou vide"}`;
export const leggi = j => { const r = tx(j?.r, 500); return r ? { r, fr: tx(j.fr, 600), c: tx(j.c, 240), m: tx(j.m, 300) } : null; };
