// Contenu de Glow. Titres en italien, explications en français.
// Ne pas changer les identifiants (étapes, zones, produits) : ils servent à la sauvegarde.
const QUESTIONS = [
  { id: 'gonfle', q: 'Ton visage est gonflé le matin ?', r: [['non', 'Non, jamais'], ['peu', 'De temps en temps'], ['fort', 'Presque tous les jours']] },
  { id: 'barbe', q: 'Ta barbe ?', r: [['non', 'Presque rien'], ['rase', 'Je rase tout'], ['courte', 'Je garde une barbe']] },
  { id: 'sommeil', q: 'Tu dors combien ?', r: [['peu', 'Moins de 6 h'], ['moyen', '6 à 7 h'], ['bien', '7 h ou plus']] },
  { id: 'boutons', q: 'Tu as des boutons ?', r: [['non', 'Non, ou très rarement'], ['peu', 'Quelques-uns'], ['fort', 'Beaucoup, ou gros et douloureux']] },
  { id: 'sensible', q: 'Ta peau rougit ou pique facilement ?', r: [['non', 'Non'], ['oui', 'Oui']] },
];

// Sans photo : points forts et zones à améliorer d’après les réponses, jamais une note. [zone, titre, pourquoi]
function bilan(p) {
  const f = [], a = [];
  p.gonfle === 'non' ? f.push(['gonfiore', 'Poco gonfiore', 'Ton visage retient peu d’eau le matin.']) : a.push(['gonfiore', 'Gonfiore', 'L’eau retenue cache la mâchoire et les joues. Ça peut baisser vite.']);
  p.barbe === 'courte' ? f.push(['mascella', 'Barba', 'Ton meilleur outil pour dessiner la mâchoire.']) : a.push(['mascella', 'Mascella', p.barbe === 'rase' ? 'Essaie une barbe de quelques jours, bien tracée dessous.' : 'Sans barbe, joue sur la posture, le gonflement et la coupe.']);
  p.sommeil === 'bien' ? f.push(['occhi', 'Riposo', 'Tu dors assez, ça se voit sous les yeux.']) : a.push(['gonfiore', 'Sonno', 'Dormir plus, c’est moins de poches et moins de gonflement.']);
  p.boutons === 'non' ? f.push(['pelle', 'Pelle calma', 'Peu de boutons : garde ta routine.']) : a.push(['pelle', 'Brufoli', p.boutons === 'fort' ? 'Un médecin t’aidera plus vite qu’une crème.' : 'Un seul gel, bien utilisé, peut suffire.']);
  return { f, a };
}

