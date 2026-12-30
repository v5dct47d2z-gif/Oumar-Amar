// Contenu de Glow. Titres en italien, explications en français.
// Ne pas changer les identifiants (étapes, zones, produits) : ils servent à la sauvegarde.
const QUESTIONS = [
  { id: 'peau', q: 'Ta peau, en fin de journée ?', r: [['grasse', 'Elle brille partout'], ['mixte', 'Elle brille au front et au nez'], ['seche', 'Elle tire ou elle pèle'], ['normale', 'Rien de spécial']] },
  { id: 'boutons', q: 'Tu as des boutons ?', r: [['non', 'Non, ou très rarement'], ['peu', 'Quelques-uns'], ['fort', 'Beaucoup, ou gros et douloureux']] },
  { id: 'sensible', q: 'Ta peau rougit ou pique facilement ?', r: [['non', 'Non'], ['oui', 'Oui']] },
  { id: 'teint', q: 'Ton teint ?', d: 'Pour choisir la crème solaire et éviter les taches.', r: [['clair', 'Clair'], ['mat', 'Mat'], ['fonce', 'Foncé']] },
  { id: 'barbe', q: 'Ta barbe ?', r: [['non', 'Presque rien'], ['rase', 'Je rase tout'], ['courte', 'Je garde une barbe']] },
  { id: 'fil', q: 'Le fil dentaire ?', r: [['oui', 'Presque tous les jours'], ['non', 'Rarement ou jamais']] },
  { id: 'sommeil', q: 'Tu dors combien ?', r: [['peu', 'Moins de 6 h'], ['moyen', '6 à 7 h'], ['bien', '7 h ou plus']] },
];

// Points forts et zones à améliorer : seulement d’après les réponses, jamais une note. [zone, titre, pourquoi]
function bilan(p) {
  const f = [], a = [];
  p.boutons === 'non' ? f.push(['pelle', 'Pelle calma', 'Peu de boutons : il reste à la garder protégée.']) : a.push(['pelle', 'Brufoli', p.boutons === 'fort' ? 'Un médecin t’aidera plus vite qu’une crème.' : 'Un seul gel, bien utilisé, peut suffire.']);
  if (p.peau === 'grasse' || p.peau === 'mixte') a.push(['pelle', 'Lucidità', 'Ça brille : prends des textures légères, sans dessécher.']);
  if (p.peau === 'seche') a.push(['pelle', 'Pelle secca', 'Crème plus riche et moins de savon.']);
  p.sensible === 'oui' ? a.push(['pelle', 'Pelle sensibile', 'Sans parfum, un seul nouveau produit à la fois.']) : f.push(['pelle', 'Pelle resistente', 'Elle supporte bien les soins de base.']);
  p.barbe === 'courte' ? f.push(['mascella', 'Barba', 'Ton meilleur outil pour dessiner la mâchoire.']) : p.barbe === 'rase' ? a.push(['mascella', 'Rasatura', 'Un bon rasage évite boutons et rougeurs.']) : a.push(['mascella', 'Mascella', 'Sans barbe, joue sur la posture et la coupe.']);
  p.fil === 'oui' ? f.push(['denti', 'Denti curati', 'Le fil tous les jours, peu de gens le font.']) : a.push(['denti', 'Filo interdentale', 'Une minute par soir, meilleure haleine.']);
  p.sommeil === 'bien' ? f.push(['occhi', 'Riposo', 'Tu dors assez, ça se voit sous les yeux.']) : a.push(['occhi', 'Occhiaie e gonfiore', 'Dormir plus est ton gain le plus facile.']);
  return { f, a };
}

