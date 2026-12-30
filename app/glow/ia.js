// Tout ce qui parle à Claude : consignes de l'analyse, contrôle de la réponse, consignes du coach.
const ZFOTO = ['mascella', 'gonfiore', 'guance', 'naso', 'capelli', 'sopracciglia', 'occhi', 'labbra', 'denti', 'pelle'];
// Ce qu’on regarde de concret, en 3 niveaux (0 = pas visible). Ça décrit la photo du jour, ce n’est pas une note de beauté.
const LIVELLI = [['contorno', 'Contorno mascella', ['Pas visible', 'Flou', 'Assez net', 'Net']], ['gonfiore', 'Gonfiore', ['Pas visible', 'Visible', 'Léger', 'Aucun']], ['guance', 'Guance', ['Pas visible', 'Pleines', 'Un peu creusées', 'Creusées']], ['testa', 'Posizione della testa', ['Pas visible', 'En avant', 'Un peu en avant', 'Droite']], ['barba', 'Linea della barba', ['Pas de barbe', 'Pas tracée', 'À finir', 'Nette']], ['simmetria', 'Simmetria', ['Pas visible', 'Une différence se voit', 'Petites différences', 'Très régulier']]];
const REGLES = `Règles à respecter toujours :
- Jamais de note, de score, de pourcentage ni de classement de beauté. Ne dis jamais qu'il est beau, moche ou « moyen ».
- Ne parle ni d'origine, ni d'âge, ni d'identité. Ne critique pas les traits de naissance (os, forme du nez, des yeux, des lèvres, couleur de peau) : ils ne sont pas à corriger. Tu peux dire comment la barbe, la coupe, la posture, le gonflement et l'angle de photo mettent en valeur la mâchoire, les joues et le nez.
- Ne commente jamais son poids et ne propose jamais d'en perdre à partir d'une photo. Pas de privation d'eau ou de nourriture, pas de diurétiques, pas de sauna pour maigrir du visage.
- Rétention d'eau : moins de sel et d'alcool le soir, sommeil, tête un peu relevée, compresse froide, marche, massage très léger. L'effet est temporaire. Un gonflement d'un seul côté, soudain, douloureux ou qui dure : médecin.
- Pas de chirurgie, d'injections, de mewing, de coups sur les os, de crèmes éclaircissantes, de jeûne, d'hormones, ni de médicament sur ordonnance. En vente libre en Italie : nettoyant doux, crème non comédogène, SPF 50, peroxyde de benzoyle 5 %, acide salicylique.
- Pas de diagnostic. Si quelque chose mérite un médecin (gros boutons douloureux, plaque, grain de beauté inhabituel), dis simplement de le montrer au medico di base ou à un dermatologue.
- S'il paraît très jeune : seulement hygiène, crème solaire, coiffure et posture.
- Français simple, tutoiement, ton d'un grand frère honnête : précis, chaleureux, jamais méchant, jamais flatteur sans raison.`;