// La mâchoire et le gonflement d’abord, la peau en une seule ligne. i = titre italien, d = comment faire
function routine(p) {
  const sec = p.peau === 'seche' || p.sensible === 'oui';
  const matin = [
    { id: 'g1', o: 'goccia', i: 'Sgonfia il viso', d: 'Un verre d’eau, puis une compresse froide 5 à 10 minutes sous les yeux et sur les joues. Jamais de glace directement sur la peau.' },
    { id: 'g2', o: 'postura', i: 'Testa indietro, 10 volte', d: 'Dos au mur, regard droit. Recule doucement le menton, comme pour un double menton, tiens 5 secondes, relâche. Pour mieux tenir la tête. Arrête si ça fait mal.' },
    { id: 'm9', o: 'siero', i: 'Skincare veloce', d: (sec ? 'Rince à l’eau tiède' : 'Lave') + ', hydrate, puis SPF 50. Trois minutes, pas plus.' },
  ];
  if (p.barbe === 'courte') matin.push({ id: 'm5', o: 'forbici', i: 'Pettina barba e sopracciglia', d: '20 secondes. Coupe seulement les poils qui dépassent.' });
  matin.push({ id: 'g3', o: 'passo', i: 'Cammina 20 minuti', d: 'D’un bon pas, quand tu veux dans la journée. Bouger aide l’eau à circuler.' });
  const soir = [
    { id: 'g4', o: 'piatto', i: 'Cena poco salata', d: 'Le sel retient l’eau. Ce soir, évite chips, charcuterie, sauces, nouilles instantanées et fast-food. L’alcool gonfle aussi.' },
    { id: 'g5', o: 'mani', i: 'Massaggio leggero, 2 minuti', d: 'Avec ta crème, du centre du visage vers les oreilles, puis vers le bas du cou. Très léger, sans laisser de marque. L’effet dure quelques heures, il ne change pas l’os.' },
    { id: 's9', o: 'siero', i: 'Skincare veloce', d: 'Lave et hydrate.' + (p.boutons !== 'non' ? ' Gel au peroxyde de benzoyle sur les boutons, un soir sur trois au début, puis plus souvent si ça ne brûle pas. Il décolore les serviettes.' : '') },
    { id: 's5', o: 'luna', i: 'Dormi 7-9 ore, testa alta', d: 'Sur le dos ou sur le côté, avec un oreiller de plus si tu te réveilles gonflé. À plat ventre, l’eau va dans le visage.' },
  ];
  const semaine = [
    p.barbe === 'courte' ? { id: 'w3', o: 'mascella', i: 'Traccia la mascella', d: 'Ligne du cou : environ deux doigts au-dessus de la pomme d’Adam, en U d’une oreille à l’autre. Garde le bas un peu plus long que les joues.' }
      : p.barbe === 'rase' ? { id: 'w3', o: 'forbici', i: 'Rasatura pulita', d: 'Après la douche, dans le sens du poil, avec un gel. Jamais sur une peau irritée.' }
      : { id: 'w3', o: 'forbici', i: 'Peli del naso', d: 'Coupe ceux qui dépassent, avec des ciseaux à bouts ronds. Ne les arrache pas.' },
    { id: 'w5', o: 'passo', i: 'Allenati 2-3 volte', d: 'Dos, épaules et jambes. Ta tête se tient mieux, et tout le haut du corps se dessine.' },
    { id: 'w2', o: 'occhio', i: 'Pulisci le sopracciglia', d: 'Seulement entre les deux et les poils loin sous la ligne.' },
    { id: 'w4', o: 'foto', i: 'Selfie di fronte e di profilo', d: 'Le matin, même endroit, même lumière. C’est le profil qui montre le mieux la mâchoire.' },
  ];
  return { matin, soir, semaine };
}

