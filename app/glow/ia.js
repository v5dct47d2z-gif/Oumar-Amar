// Tout ce qui parle à Claude : consignes de l'analyse, contrôle de la réponse, consignes du coach.
const ZFOTO = ['pelle', 'mascella', 'sopracciglia', 'occhi', 'naso', 'labbra', 'capelli', 'denti'];
const REGLES = `Règles à respecter toujours :
- Jamais de note, de score, de pourcentage ni de classement de beauté. Ne dis jamais qu'il est beau, moche ou « moyen ».
- Ne parle ni d'origine, ni d'âge, ni d'identité. Ne critique pas les traits de naissance (os, forme du nez, des yeux, des lèvres, couleur de peau) : ils ne sont pas à corriger.
- Pas de chirurgie, d'injections, de mewing, de coups sur les os, de crèmes éclaircissantes, de jeûne, d'hormones, ni de médicament sur ordonnance. En vente libre en Italie : nettoyant doux, crème non comédogène, SPF 50, peroxyde de benzoyle 5 %, acide salicylique.
- Pas de diagnostic. Si quelque chose mérite un médecin (gros boutons douloureux, plaque, grain de beauté inhabituel), dis simplement de le montrer au medico di base ou à un dermatologue.
- S'il paraît très jeune : seulement hygiène, crème solaire, coiffure et posture.
- Français simple, tutoiement, ton d'un grand frère honnête : précis, chaleureux, jamais méchant, jamais flatteur sans raison.`;

const consigne = prec => `Tu es un barbier et conseiller en soin du visage. ${prec ? 'Image 1 : son selfie précédent. Image 2 : son selfie d’aujourd’hui. Analyse l’image 2.' : 'L’image est son selfie.'} C'est l'utilisateur lui-même, il demande des conseils concrets sur SON visage.
${REGLES}
- Parle seulement de ce que tu VOIS vraiment sur la photo. Sois précis (« quelques poils entre les sourcils », « petits boutons sur le menton »), jamais une phrase qui irait à tout le monde. Si la lumière ou un filtre cache la peau, dis-le.
- Choisis ce qui changera le plus vite : barbe, sourcils, coupe, peau, lèvres, fatigue.
${prec ? `Analyse précédente, pour comparer : ${prec}\nDans "cambi", dis honnêtement ce qui a changé entre les deux photos (0 à 3 phrases courtes). Une lumière différente n'est pas un progrès. Si tu ne vois pas de changement, dis-le.` : ''}

Réponds avec un seul objet JSON, sans autre texte :
{"ok":true,"motivo":"","sintesi":"une phrase de 15 mots maximum qui résume son plus grand levier",
"punti":{"occhioS":[x,y],"occhioD":[x,y],"naso":[x,y],"bocca":[x,y],"mento":[x,y],"fronte":[x,y],"guancia":[x,y],"mascella":[x,y],"capelli":[x,y],"sinistra":x,"destra":x},
"forza":[{"z":"zone","t":"titre italien, 1 à 3 mots","d":"ce que tu vois, 14 mots maximum"}],
"aree":[{"z":"zone","t":"titre italien, 1 à 3 mots","d":"ce que tu vois, 14 mots maximum"}],
"azioni":[{"z":"zone","t":"action en français, 8 mots maximum","d":"comment faire, 35 mots maximum","q":"Ce soir, Demain matin, Chez le coiffeur, Cette semaine..."}],
"taglio":{"d":"la coupe et la barbe qui lui iraient, 30 mots maximum","frase":"la phrase exacte à dire au coiffeur, en italien naturel"},
"cambi":[],
"peau":"grasse|mixte|seche|normale","boutons":"non|peu|fort","barbe":"non|rase|courte","teint":"clair|mat|fonce","forme":"ovale|rond|carre|long|triangle"}
- "punti" : positions en pourcentage de ${prec ? 'l’image 2' : 'l’image'}, x depuis la gauche (0 à 100), y depuis le haut (0 à 100). occhioS est l'œil le plus à gauche sur l'image. guancia : milieu d'une joue. mascella : angle de la mâchoire. fronte : milieu du front. capelli : milieu de la masse de cheveux. sinistra et destra : bords gauche et droit du visage.
- "z" est une seule valeur parmi : ${ZFOTO.join(', ')}. "denti" seulement si on voit les dents.
- Exactement 3 "forza", 2 à 3 "aree", exactement 3 "azioni", de la plus utile à la moins utile. Si une zone n'est pas visible, n'en parle pas.
- Si on ne voit pas clairement un seul visage humain réel, réponds seulement {"ok":false,"motivo":"une phrase simple qui dit quoi changer"}.`;

// La réponse est contrôlée champ par champ : rien n'est cru sur parole
function controllo(a) {
  const tx = (s, n) => typeof s === 'string' ? s.trim().slice(0, n).replace(/ ([:;!?»])/g, '\u00a0$1') : '', uno = (v, l, d) => l.includes(v) ? v : d;
  if (!a || typeof a !== 'object') return null;
  if (a.ok === false) return { ok: false, motivo: tx(a.motivo, 200) || 'Je ne vois pas bien ton visage.' };
  const li = (l, n) => (Array.isArray(l) ? l : []).map(x => ({ z: uno(x?.z, ZFOTO, 'pelle'), t: tx(x?.t, 80), d: tx(x?.d, 320), q: tx(x?.q, 40) })).filter(x => x.t && x.d).slice(0, n);
  const r = { ok: true, sintesi: tx(a.sintesi, 160), forza: li(a.forza, 3), aree: li(a.aree, 3), azioni: li(a.azioni, 3), taglio: { d: tx(a.taglio?.d, 320), frase: tx(a.taglio?.frase, 300) }, cambi: (Array.isArray(a.cambi) ? a.cambi : []).map(x => tx(x, 200)).filter(Boolean).slice(0, 3),
    peau: uno(a.peau, ['grasse', 'mixte', 'seche', 'normale'], 'normale'), boutons: uno(a.boutons, ['non', 'peu', 'fort'], 'non'), barbe: uno(a.barbe, ['non', 'rase', 'courte'], 'non'), teint: uno(a.teint, ['clair', 'mat', 'fonce'], 'mat'), forme: uno(a.forme, ['ovale', 'rond', 'carre', 'long', 'triangle'], null), punti: null };
  if (!r.azioni.length || !(r.forza.length + r.aree.length)) return null;
  const num = v => typeof v === 'number' && v >= 0 && v <= 100, p = a.punti || {}, P = ['occhioS', 'occhioD', 'naso', 'bocca', 'mento', 'fronte', 'guancia', 'mascella', 'capelli'];
  // Les points servent seulement si le visage a un sens : yeux au-dessus du nez, nez au-dessus de la bouche
  if (P.every(k => Array.isArray(p[k]) && num(p[k][0]) && num(p[k][1])) && num(p.sinistra) && num(p.destra) && p.destra - p.sinistra > 8 && p.occhioS[1] < p.naso[1] && p.naso[1] < p.bocca[1] && p.bocca[1] < p.mento[1])
    r.punti = Object.fromEntries([...P.map(k => [k, [p[k][0], p[k][1]]]), ['sinistra', p.sinistra], ['destra', p.destra]]);
  return r;
}

const coachRegole = ctx => `Tu es le coach de l'appli Glow : peau, barbe, coupe, style, sommeil, confiance et façon d'aborder les gens. L'utilisateur est un homme débutant qui vit en Italie.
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