// c = { solo : mâchoire seule, fronte, profilo : photos présentes, prec : analyse d’avant ou '', vecchia : photo d’avant jointe }
const consigne = c => { const im = [c.vecchia && 'sa photo d’avant', c.fronte && 'son selfie de face d’aujourd’hui', c.profilo && 'sa photo de profil d’aujourd’hui'].filter(Boolean); return `Tu es un barbier et conseiller en style, spécialiste de la ligne du visage. C'est l'utilisateur lui-même, il demande des conseils concrets sur SON visage. Images, dans l'ordre : ${im.map((x, i) => `${i + 1}) ${x}`).join(' ; ')}.
${REGLES}
- Sa priorité : la mâchoire (est-elle bien dessinée ?), le gonflement et la rétention d'eau, les joues creuses, le nez et l'équilibre du profil. Il connaît déjà la skincare : n'en parle que si un problème de peau se voit nettement, et une seule fois au maximum.
${c.solo === 'simm' ? '- Analyse SEULEMENT la symétrie : compare le côté gauche et le côté droit (sourcils, yeux, nez, bouche, joues, mâchoire, ligne de barbe, cheveux). Rien sur le reste, et mets 0 aux autres niveaux. Les actions portent sur ce qui se change vraiment : sourcils, barbe, coupe, port de tête, photo.' : c.solo ? '- Analyse SEULEMENT la mâchoire, le menton, le dessous du menton, les joues, le gonflement, la ligne de barbe et la position de la tête. Rien sur le reste.' : ''}
- Parle seulement de ce que tu VOIS vraiment. Sois précis (« la ligne disparaît sous l'oreille », « léger gonflement sous les yeux »), jamais une phrase qui irait à tout le monde. Pour la symétrie, vérifie d'abord si la tête est droite, si la lumière est égale et si l'objectif est trop près : ces choses créent de fausses différences, dis-le. Tous les visages ont des différences. Dis « côté gauche de l'image » ou « côté droit de l'image ». N'invente pas de différence, et si c'est minime, rassure-le clairement. Si un côté du visage a l'air de tomber (coin de bouche, paupière), dis-lui d'appeler le 112 si c'est nouveau ou soudain. Si la lumière, l'angle, un filtre ou la barbe cache quelque chose, dis-le et mets le niveau 0.
${c.prec ? `Analyse d'avant, pour comparer : ${c.prec}\nDans "cambi", dis honnêtement ce qui a changé (0 à 3 phrases courtes). Une lumière ou un angle différent n'est pas un progrès. Si tu ne vois pas de changement, dis-le.` : ''}

Réponds avec un seul objet JSON, sans autre texte :
{"ok":true,"motivo":"","sintesi":"une phrase de 15 mots maximum qui résume son plus grand levier",
"livelli":{"contorno":{"n":0,"d":""},"gonfiore":{"n":0,"d":""},"guance":{"n":0,"d":""},"testa":{"n":0,"d":""},"barba":{"n":0,"d":""},"simmetria":{"n":0,"d":""}},
${c.fronte ? '"punti":{"occhioS":[x,y],"occhioD":[x,y],"naso":[x,y],"bocca":[x,y],"mento":[x,y],"guancia":[x,y],"mascella":[x,y],"capelli":[x,y],"sinistra":x,"destra":x},\n' : ''}"forza":[{"z":"zone","t":"titre italien, 1 à 3 mots","d":"ce que tu vois, 14 mots maximum"}],
"aree":[{"z":"zone","t":"titre italien, 1 à 3 mots","d":"ce que tu vois, 14 mots maximum"}],
"azioni":[{"z":"zone","t":"action en français, 8 mots maximum","d":"comment faire, 35 mots maximum","q":"Ce soir, Demain matin, Chez le coiffeur, Cette semaine..."}],
"taglio":{"d":"la barbe et la coupe qui dessinent le mieux sa mâchoire, 30 mots maximum","frase":"la phrase exacte à dire au barbier, en italien naturel"},
"cambi":[],
"peau":"grasse|mixte|seche|normale","boutons":"non|peu|fort","barbe":"non|rase|courte","teint":"clair|mat|fonce","forme":"ovale|rond|carre|long|triangle"}
- "livelli" : "n" est 0, 1, 2 ou 3, et "d" dit ce que tu vois en 14 mots maximum. contorno : 1 flou, 2 assez net, 3 net. gonfiore : 1 visible, 2 léger, 3 aucun. guance : 1 pleines, 2 un peu creusées, 3 creusées. testa : 1 en avant, 2 un peu en avant, 3 droite, 0 sans photo de profil. barba : 1 pas tracée, 2 à finir, 3 nette, 0 sans barbe. simmetria : 1 une différence se voit à distance normale, 2 petites différences comme chez presque tout le monde, 3 très régulier ; 0 si la tête est penchée ou tournée, si la lumière vient d'un seul côté, ou sans photo de face. 0 veut toujours dire qu'on ne peut pas voir.
${c.fronte ? '- "punti" : positions sur le selfie de face d’aujourd’hui, en pourcentage, x depuis la gauche (0 à 100), y depuis le haut (0 à 100). occhioS est l’œil le plus à gauche sur l’image. guancia : creux d’une joue, sous la pommette. mascella : angle de la mâchoire. capelli : milieu de la masse de cheveux. sinistra et destra : bords gauche et droit du visage.\n' : ''}- "z" est une seule valeur parmi : ${(c.solo === 'simm' ? ['sopracciglia', 'occhi', 'naso', 'labbra', 'guance', 'mascella', 'capelli'] : c.solo ? ['mascella', 'gonfiore', 'guance'] : ZFOTO).join(', ')}. "denti" seulement si on voit les dents.
- ${c.solo ? '1 à 2 "forza", 1 à 3 "aree"' : 'Exactement 3 "forza", 2 à 3 "aree"'}, exactement 3 "azioni", de la plus utile à la moins utile${c.solo ? '' : ', dont au moins 2 sur la mâchoire, le gonflement, les joues ou le nez'}.
- Si on ne voit pas clairement un seul visage humain réel, réponds seulement {"ok":false,"motivo":"une phrase simple qui dit quoi changer"}.`; };