// v = ce qu’il faut savoir, f = à faire, e = à éviter, q = quand voir le résultat
const ZONES = [
  { id: 'mascella', t: 'Mascella', q: 'Barbe et gonflement : tout de suite', p: 1, v: 'La forme de l’os ne change pas avec des exercices chez un adulte. Mais ce qui cache ta mâchoire, si : l’eau, la graisse, la tête en avant et une barbe mal tracée.',
    f: ['Enlève d’abord le gonflement : c’est souvent lui qui efface la ligne le matin.', 'Trace le dessous de la barbe : environ deux doigts au-dessus de la pomme d’Adam, en U d’une oreille à l’autre. Pas sur l’os, sinon le dessous paraît plus épais.', 'Garde le bas de la barbe un peu plus long que les joues. Ça crée un angle.', 'Ramène la tête au-dessus des épaules. En avant sur le téléphone, le dessous du menton se plisse.', 'Coupe courte sur les côtés, volume dessus : le bas du visage ressort.', 'En photo : menton un peu vers l’avant puis légèrement baissé, lumière sur le côté.', 'Dents qui se ferment mal ou mâchoire décalée : un orthodontiste peut regarder.'],
    e: ['Le mewing pour refaire l’os : aucune preuve, et ça peut faire mal.', 'Taper sur l’os : risque de fracture.', 'Chewing-gum très dur et appareils à mordre : au mieux le bas s’élargit, au pire tu as mal à la mâchoire.'] },
  { id: 'gonfiore', t: 'Gonfiore', q: 'Dans la matinée, puis 1 à 2 semaines d’habitudes', p: 1, k: ['Stamattina, 15 minuti', ['Lève-toi et reste debout : allongé, l’eau reste dans le visage.', 'Bois un verre d’eau.', 'Compresse froide 5 à 10 minutes, sous les yeux et sur les joues.', 'Massage très léger, du centre vers les oreilles, puis vers le cou : 2 minutes.', 'Marche un peu d’un bon pas.']], v: 'C’est la rétention d’eau : du liquide qui reste dans le visage, surtout pendant la nuit. C’est normal et ça descend souvent tout seul dans la matinée.',
    f: ['Le soir, moins de sel : chips, charcuterie, sauces, nouilles instantanées, fast-food, pizza tardive.', 'Peu ou pas d’alcool. C’est une des causes les plus fréquentes.', 'Bois normalement dans la journée. Se priver d’eau n’aide pas.', 'Dors 7 à 9 heures, sur le dos ou sur le côté, la tête un peu relevée.', 'Bouge chaque jour, même 20 minutes de marche.', 'Yeux qui grattent, nez bouché ? L’allergie gonfle aussi : parles-en au médecin.'],
    e: ['Les médicaments ou tisanes « pour éliminer l’eau » sans médecin : dangereux pour le cœur et les reins.', 'Le sauna ou ne plus boire avant une photo : tu risques un malaise.', 'Frotter fort ou laisser des marques avec un gua sha.'],
    n: 'Gonflé d’un seul côté, d’un coup, avec douleur ou fièvre, ou tous les jours pendant des semaines : vois un médecin. Si tu as du mal à respirer ou à avaler, appelle le 112.' },
  { id: 'guance', t: 'Guance scavate', q: '1 à 3 mois si tu as de la marge', p: 1, v: 'Les joues creuses viennent surtout de tes os, de ta famille et de l’âge : beaucoup d’hommes creusent en vieillissant. Le gonflement les cache, et la graisse du visage suit celle du corps. Aucun exercice ne fait fondre seulement les joues.',
    f: ['Commence par dégonfler : l’effet peut se voir dès le matin même.', 'Barbe plus courte sur les joues, un peu plus fournie sur la mâchoire : ça fait une ombre et ça creuse.', 'Côtés de la coupe courts : les pommettes ressortent.', 'Lumière d’en haut et de côté, pas un flash de face. En photo, ça change tout.', 'Si tu as vraiment du poids à perdre : marche, musculation, repas normaux avec protéines et légumes. Doucement, sur des mois.', 'Si tu es déjà mince, ne perds pas de poids. Le visage devient fatigué, pas dessiné.'],
    e: ['Sauter des repas ou te couper l’eau.', 'Aspirer ou mordre l’intérieur des joues : tu te blesses.', 'Faire enlever la graisse des joues trop vite : elle part déjà avec l’âge, et le visage peut paraître vidé plus tard.'],
    n: 'Si tu penses à manger moins pour ton visage, ou si la nourriture te stresse, parles-en à ton medico di base.' },
  { id: 'simmetria', t: 'Simmetria', q: 'Sourcils, barbe et photo : tout de suite', p: 1, v: 'Aucun visage n’est parfaitement symétrique, même ceux des mannequins. De petites différences entre les deux côtés sont normales. Toi, tu les vois parce que tu te regardes de près et dans le miroir. Les autres te voient bouger, parler, sourire.',
    f: ['Égalise les sourcils : enlève un peu sous le plus bas, ne touche pas au plus haut.', 'Trace la barbe des deux côtés avec un repère : le bas de l’oreille et le coin de la bouche.', 'Une raie ou un peu plus de volume du côté le plus plat équilibre l’ensemble.', 'Regarde si ta tête penche en photo : c’est une cause fréquente de fausse asymétrie.', 'Mâche des deux côtés. Si tu évites un côté parce que ça fait mal, vois le dentiste.', 'Tourne légèrement la tête en photo : de trois quarts, personne ne compare.', 'Mâchoire qui dévie, qui claque avec douleur, ou dents qui se ferment mal : dentiste ou orthodontiste.'],
    e: ['Les applis qui collent deux moitiés de ton visage : le résultat paraît étrange pour tout le monde.', 'Les exercices d’un seul côté et les appareils pour « réaligner » le visage.', 'Vérifier dans le miroir plusieurs fois par jour : plus tu cherches, plus tu en vois.'],
    n: 'Si un côté du visage tombe d’un coup, avec la bouche de travers, un bras faible ou du mal à parler, appelle le 112 tout de suite. Si l’asymétrie est nouvelle ou augmente, vois un médecin.' },
  { id: 'naso', t: 'Naso', q: 'Coupe et photo : tout de suite', p: 1, v: 'Aucun massage ni pince ne change sa forme. Mais on ne voit jamais un nez tout seul : on voit l’équilibre avec les cheveux, le menton et la barbe. Et un nez marqué donne du caractère.',
    f: ['Du volume sur le dessus et un peu de longueur devant équilibrent un nez fort.', 'De profil, une barbe un peu plus longue au menton équilibre l’ensemble.', 'Photo : recule le téléphone à bout de bras et zoome un peu. De très près, l’objectif grossit le nez.', 'Lumière douce de face, à hauteur des yeux. Par le dessous, elle l’allonge.', 'Sourcils bien nettoyés au milieu : le haut du nez paraît plus net.', 'Points noirs : lotion à l’acide salicylique, 2 ou 3 soirs par semaine, pas le même soir que le gel anti-boutons.', 'Tu respires mal par le nez ? Vois un ORL, ça se soigne.'],
    e: ['Les pinces à nez vendues sur TikTok.', 'Appuyer fort pour vider les pores.', 'Regarder ton nez à deux centimètres du miroir : personne ne le voit comme ça.'] },
  { id: 'sopracciglia', t: 'Sopracciglia', q: 'Résultat tout de suite', v: 'Ils encadrent le regard. Le but : qu’on voie des sourcils soignés, pas des sourcils épilés.',
    f: ['Peigne-les vers le haut et coupe seulement les poils qui dépassent.', 'À la pince, enlève les poils entre les deux sourcils et ceux loin sous la ligne.', 'Fais-le après la douche, devant une fenêtre. Recule-toi tous les trois poils.', 'Première fois : demande au barbier de les nettoyer, pas de les dessiner.'],
    e: ['Toucher la ligne du dessus.', 'Les affiner : ça peut mettre des mois à repousser.', 'Le rasoir, sans avoir l’habitude.'] },
  { id: 'occhi', t: 'Occhi', q: 'Fatigue : 1 à 2 semaines', v: 'Les cernes viennent souvent de la famille, de la forme de l’œil ou des frottements. Le manque de sommeil les rend plus visibles. La forme de tes yeux ne change pas avec des exercices.',
    f: ['Dors 7 à 9 heures, la tête un peu surélevée si tu te réveilles gonflé.', 'Matin gonflé : une compresse froide 5 à 10 minutes, jamais de glace directement sur la peau.', 'Ne te frotte pas les yeux. S’ils grattent souvent, parle d’allergie au médecin.', 'Crème solaire autour des yeux aussi, et lunettes de soleil.', 'Pour une photo : place-toi face à la lumière, pas dessous.'],
    e: ['Tirer sur les yeux ou les scotcher pour changer leur forme.', 'Les gouttes pour « blanchir » les yeux tous les jours : la rougeur peut revenir plus forte.', 'Les gouttes qui promettent de changer la couleur des yeux.'] },
  { id: 'labbra', t: 'Labbra', q: 'Résultat en une semaine', v: 'Des lèvres sans peaux mortes se voient dès que tu parles. Leur forme, elle, n’a rien à corriger.',
    f: ['Baume simple sans parfum, plusieurs fois par jour.', 'Un baume avec SPF en journée.', 'Coins des lèvres fendus depuis longtemps ? Montre-les au médecin.'],
    e: ['Te lécher ou t’arracher les lèvres : elles sèchent encore plus.', 'Les gadgets qui aspirent les lèvres pour les gonfler : bleus garantis.'] },
  { id: 'capelli', t: 'Capelli', q: 'Résultat le jour même', v: 'C’est le changement le plus rapide de toute la liste. Choisis la forme de ton visage : tu auras la coupe et la phrase à dire au coiffeur.',
    f: ['Montre 2 photos au coiffeur, avec des cheveux comme les tiens.', 'Reviens toutes les 3 à 4 semaines si tu portes un dégradé.', 'Cheveux bouclés ou crépus : hydrate-les et coiffe-les humides.', 'Peu de produit, bien réparti. Rince-le le soir : il peut donner des boutons au front.', 'Tu perds tes cheveux ? Vois un dermatologue tôt, avant d’acheter quoi que ce soit.'],
    e: ['Changer de coiffeur à chaque fois.', 'Une casquette sale sur une peau qui a des boutons.'] },
  { id: 'denti', t: 'Denti', q: 'Haleine : quelques jours', v: 'Des dents propres et une bonne haleine comptent plus que des dents très blanches.',
    f: ['2 minutes de brosse, matin et soir, avec un dentifrice au fluor.', 'Le fil tous les soirs, et la langue aussi.', 'Un détartrage chez le dentiste enlève les taches que la brosse laisse.', 'Tu veux plus blanc ? Demande au dentiste, pas à un kit inconnu.', 'Gencives qui saignent plus de deux semaines : prends rendez-vous.'],
    e: ['Citron, charbon ou bicarbonate pur : l’émail s’abîme et ne repousse pas.', 'Limer ou déplacer tes dents toi-même.'] },
  { id: 'look', t: 'Look e stile', q: 'Résultat le jour même', v: 'On te voit en entier avant de voir ta mâchoire. Des vêtements propres et à ta taille changent toute l’allure.',
    f: ['La couture de l’épaule doit tomber sur ton épaule. C’est le premier signe d’une bonne taille.', 'Une base simple : 3 t-shirts unis, un jean droit foncé, une veste, des baskets propres.', 'Trois couleurs maximum dans une tenue.', 'Chaussures nettoyées et ongles courts : on les remarque.', 'Deux pulvérisations de parfum, pas plus, jamais sur le visage.'],
    e: ['Acheter des marques avant d’avoir la bonne taille.', 'Copier un look où tu ne te sens pas toi-même.'] },
  { id: 'pelle', t: 'Pelle', q: 'Résultat en 6 à 8 semaines', v: 'C’est la zone où tu peux le plus changer. Le glow, c’est une peau calme, hydratée et protégée du soleil. Trois produits suffisent.',
    f: ['Nettoie doucement, matin et soir au maximum. Lave-toi aussi après le sport.', 'Hydrate chaque jour, même si ta peau brille.', 'Mets un SPF 50 chaque matin. Le soleil fonce les taches laissées par les boutons.', 'Teste un seul nouveau produit à la fois, pendant deux semaines.', 'Boutons légers : gel au peroxyde de benzoyle. Attends 2 à 3 mois avant de juger.', 'Gros boutons douloureux ou cicatrices : va voir le medico di base ou un dermatologue. Il existe des traitements qui marchent vraiment.'],
    e: ['Percer les boutons : c’est comme ça qu’arrivent les taches et les cicatrices.', 'Gommage à grains, citron, dentifrice, alcool.', 'Cinq sérums en même temps : ta peau s’irrite et tu ne sais plus lequel marche.'] },
  { id: 'salute', t: 'Salute', q: '2 à 6 semaines', v: 'Ton visage montre comment tu dors, comment tu manges et si tu bouges.',
    f: ['7 à 9 heures de sommeil, avec un réveil à la même heure.', 'Du sport 2 à 3 fois par semaine, et marche tous les jours.', 'À chaque repas : une protéine, un légume, et de quoi ne plus avoir faim.', 'Bois quand tu as soif, surtout de l’eau.', 'Le tabac vieillit la peau et jaunit les dents. Pour arrêter, demande de l’aide au médecin.'],
    e: ['Sauter des repas pour creuser les joues.', 'Stéroïdes, hormones et pilules achetés en ligne : acné, chute de cheveux et vrais dangers pour le cœur.'] },
  { id: 'fiducia', t: 'Fiducia', q: 'Un petit pas par jour', v: 'Un non ne prouve pas que tu es moche. La personne peut être prise, fatiguée, ou juste pas intéressée. Même les gens très beaux se font rejeter. Aucun visage ne plaît à tout le monde.',
    f: ['Commence petit : une vraie discussion par jour, sans rien attendre.', 'Pars de la situation. « Tu connais ce café, il est bien ? » marche mieux qu’une phrase apprise.', 'Pose une question, écoute, rebondis sur la réponse. Parle moins vite.', 'Sois clair et simple : « J’ai aimé parler avec toi. On va boire un café cette semaine ? »', 'Si c’est non, ou si ça reste flou : « Pas de souci, bonne soirée », et tu pars. Tu n’insistes pas.', 'Va là où tu revois les mêmes personnes : sport, cours, association.'],
    e: ['Compter les rejets comme des notes sur ton visage.', 'Les vidéos et forums qui classent les gens ou disent que c’est foutu.', 'Te regarder dans le miroir pendant des heures.'],
    n: 'Si ton visage t’occupe la tête plus d’une heure par jour, ou t’empêche de sortir, parles-en à ton medico di base ou à un psy. C’est connu, et ça se soigne.' },
];