// La routine dépend des réponses. i = titre italien, d = comment faire
function routine(p) {
  const sec = p.peau === 'seche' || p.sensible === 'oui', gras = p.peau === 'grasse' || p.peau === 'mixte';
  const matin = [
    sec ? { id: 'm1', o: 'goccia', i: 'Sciacqua il viso', d: 'Eau tiède, sans savon : ta peau est sèche ou sensible. Sèche en tapotant.' }
        : { id: 'm1', o: 'goccia', i: 'Detergi il viso', d: 'Nettoyant doux, avec les doigts, 30 secondes, eau tiède. Sèche en tapotant.' },
    { id: 'm2', o: 'crema', i: 'Idrata la pelle', d: gras ? 'Une noisette, texture gel ou fluide. Même une peau qui brille en a besoin.' : 'Une noisette, sur peau encore un peu humide.' },
    { id: 'm3', o: 'sole', i: 'Crema solare SPF 50', d: 'Deux traits longs comme deux doigts, pour visage et cou. Remets-en toutes les 2 heures si tu restes dehors.' + (p.teint === 'fonce' ? ' Prends une version invisible, sans traces blanches.' : '') },
    { id: 'm4', o: 'denti', i: 'Denti e labbra', d: '2 minutes de brosse, puis un baume à lèvres avec SPF.' },
  ];
  if (p.barbe === 'courte') matin.push({ id: 'm5', o: 'forbici', i: 'Pettina barba e sopracciglia', d: '20 secondes. Coupe seulement les poils qui dépassent.' });
  const soir = [{ id: 's1', o: 'goccia', i: 'Detergi il viso', d: 'Nettoyant doux, 30 à 60 secondes. Il enlève la crème solaire, le gras et la pollution.' }];
  if (p.boutons !== 'non') soir.push({ id: 's2', o: 'siero', i: 'Gel anti-brufoli', d: 'Peroxyde de benzoyle, couche fine sur les zones à boutons, peau bien sèche. Un soir sur trois au début, puis un sur deux, puis chaque soir si ça ne brûle pas. Coche aussi les soirs de pause. Il décolore les serviettes et les taies.' });
  soir.push(
    { id: 's3', o: 'crema', i: 'Idrata la pelle', d: p.boutons !== 'non' ? 'Par-dessus le gel, une fois sec. Elle limite les irritations.' : 'La même que le matin. Pas besoin d’une crème de nuit.' },
    { id: 's4', o: 'denti', i: 'Spazzolino e filo', d: '2 minutes de brosse, puis le fil entre les dents.' },
    { id: 's5', o: 'luna', i: p.sommeil === 'bien' ? 'A letto alla stessa ora' : 'Posa il telefono e dormi', d: p.sommeil === 'bien' ? 'Tu dors déjà bien : garde ce rythme.' : 'Vise 7 à 9 heures. Avance ton coucher de 15 minutes par semaine.' });
  const semaine = [
    { id: 'w1', o: 'luna', i: 'Cambia la federa', d: 'La taie d’oreiller garde le gras et la sueur.' },
    { id: 'w2', o: 'occhio', i: 'Pulisci le sopracciglia', d: 'Seulement entre les deux et les poils loin sous la ligne.' },
    p.barbe === 'courte' ? { id: 'w3', o: 'forbici', i: 'Contorni della barba', d: 'Ligne du cou : environ deux doigts au-dessus de la pomme d’Adam.' }
      : p.barbe === 'rase' ? { id: 'w3', o: 'forbici', i: 'Rasatura pulita', d: 'Après la douche, dans le sens du poil, avec un gel. Jamais sur une peau irritée.' }
      : { id: 'w3', o: 'forbici', i: 'Peli del naso', d: 'Coupe ceux qui dépassent, avec des ciseaux à bouts ronds. Ne les arrache pas.' },
    { id: 'w4', o: 'foto', i: 'Foto della pelle', d: 'Même endroit, même lumière. Garde-la dans ton téléphone, l’appli ne la voit pas.' },
  ];
  return { matin, soir, semaine };
}