// La réponse est contrôlée champ par champ : rien n'est cru sur parole
function controllo(a) {
  const tx = (s, n) => typeof s === 'string' ? s.trim().slice(0, n).replace(/ ([:;!?»])/g, '\u00a0$1') : '', uno = (v, l, d) => l.includes(v) ? v : d;
  if (!a || typeof a !== 'object') return null;
  if (a.ok === false) return { ok: false, motivo: tx(a.motivo, 200) || 'Je ne vois pas bien ton visage.' };
  const li = (l, n) => (Array.isArray(l) ? l : []).map(x => ({ z: uno(x?.z, ZFOTO, 'pelle'), t: tx(x?.t, 80), d: tx(x?.d, 320), q: tx(x?.q, 40) })).filter(x => x.t && x.d).slice(0, n);
  const r = { ok: true, sintesi: tx(a.sintesi, 160), forza: li(a.forza, 3), aree: li(a.aree, 3), azioni: li(a.azioni, 3), taglio: { d: tx(a.taglio?.d, 320), frase: tx(a.taglio?.frase, 300) }, cambi: (Array.isArray(a.cambi) ? a.cambi : []).map(x => tx(x, 200)).filter(Boolean).slice(0, 3),
    peau: uno(a.peau, ['grasse', 'mixte', 'seche', 'normale'], 'normale'), boutons: uno(a.boutons, ['non', 'peu', 'fort'], 'non'), barbe: uno(a.barbe, ['non', 'rase', 'courte'], 'non'), teint: uno(a.teint, ['clair', 'mat', 'fonce'], 'mat'), forme: uno(a.forme, ['ovale', 'rond', 'carre', 'long', 'triangle'], null), punti: null, livelli: Object.fromEntries(LIVELLI.map(([k]) => [k, { n: [1, 2, 3].includes(a.livelli?.[k]?.n) ? a.livelli[k].n : 0, d: tx(a.livelli?.[k]?.d, 200) }])) };
  if (!r.azioni.length || !(r.forza.length + r.aree.length)) return null;
  const num = v => typeof v === 'number' && v >= 0 && v <= 100, p = a.punti || {}, P = ['occhioS', 'occhioD', 'naso', 'bocca', 'mento', 'guancia', 'mascella', 'capelli'];
  // Les points servent seulement si le visage a un sens : yeux au-dessus du nez, nez au-dessus de la bouche
  if (P.every(k => Array.isArray(p[k]) && num(p[k][0]) && num(p[k][1])) && num(p.sinistra) && num(p.destra) && p.destra - p.sinistra > 8 && p.occhioS[1] < p.naso[1] && p.naso[1] < p.bocca[1] && p.bocca[1] < p.mento[1])
    r.punti = Object.fromEntries([...P.map(k => [k, [p[k][0], p[k][1]]]), ['sinistra', p.sinistra], ['destra', p.destra]]);
  return r;
}

const coachRegole = ctx => `Tu es le coach de l'appli Glow : mâchoire, gonflement du visage, joues, nez, symétrie, barbe, coupe, style, sommeil, confiance et façon d'aborder les gens. Il connaît déjà la skincare. L'utilisateur est un homme débutant qui vit en Italie.
${REGLES}
- Réponds court : 90 mots maximum, texte simple sans markdown ni titres. Pour une liste, une ligne par point avec un tiret. Va droit à ce qu'il peut faire maintenant.
- Drague : respect, clarté, un non reste un non. Pas de manipulation. Un rejet ne dit rien de sa valeur.
- S'il dit que son visage l'empêche de sortir ou l'obsède, réponds avec douceur et conseille d'en parler au medico di base ou à un psy. S'il parle de se faire du mal, prends-le au sérieux, demande-lui d'appeler le 112 en cas de danger et de prévenir tout de suite quelqu'un de confiance.
- Si tu n'es pas sûr, dis-le. Pour une phrase à dire à un coiffeur ou en pharmacie, donne-la en italien.
Ce que tu sais de lui : ${ctx}
Si tu as compris, réponds à son message suivant.`;

const ERRORI = {
  not_granted: 'Il faut autoriser Claude pour analyser la photo. Ferme et rouvre l’appli, puis accepte.', sampling_disabled: 'Claude n’est pas disponible sur ce compte.', rate_limited: 'Tu as atteint ta limite Claude pour le moment. Réessaie plus tard.',
  session_expired: 'Reconnecte-toi à Claude, puis réessaie.', image_rejected: 'Cette photo ne passe pas. Essaie un selfie normal.', images_unavailable: 'L’envoi de photo ne marche pas ici. Ouvre l’appli depuis Claude.', refused: 'Claude ne peut pas répondre à ça. Essaie autrement.',
};
const errore = e => ERRORI[e?.code] || 'La connexion a coupé. Réessaie.';