const FORMES = [
  { id: 'ovale', t: 'Ovale', c: 'Presque tout te va. Garde le front dégagé.', b: 'Barbe courte et régulière.', i: 'Vorrei una sfumatura media ai lati, più lunghi sopra, con la fronte scoperta.' },
  { id: 'rond', t: 'Rond', c: 'Côtés courts, hauteur sur le dessus : le visage s’allonge.', b: 'Barbe plus longue au menton que sur les joues.', i: 'Vorrei i lati corti con una sfumatura alta e volume sopra, per allungare il viso.' },
  { id: 'carre', t: 'Carré', c: 'Côtés courts, dessus texturé : ta mâchoire se voit déjà.', b: 'Barbe de quelques jours, contours nets.', i: 'Vorrei i lati corti e un taglio mosso e naturale sopra, non troppo geometrico.' },
  { id: 'long', t: 'Long', c: 'Garde un peu de matière sur les côtés, évite trop de hauteur.', b: 'Barbe plus fournie sur les joues, courte au menton.', i: 'Non troppo corti ai lati, sfumatura bassa e poco volume sopra, magari con un po’ di frangia.' },
  { id: 'triangle', t: 'Front large, menton fin', c: 'Longueur moyenne, mèches vers l’avant ou sur le côté.', b: 'Une barbe un peu fournie élargit le bas du visage.', i: 'Vorrei una lunghezza media, sfumatura bassa e i capelli portati in avanti o di lato.' },
];