// v = ce qu’il faut savoir, f = à faire, e = à éviter, q = quand voir le résultat
const ZONES = [
  { id: 'pelle', t: 'Pelle', q: 'Résultat en 6 à 8 semaines', v: 'C’est la zone où tu peux le plus changer. Le glow, c’est une peau calme, hydratée et protégée du soleil. Trois produits suffisent.',
    f: ['Nettoie doucement, matin et soir au maximum. Lave-toi aussi après le sport.', 'Hydrate chaque jour, même si ta peau brille.', 'Mets un SPF 50 chaque matin. Le soleil fonce les taches laissées par les boutons.', 'Teste un seul nouveau produit à la fois, pendant deux semaines.', 'Boutons légers : gel au peroxyde de benzoyle. Attends 2 à 3 mois avant de juger.', 'Gros boutons douloureux ou cicatrices : va voir le medico di base ou un dermatologue. Il existe des traitements qui marchent vraiment.'],
    e: ['Percer les boutons : c’est comme ça qu’arrivent les taches et les cicatrices.', 'Gommage à grains, citron, dentifrice, alcool.', 'Cinq sérums en même temps : ta peau s’irrite et tu ne sais plus lequel marche.'] },
  { id: 'mascella', t: 'Mascella', q: 'Barbe : tout de suite. Le reste : 1 à 3 mois', v: 'La largeur de ta mâchoire et la place du maxillaire, c’est de l’os. Aucun exercice ne les change chez un adulte. Mais on voit aussi la barbe, le gonflement, la graisse et la posture. Là, tu peux agir.',
    f: ['Garde le bas de la barbe un peu plus long que les joues. Ça crée un angle.', 'Ligne du cou nette, environ deux doigts au-dessus de la pomme d’Adam. Pas sur l’os de la mâchoire, sinon le dessous paraît plus épais.', 'Tiens la tête au-dessus des épaules, pas en avant sur le téléphone.', 'Moins gonflé le matin : dors assez, évite l’alcool et les repas très salés tard le soir.', 'Muscle le dos et les épaules, 2 à 3 fois par semaine. Ta posture et ta silhouette changent.', 'Si tu as du poids à perdre, vas-y doucement. Si tu es déjà mince, ne te prive pas : un visage creusé fait fatigué.', 'Dents qui se ferment mal ou mâchoire décalée : un orthodontiste peut regarder.'],
    e: ['Taper sur l’os (« bone smashing ») : risque de fracture et de dégâts pour rien.', 'Chewing-gum très dur et appareils à mordre : au mieux le bas du visage s’élargit, au pire tu as mal à la mâchoire.', 'Ne plus boire ou ne plus manger avant une photo.'] },
  { id: 'sopracciglia', t: 'Sopracciglia', q: 'Résultat tout de suite', v: 'Ils encadrent le regard. Le but : qu’on voie des sourcils soignés, pas des sourcils épilés.',
    f: ['Peigne-les vers le haut et coupe seulement les poils qui dépassent.', 'À la pince, enlève les poils entre les deux sourcils et ceux loin sous la ligne.', 'Fais-le après la douche, devant une fenêtre. Recule-toi tous les trois poils.', 'Première fois : demande au barbier de les nettoyer, pas de les dessiner.'],
    e: ['Toucher la ligne du dessus.', 'Les affiner : ça peut mettre des mois à repousser.', 'Le rasoir, sans avoir l’habitude.'] },
  { id: 'occhi', t: 'Occhi', q: 'Fatigue : 1 à 2 semaines', v: 'Les cernes viennent souvent de la famille, de la forme de l’œil ou des frottements. Le manque de sommeil les rend plus visibles. La forme de tes yeux ne change pas avec des exercices.',
    f: ['Dors 7 à 9 heures, la tête un peu surélevée si tu te réveilles gonflé.', 'Matin gonflé : une compresse froide 5 à 10 minutes, jamais de glace directement sur la peau.', 'Ne te frotte pas les yeux. S’ils grattent souvent, parle d’allergie au médecin.', 'Crème solaire autour des yeux aussi, et lunettes de soleil.', 'Pour une photo : place-toi face à la lumière, pas dessous.'],
    e: ['Tirer sur les yeux ou les scotcher pour changer leur forme.', 'Les gouttes pour « blanchir » les yeux tous les jours : la rougeur peut revenir plus forte.', 'Les gouttes qui promettent de changer la couleur des yeux.'] },
  { id: 'naso', t: 'Naso', q: 'Pores : 4 à 8 semaines', v: 'Aucun massage ni pince ne change sa forme. Mais une peau nette et une bonne coupe déplacent l’attention. Et un nez marqué donne du caractère.',
    f: ['Points noirs : une lotion à l’acide salicylique, 2 ou 3 soirs par semaine, pas le même soir que le gel anti-boutons.', 'Les petits points gris réguliers sont souvent des pores normaux. Ils reviennent toujours.', 'Du volume sur le dessus des cheveux équilibre un nez fort.', 'Photo : recule le téléphone et zoome un peu. De très près, l’objectif grossit le nez.', 'Tu respires mal par le nez ? Vois un ORL, ça se soigne.'],
    e: ['Appuyer fort pour vider les pores.', 'Les patchs toutes les semaines : la peau s’irrite et tout revient.', 'Les pinces à nez vendues sur TikTok.'] },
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
  ['Acné, soins sans ordonnance (Mayo Clinic)', 'https://www.mayoclinic.org/diseases-conditions/acne/in-depth/acne-treatments/art-20045814'],
  ['Acné, recommandations des dermatologues américains', 'https://www.aafp.org/pubs/afp/issues/2025/1100/practice-guidelines-acne-management.html'],
  ['Mewing (orthodontistes américains)', 'https://aaoinfo.org/whats-trending/is-mewing-bad-for-you/'],
  ['Chewing-gum dur (dentistes américains)', 'https://adanews.ada.org/huddles/experts-expose-legitimacy-of-facial-fitness-gum/'],
  ['Boutons de rasage (dermatologues américains)', 'https://www.aad.org/public/everyday-care/skin-care-basics/hair/razor-bump-remedies'],
  ['Cernes (Mayo Clinic)', 'https://www.mayoclinic.org/symptoms/dark-circles-under-eyes/basics/causes/sym-20050624'],
  ['Crèmes éclaircissantes (AIFA)', 'https://www.aifa.gov.it/-/le-creme-ad-azione-sbiancante-i-danni-derivanti-da-un-uso-improprio'],
];