const MYTHES = [
  ['faux', 'Les exercices du visage creusent les joues', 'Ils ne font pas fondre la graisse des joues. Elle suit celle du corps, et la forme des os fait le reste.'],
  ['danger', 'Arrêter de boire pour dégonfler', 'Tu risques un malaise, et ça ne règle rien. C’est le sel, l’alcool et le manque de sommeil qui retiennent l’eau.'],
  ['faux', 'Un beau visage est parfaitement symétrique', 'Tous les visages ont deux côtés un peu différents. Sur un selfie de près, l’objectif et la tête penchée en rajoutent.'],
  ['moyen', 'Le gua sha dessine la mâchoire', 'Il peut dégonfler pendant quelques heures. Il ne change ni l’os ni la graisse.'],
  ['faux', 'Le mewing refait la mâchoire', 'L’association américaine des orthodontistes dit qu’aucune preuve scientifique ne le montre. Forcer peut même faire mal à la mâchoire ou gêner les dents.'],
  ['danger', 'Taper sur les os du visage', 'Ça ne sculpte rien. Tu risques une fracture, des dents cassées ou un visage asymétrique.'],
  ['danger', 'Les crèmes pour éclaircir la peau', 'Certaines cachent de l’hydroquinone, du mercure ou de la cortisone. L’Europe interdit l’hydroquinone et le mercure dans les crèmes cosmétiques. Une peau foncée n’a pas besoin d’être éclaircie : on soigne les taches, pas le teint.'],
  ['vrai', 'La crème solaire évite les taches', 'Sans elle, les marques de boutons foncent et restent plus longtemps. Utile pour tous les teints.'],
  ['faux', 'Le chewing-gum dur donne une mâchoire carrée', 'Le muscle peut grossir et élargir le bas du visage, sans mieux dessiner la ligne. Les dentistes préviennent surtout des douleurs.'],
  ['vrai', 'Une barbe bien tracée change la mâchoire', 'C’est l’effet le plus rapide et le plus visible.'],
  ['faux', 'Une peau grasse n’a pas besoin de crème', 'Si tu la dessèches, elle s’irrite et supporte moins bien les traitements. Prends une texture légère, « non comedogenica ».'],
  ['moyen', 'Boire 3 litres d’eau donne une belle peau', 'Bois quand tu as soif. Au-delà, l’effet sur la peau n’est pas prouvé.'],
  ['moyen', 'Le lait et le sucre donnent des boutons', 'Il y a un lien chez certaines personnes, surtout avec beaucoup de sucre. Réduis pendant un mois et regarde, sans tout supprimer.'],
  ['danger', 'Prendre un traitement fort acheté en ligne', 'L’isotrétinoïne et les crèmes fortes demandent un médecin et un suivi. Jamais par un vendeur, un ami ou Telegram.'],
  ['faux', 'Le dentifrice sèche les boutons', 'Il irrite et peut laisser une marque pire que le bouton.'],
  ['faux', 'Raser fait pousser une barbe plus épaisse', 'Le poil coupé paraît plus dur au bout, c’est tout. La barbe dépend de l’âge et de la famille.'],
  ['vrai', 'Dormir rend le visage plus frais', 'Le manque de sommeil rend les cernes et les gonflements plus visibles.'],
];
const VERDICT = { vrai: 'Vero', faux: 'Falso', danger: 'Pericoloso', moyen: 'Vero a metà' };

const PRODUITS = [
  { id: 'p1', g: 'base', o: 'goccia', t: 'Nettoyant doux', i: 'Un detergente viso delicato, senza profumo', w: 'Un seul suffit, matin et soir.' },
  { id: 'p2', g: 'base', o: 'crema', t: 'Crème hydratante', i: 'Una crema idratante viso non comedogenica', w: 'Gel ou fluide si ta peau brille, plus riche si elle tire.' },
  { id: 'p3', g: 'base', o: 'sole', t: 'Crème solaire visage', i: 'Una crema solare viso SPF 50, non comedogenica', w: 'Chaque matin. Elle protège tous tes efforts.' },
  { id: 'p4', g: 'boutons', o: 'siero', t: 'Gel au peroxyde de benzoyle 5 %', i: 'Un gel al perossido di benzoile al 5%, senza ricetta', w: 'Lis la notice et dis au pharmacien si tu prends déjà un traitement. Arrête si ça brûle fort ou si ça gonfle.' },
  { id: 'p8', g: 'barbe', o: 'forbici', t: 'Tondeuse à barbe', i: 'Un regolabarba con più lunghezze', w: 'Pour le bas un peu plus long et la ligne du cou.' },
  { id: 'p9', g: 'rase', o: 'forbici', t: 'Gel de rasage', i: 'Un gel da barba per pelli sensibili', w: 'Il limite le feu du rasoir.' },
  { id: 'p5', g: 'plus', o: 'crema', t: 'Baume à lèvres', i: 'Un balsamo labbra con SPF, senza profumo', w: 'Une semaine suffit pour voir la différence.' },
  { id: 'p6', g: 'plus', o: 'denti', t: 'Fil dentaire', i: 'Il filo interdentale', w: 'Tous les soirs.' },
  { id: 'p7', g: 'plus', o: 'occhio', t: 'Pince et petits ciseaux', i: 'Una pinzetta e delle forbicine per sopracciglia', w: 'Pour les poils qui dépassent.' },
];

const CONSEILS = [
  'Change une seule chose à la fois. Sinon tu ne sauras jamais ce qui marche.', 'La crème solaire, c’est aussi l’hiver et les jours gris.', 'Pas les mains sur le visage aujourd’hui. Compte combien de fois tu te surprends.',
  'Nettoie l’écran de ton téléphone : il touche ta joue toute la journée.', 'Épaules basses, menton droit. Vérifie à chaque porte que tu passes.', 'Un bouton avant une soirée ? Compresse froide, puis tu n’y touches plus.',
  'Des vêtements à ta taille changent autant l’allure qu’une crème.', 'Regarde ta peau à la distance d’une personne, pas collé au miroir.', 'Un vrai sourire se voit dans les yeux. Pense à quelqu’un que tu aimes bien.',
  'Rince le shampoing avant de laver ton visage, pas après.', 'Compare avec la photo d’il y a un mois, pas avec hier.', 'Dis bonjour à une personne que tu ne connais pas. Juste bonjour.', 'Lave tes serviettes de visage deux fois par semaine.', 'Un jour raté n’annule rien. Reprends ce soir.',
];

const SOURCES = [
  ['Asymétrie du visage (Penn Medicine)', 'https://www.pennmedicine.org/conditions/facial-asymmetry'],
  ['Visage gonflé (Cleveland Clinic)', 'https://my.clevelandclinic.org/health/symptoms/facial-swelling'],
  ['Graisse des joues (Harvard Health)', 'https://www.health.harvard.edu/staying-healthy/buccal-fat-removal-what-to-know-about-cheek-reduction-surgery-and-nonsurgical-ways-to-lose-facial-fat'],
  ['Gua sha (Dermatology Times)', 'https://www.dermatologytimes.com/view/social-media-mythbusters-at-home-facial-gua-sha'],
  ['Tête en avant, exercices (PubMed)', 'https://pubmed.ncbi.nlm.nih.gov/35172275/'],
  ['Acné, soins sans ordonnance (Mayo Clinic)', 'https://www.mayoclinic.org/diseases-conditions/acne/in-depth/acne-treatments/art-20045814'],
  ['Acné, recommandations des dermatologues américains', 'https://www.aafp.org/pubs/afp/issues/2025/1100/practice-guidelines-acne-management.html'],
  ['Mewing (orthodontistes américains)', 'https://aaoinfo.org/whats-trending/is-mewing-bad-for-you/'],
  ['Chewing-gum dur (dentistes américains)', 'https://adanews.ada.org/huddles/experts-expose-legitimacy-of-facial-fitness-gum/'],
  ['Boutons de rasage (dermatologues américains)', 'https://www.aad.org/public/everyday-care/skin-care-basics/hair/razor-bump-remedies'],
  ['Cernes (Mayo Clinic)', 'https://www.mayoclinic.org/symptoms/dark-circles-under-eyes/basics/causes/sym-20050624'],
  ['Crèmes éclaircissantes (AIFA)', 'https://www.aifa.gov.it/-/le-creme-ad-azione-sbiancante-i-danni-derivanti-da-un-uso-improprio'],
];
