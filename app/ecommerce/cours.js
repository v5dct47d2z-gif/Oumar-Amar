// Les cours. n = niveau (1 débutant, 2 intermédiaire, 3 avancé), t = titre, m = minutes,
// b = texte, e = exemple, a = exercice, q = [question, [réponses], bonne réponse, explication]
const NIVEAUX = [
  { n: 1, t: 'Débutant', d: 'Comprendre, choisir un produit, compter juste.' },
  { n: 2, t: 'Intermédiaire', d: 'Ouvrir ta boutique et faire tes premières ventes.' },
  { n: 3, t: 'Avancé', d: 'Pub, chiffres, clients fidèles, grandir sans couler.' }
];
const COURS = [
{ id: 'd1', n: 1, t: 'Le e-commerce, c’est quoi', m: 4,
  b: `<p>Le e-commerce, c’est vendre sur internet. Tu trouves un produit, tu le montres, quelqu’un paie, tu l’envoies. C’est tout. Le reste, c’est faire ces quatre choses mieux que les autres.</p>
<h3>Le trajet d’une vente</h3>
<ul><li><b>Le produit</b> : tu l’as déjà, tu l’achètes, ou un fournisseur l’envoie pour toi.</li><li><b>La vitrine</b> : une annonce sur Vinted ou Subito, une boutique à toi, TikTok.</li><li><b>Le client</b> : il te trouve par la recherche, par une vidéo ou par une pub.</li><li><b>L’argent</b> : il paie, tu retires tes coûts, et ce qui reste est à toi.</li></ul>
<h3>Chiffre d’affaires ou bénéfice</h3>
<p>Le <b>chiffre d’affaires</b>, c’est tout l’argent qui rentre. Le <b>bénéfice</b>, c’est ce qui reste après tous les coûts. Sur internet, beaucoup montrent leur chiffre d’affaires pour impressionner. Toi, regarde seulement le bénéfice.</p>
<p>Personne ne peut te garantir que tu vas gagner. Beaucoup de débutants perdent de l’argent parce qu’ils dépensent en pub ou en stock avant d’avoir vendu quoi que ce soit. Ici, on fait l’inverse : vendre d’abord, dépenser après.</p>`,
  e: 'Quelqu’un dit « j’ai fait 10 000 € ce mois-ci ». Ses produits lui ont coûté 4 000 €, la pub 5 000 €, la livraison 1 200 €. En vrai, il a perdu 200 €.',
  a: 'Prends un objet que tu as acheté en ligne. Écris les quatre étapes de son trajet : qui l’a fabriqué, où tu l’as vu, comment tu as payé, qui l’a livré.',
  q: [['Tu vends pour 500 € et tout t’a coûté 430 €. Ton bénéfice ?', ['500 €', '70 €', '430 €'], 1, 'Le bénéfice, c’est ce qui rentre moins ce qui sort : 500 − 430 = 70 €.'],
      ['Par quoi un débutant doit commencer ?', ['Payer de la pub', 'Acheter 200 pièces', 'Vendre un premier objet'], 2, 'Une première vente t’apprend plus que tout le reste, et elle ne coûte presque rien.']] },
{ id: 'd2', n: 1, t: 'Les façons de vendre', m: 6,
  b: `<p>Il y a plusieurs chemins. Ils ne demandent pas le même argent ni le même risque.</p>
<ul><li><b>Vendre d’occasion</b> : tes affaires, puis celles de ta famille. Presque 0 € au départ. Le meilleur entraînement.</li>
<li><b>Vendre pour un artisan (conto vendita)</b> : il te confie ses produits, tu le paies seulement quand c’est vendu. Pas de stock à acheter.</li>
<li><b>Acheter puis revendre</b> : tu achètes en gros, tu revends à l’unité. Bonne marge, mais ton argent est bloqué dans le stock.</li>
<li><b>Impression à la demande</b> : tu crées un dessin, une entreprise l’imprime sur un t-shirt et l’envoie quand tu vends. Pas de stock, mais marge plus petite.</li>
<li><b>Dropshipping</b> : le fournisseur envoie direct au client. Pas de stock, mais marge faible, beaucoup de concurrence, et c’est toi le responsable si le colis arrive en retard ou cassé.</li></ul>
<h3>Lequel choisir</h3>
<p>Commence par l’occasion : tu apprends les photos, les prix, les messages et les envois sans risque. Ensuite, teste un produit en petite quantité. Le dropshipping n’est pas une arnaque, mais ce n’est pas de l’argent facile, même si beaucoup de vidéos le disent.</p>`,
  e: 'Avec 50 €, l’occasion te laisse acheter des enveloppes et vendre 10 objets que tu as déjà. En dropshipping, les mêmes 50 € partent souvent en deux jours de pub, sans vente.',
  a: 'Écris combien tu peux mettre sans que ça te gêne si tu perds tout. C’est ton budget maximum. Ne le dépasse pas.',
  q: [['En dropshipping, le colis arrive cassé. Qui doit régler ça avec le client ?', ['Le fournisseur', 'Toi', 'Personne'], 1, 'Le client a acheté chez toi. Tu le rembourses, puis tu t’arranges avec ton fournisseur.'],
      ['Le « conto vendita », c’est…', ['payer l’artisan après la vente', 'acheter tout le stock d’avance', 'un compte en banque'], 0, 'Tu ne paies que ce qui est vendu. Mets quand même l’accord par écrit.']] },
{ id: 'd3', n: 1, t: 'Choisir un bon produit', m: 6,
  b: `<p>Un bon produit pour débuter est surtout un produit qui ne te crée pas de problèmes.</p>
<h3>Ce qu’il faut chercher</h3>
<ul><li><b>Petit, léger, solide</b> : la livraison coûte moins cher et rien ne casse.</li><li><b>Prix de vente entre 15 et 50 €</b> environ : assez pour payer la livraison, pas trop pour qu’on achète sans réfléchir longtemps.</li><li><b>Tu le revends au moins trois fois ton prix d’achat</b>. Avec moins, les frais mangent tout.</li><li><b>Il règle un problème</b> ou il plaît à des passionnés : pêche, moto, chiens, plantes.</li><li><b>Il se montre en vidéo</b> : on comprend en trois secondes à quoi il sert.</li></ul>
<h3>Ce qu’il faut éviter au début</h3>
<ul><li>Les <b>marques</b> et tout ce qui les imite : c’est de la contrefaçon, même si le fournisseur dit que non.</li><li>Les <b>cosmétiques, compléments alimentaires, produits pour bébé et jouets</b> : règles de sécurité strictes.</li><li>L’<b>électronique</b> sans marque CE et les batteries.</li><li>Les <b>chaussures et vêtements ajustés</b> : beaucoup de retours à cause des tailles.</li></ul>`,
  e: 'Une lampe en verre à 20 € : lourde, fragile, retours chers. Un organisateur de câbles à 16 € : 80 grammes, incassable, tient dans une enveloppe. Le deuxième est moins « beau » mais plus facile à gagner.',
  a: 'Va dans Outils, puis Idées de produits. Note trois idées avec les 8 questions. Garde seulement la meilleure.',
  q: [['Le produit coûte 10 €. À quel prix minimum le vendre pour être à l’aise ?', ['12 €', '18 €', '30 €'], 2, 'Règle simple : trois fois le prix d’achat. Tu paies avec ça la livraison, les frais, les retours et ton travail.'],
      ['Un fournisseur propose des baskets « style Nike » avec le logo.', ['Bonne affaire', 'Interdit, je refuse', 'Je les vends moins cher'], 1, 'C’est de la contrefaçon. Tu risques la saisie, une amende et des poursuites.']] },
{ id: 'd4', n: 1, t: 'Vérifier que des gens l’achètent', m: 5,
  b: `<p>L’erreur la plus chère : acheter un stock parce que <em>toi</em> tu trouves ça bien. Avant de dépenser, cherche des preuves.</p>
<h3>Quatre vérifications gratuites</h3>
<ul><li><b>eBay</b> : cherche le produit, puis filtre sur les objets vendus. Tu vois les vrais prix payés.</li><li><b>Amazon</b> : regarde le nombre d’avis et surtout les avis à 2 et 3 étoiles. Ils te disent ce qui manque au produit.</li><li><b>Google Trends</b> : est-ce que les recherches montent, baissent, ou n’existent qu’en décembre ?</li><li><b>TikTok</b> : cherche le nom du produit en italien. Lis les commentaires : « dove si compra? » est un très bon signe.</li></ul>
<h3>Lire les résultats</h3>
<p>Zéro concurrent, ce n’est pas forcément une chance : souvent, personne n’en veut. Des centaines de vendeurs au même prix, c’est dur aussi. Cherche entre les deux, et trouve ce que tu peux faire mieux : photos, explication en italien, livraison rapide, lot de deux.</p>`,
  e: 'Tu vois un porte-gourde pour vélo. 40 vendus sur eBay entre 14 et 19 €, et les avis Amazon répètent « la vis rouille ». Tu cherches un modèle avec une vis inox et tu l’écris en premier dans ton annonce.',
  a: 'Pour ton idée, écris trois prix d’objets vraiment vendus et une plainte qui revient dans les avis.',
  q: [['Quel est le meilleur indice qu’un produit se vend ?', ['Tes amis disent que c’est cool', 'Des objets déjà vendus à ce prix', 'Le fournisseur dit que c’est un best-seller'], 1, 'Une vente réelle vaut mieux qu’un avis. Le fournisseur, lui, veut te vendre son stock.'],
      ['Les avis à 2-3 étoiles servent à…', ['savoir quoi améliorer', 'rien', 'copier le texte'], 0, 'Ils disent exactement ce que les clients n’aiment pas chez les autres.']] },
{ id: 'd5', n: 1, t: 'Trouver un fournisseur', m: 6,
  b: `<p>Un <b>fournisseur</b> te vend le produit moins cher que le prix du magasin. En italien : <b>fornitore</b>. Celui qui vend en gros s’appelle <b>grossista</b>.</p>
<h3>Dans quel ordre chercher</h3>
<ul><li><b>D’abord près de toi</b> : artisans, petits fabricants, grossistes. Tu vois le produit, tu parles à quelqu’un.</li><li><b>Ensuite en Europe</b> : pas de douane, livraison en quelques jours, règles connues.</li><li><b>La Chine en dernier</b> : prix plus bas, mais délais, douane, qualité variable et responsabilité plus lourde pour toi.</li></ul>
<h3>Les cinq questions à poser</h3>
<ul><li>Quel est le prix à l’unité, et à partir de combien de pièces ?</li><li>La TVA (IVA) est comprise ou pas ?</li><li>Je peux acheter un échantillon ?</li><li>Quel délai et quel prix pour la livraison ?</li><li>Que se passe-t-il si une pièce est cassée ?</li></ul>
<p>La plupart des grossistes demandent une <b>partita IVA</b>. Sans elle, commence avec l’occasion, les artisans et les petites quantités.</p>
<p>Règle absolue : <b>toujours un échantillon avant une commande</b>. Même si le site est connu, même si le vendeur est gentil.</p>`,
  e: 'Un vendeur te propose 1,20 € pièce, minimum 500 pièces, donc 600 €. Un autre te vend 20 pièces à 2,50 €, donc 50 €. Le premier est « moins cher », mais si ça ne se vend pas, tu perds 600 € au lieu de 50.',
  a: 'Ouvre l’onglet Grossistes, copie le premier message en italien et envoie-le à deux fournisseurs.',
  q: [['Première commande chez un nouveau fournisseur : tu prends…', ['un échantillon', '100 pièces', 'le lot le moins cher à l’unité'], 0, 'L’échantillon te coûte quelques euros et peut t’éviter d’en perdre des centaines.'],
      ['Le prix du fournisseur est « + IVA ». Ça veut dire…', ['la TVA est comprise', 'il faut ajouter 22 % en général', 'c’est gratuit'], 1, 'Un produit à 10 € + IVA te coûte 12,20 € avec la TVA normale à 22 %.']] },
{ id: 'd6', n: 1, t: 'Calculer ce qu’il te reste', m: 6,
  b: `<p>C’est la leçon la plus importante. Si tu ne sais pas ce qu’il te reste sur une vente, tu peux vendre beaucoup et perdre de l’argent sans le voir.</p>
<h3>Tout ce qu’il faut enlever</h3>
<ul><li>Le prix du produit, <b>avec</b> l’IVA et la livraison jusqu’à chez toi.</li><li>L’emballage : enveloppe, scotch, étiquette.</li><li>La livraison au client, si c’est toi qui la paies.</li><li>Les frais de paiement et de la plateforme.</li><li>La pub, divisée par le nombre de ventes.</li><li>Les retours : compte qu’une partie des colis revient.</li></ul>
<h3>Et après</h3>
<p>Il faut encore penser aux abonnements du mois, aux impôts et aux cotisations. C’est pour ça qu’on vise au moins <b>30 % du prix de vente</b> qui reste sur chaque commande, avant la pub.</p>`,
  e: 'Tu vends 25 €, livraison offerte. Produit 7 €, emballage 0,60 €, livraison 5,50 €, frais de carte 0,83 €. Il te reste environ 11 €. Si tu dépenses 12 € de pub pour avoir ce client, tu as perdu de l’argent en vendant.',
  a: 'Ouvre Outils, puis Calculateur. Mets les chiffres de ton idée. Change le prix de vente jusqu’à ce qu’il reste au moins 30 %.',
  q: [['Vente 20 €, produit 6 €, livraison 6 €, emballage 1 €, frais 1 €. Il reste ?', ['14 €', '8 €', '6 €'], 2, '20 − 6 − 6 − 1 − 1 = 6 €. Soit 30 % du prix.'],
      ['« Livraison gratuite » veut dire que…', ['personne ne la paie', 'c’est toi qui la paies', 'le livreur travaille gratuitement'], 1, 'Elle doit être dans ton prix de vente. Sinon, elle sort de ta poche.']] },
{ id: 'd7', n: 1, t: 'Photos et annonce qui vendent', m: 5,
  b: `<p>En ligne, on ne peut pas toucher. Les photos et le texte font tout le travail.</p>
<h3>Les photos avec ton téléphone</h3>
<ul><li>Près d’une fenêtre, le jour, sans flash. Nettoie l’objectif avant.</li><li>Fond simple : un mur clair, un drap, une table propre.</li><li>Cinq photos : l’objet entier, le dos, un détail, l’objet dans une main pour la taille, et les défauts.</li><li>La première photo compte le plus : objet entier, bien centré.</li></ul>
<h3>Le texte</h3>
<ul><li><b>Titre</b> : ce que c’est, la marque, la taille, la couleur, l’état. Ce sont les mots que les gens tapent.</li><li><b>Description</b> : trois lignes. À quoi ça sert, l’état réel, les mesures.</li><li><b>Un défaut montré</b> évite un remboursement plus tard, et rend le reste plus crédible.</li></ul>
<p>Ne prends jamais les photos d’un autre vendeur. C’est interdit, et l’acheteur te réclamera l’objet de la photo.</p>`,
  e: 'Mauvais titre : « Giacca bella ». Bon titre : « Giacca di jeans Levi’s uomo, taglia M, blu, ottimo stato ».',
  a: 'Prends un objet chez toi et fais les cinq photos maintenant. Écris le titre avec ce modèle : objet, marque, pour qui, taille, couleur, état.',
  q: [['Il y a une petite tache. Tu fais quoi ?', ['Je la cache', 'Je la montre en photo', 'J’attends qu’on demande'], 1, 'L’acheteur sait à quoi s’attendre, et il ne peut pas te reprocher de l’avoir caché.'],
      ['Meilleure lumière pour une photo ?', ['Flash le soir', 'Fenêtre en journée', 'Lampe du salon'], 1, 'La lumière du jour donne les vraies couleurs, gratuitement.']] },
{ id: 'd8', n: 1, t: 'Prix, négociation, messages', m: 5,
  b: `<p>Sur Vinted et Subito, on va toujours te demander moins. C’est normal, prépare-toi.</p>
<ul><li>Mets ton prix <b>10 à 15 % au-dessus</b> de ce que tu veux vraiment.</li><li>Décide ton <b>prix minimum avant</b> de publier. Tu ne descends jamais plus bas, même si la personne insiste.</li><li>Réponds vite. Celui qui répond en premier vend souvent en premier.</li><li>Reste poli et court. Un acheteur désagréable avant l’achat sera pire après.</li><li>Propose un <b>lot</b> : deux objets, un seul envoi, petit rabais. Tout le monde y gagne.</li></ul>
<h3>Après la vente</h3>
<p>Envoie le jour même ou le lendemain. Prends une photo de l’objet, du colis fermé et du reçu. Garde ces photos jusqu’à ce que l’argent soit vraiment à toi.</p>
<p>Et surtout : <b>reste dans l’appli</b>. Toute personne qui veut continuer ailleurs ou payer autrement est suspecte.</p>`,
  e: 'Tu veux 20 €, tu affiches 23 €. On te propose 15 €. Tu réponds : « Ciao! A 15 non riesco, ma a 20 te la spedisco oggi. » Tu donnes un prix et une raison d’acheter maintenant.',
  a: 'Pour chaque objet à vendre, écris deux prix : le prix affiché et le prix minimum.',
  q: [['L’acheteur veut payer « direttamente, senza app » pour éviter les frais.', ['D’accord', 'Non, je reste dans l’appli', 'Je lui donne mon IBAN'], 1, 'Hors de l’appli, plus de protection. C’est le début de la plupart des arnaques.'],
      ['Quand décider ton prix minimum ?', ['Avant de publier', 'Pendant la discussion', 'Jamais'], 0, 'Dans la discussion, on se laisse vite entraîner trop bas.']] },
{ id: 'd9', n: 1, t: 'Les règles de base en Italie', m: 6,
  b: `<p>Ici, tu as l’idée générale. Pour ton cas, demande à un <b>commercialista</b> (expert-comptable) ou à un CAF. Une première discussion évite de grosses erreurs.</p>
<h3>Vendre tes affaires</h3>
<p>Vendre tes objets personnels usés, moins cher que tu les as payés, ce n’est pas un commerce. En général, pas d’impôt et pas de partita IVA.</p>
<h3>Acheter pour revendre</h3>
<p>Là, tu cherches à gagner de l’argent. Si c’est <b>régulier et organisé</b>, il faut une <b>partita IVA</b>, même pour de petites sommes. Une boutique en ligne ouverte toute l’année compte comme régulière. Il n’y a pas de « 5 000 € gratuits » pour le commerce : c’est une confusion qu’on lit souvent.</p>
<h3>Ce que voit le fisc</h3>
<p>Une plateforme comme Vinted transmet tes ventes au fisc si, dans l’année, tu fais <b>30 ventes ou plus</b>, ou si tu encaisses <b>plus de 2 000 €</b>. Ça ne veut pas dire que tu dois payer. Ça veut dire que tu dois pouvoir expliquer.</p>
<h3>Ce que coûte une partita IVA</h3>
<ul><li>Régime <b>forfettario</b> : jusqu’à 85 000 € par an en 2026. Pour le commerce, l’impôt se calcule sur 40 % de ce que tu encaisses, à 15 %, ou 5 % les cinq premières années si tu remplis les conditions.</li><li><b>INPS commercianti</b> : environ 4 612 € par an en 2026, <b>même si tu ne vends presque rien</b>. En forfettario, tu peux demander 35 % de réduction. Il y a des exceptions, par exemple avec un emploi à temps plein : demande.</li></ul>
<p>C’est pour ça qu’on teste d’abord, et qu’on ouvre quand les ventes le justifient. Si tu as moins de 18 ans, fais-le avec un parent.</p>`,
  e: 'Tu vides ton armoire : 12 vêtements, 180 € au total. Pas de souci. Tu achètes 50 gourdes pour les revendre chaque semaine : c’est un commerce, il faut voir un commercialista avant.',
  a: 'Prépare trois questions pour un commercialista : combien coûte l’ouverture, combien par an, et est-ce que je paie l’INPS dans ma situation ?',
  q: [['Tu dépasses 30 ventes de tes vieux vêtements sur Vinted. Il se passe quoi ?', ['Je paie une amende', 'Vinted transmet mes ventes au fisc', 'Mon compte ferme'], 1, 'C’est une information, pas une taxe automatique. Garde une trace de ce que tu vends.'],
      ['L’INPS commercianti se paie…', ['seulement si je gagne beaucoup', 'même avec très peu de ventes', 'jamais en forfettario'], 1, 'Il y a un minimum fixe chaque année. C’est le coût que les débutants oublient.']] },

{ id: 'i1', n: 2, t: 'Marketplace ou ta boutique', m: 5,
  b: `<p>Une <b>marketplace</b> (Vinted, eBay, Amazon, Etsy, TikTok Shop), c’est un marché : les clients sont déjà là, mais tu paies une commission et tu suis leurs règles. Une <b>boutique à toi</b> (Shopify, WooCommerce), c’est ton magasin : tu décides de tout, mais personne ne passe devant si tu n’amènes pas les gens.</p>
<h3>Ce que ça coûte</h3>
<ul><li><b>Vinted</b> : rien pour le vendeur particulier. L’acheteur paie la protection, environ 0,70 € plus 5 %.</li><li><b>eBay</b> : plus de commission de vente pour les particuliers. Pour les professionnels, il y a des frais.</li><li><b>TikTok Shop</b> : partita IVA obligatoire. Commission d’environ 9 %, à vérifier dans le Seller Center.</li><li><b>Shopify Basic</b> : environ 32 € par mois, ou 24 € par mois payé à l’année, plus environ 2,1 % + 0,30 € par paiement carte (prix vus en septembre 2026).</li></ul>
<h3>Le bon ordre</h3>
<p>Commence sur une marketplace pour prouver que le produit se vend. Ouvre ta boutique ensuite, pour garder plus de marge et avoir tes propres clients.</p>`,
  e: 'Vente à 30 €. TikTok Shop prend environ 2,70 €. Sur Shopify, le paiement prend 0,93 €, mais il faut ajouter les 32 € du mois : avec 10 ventes, ça fait 3,20 € de plus par vente. La boutique devient intéressante quand tu vends plus.',
  a: 'Choisis UN endroit pour vendre ton produit pendant 30 jours. Un seul. Écris pourquoi.',
  q: [['Tu n’as jamais vendu. Tu ouvres quoi en premier ?', ['Une boutique Shopify', 'Une annonce sur une marketplace', 'Les deux avec de la pub'], 1, 'Les clients y sont déjà, et tu ne paies pas d’abonnement pour apprendre.'],
      ['TikTok Shop en Italie est ouvert…', ['à tout le monde', 'aux vendeurs avec partita IVA', 'aux mineurs'], 1, 'Il faut être vendeur professionnel, même avec un petit chiffre d’affaires.']] },
{ id: 'i2', n: 2, t: 'Créer ta boutique pas à pas', m: 7,
  b: `<p>Une boutique simple se fait en un week-end. Pas besoin de coder. Ne passe pas trois semaines sur le logo : personne n’achète un logo.</p>
<h3>Dans l’ordre</h3>
<ul><li><b>Nom</b> : court, facile à dire en italien. Vérifie qu’il est libre sur Instagram, TikTok, en .it ou .com, et que ce n’est pas une marque déposée (site TMview).</li>
<li><b>Essai gratuit</b> : prépare tout pendant l’essai, avant de payer.</li>
<li><b>Thème gratuit</b> : prends-en un simple. Une couleur, une police, beaucoup de blanc.</li>
<li><b>Produits</b> : un à cinq, pas cinquante. Mieux vaut une page excellente que vingt pages vides.</li>
<li><b>Pages</b> : accueil, produit, contact, livraison, retours, confidentialité, conditions de vente.</li>
<li><b>Paiement et livraison</b> : active la carte et PayPal, règle les tarifs.</li>
<li><b>Test</b> : passe une vraie commande toi-même, sur ton téléphone, du début à la fin.</li></ul>
<p>Fais tester par trois personnes qui ne connaissent pas ton projet. Ne dis rien, regarde où elles bloquent.</p>`,
  e: 'Un débutant met 40 produits copiés chez un fournisseur, textes traduits mal. Un autre met 1 produit, 6 photos à lui et une vidéo de 15 secondes. Le deuxième inspire confiance.',
  a: 'Note cinq noms possibles. Vérifie chacun sur Instagram, TikTok et TMview. Garde le premier qui est libre partout.',
  q: [['Combien de produits pour ouvrir ?', ['1 à 5', '50', '200'], 0, 'Tu peux soigner chaque page et comprendre ce qui marche.'],
      ['Que faire avant de dire à tout le monde que c’est ouvert ?', ['Commander toi-même sur ton téléphone', 'Payer un influenceur', 'Changer le logo'], 0, 'La plupart des clients achètent au téléphone. Si le paiement bloque, tu perds tout.']] },
{ id: 'i3', n: 2, t: 'Une page produit qui vend', m: 6,
  b: `<p>Le client se pose toujours les mêmes questions. Ta page doit y répondre dans l’ordre.</p>
<ul><li><b>C’est quoi ?</b> Un titre clair et une photo nette.</li><li><b>Ça m’apporte quoi ?</b> Une phrase sur le résultat, pas sur la matière.</li><li><b>Ça marche vraiment ?</b> Une courte vidéo du produit utilisé, de vrais avis.</li><li><b>Combien au total ?</b> Prix et livraison visibles tout de suite.</li><li><b>Quand je le reçois ?</b> « Consegna in 2-4 giorni ».</li><li><b>Et si ça ne me va pas ?</b> Retour expliqué en une ligne.</li></ul>
<h3>Caractéristique et bénéfice</h3>
<p>« Acier inoxydable » est une caractéristique. « Ne rouille pas, même s’il reste dehors » est un bénéfice. Écris le bénéfice d’abord.</p>
<h3>Ce qui est interdit</h3>
<p>Faux avis, faux compte à rebours, faux « il en reste 2 », faux prix barré. En Italie, un prix barré doit être le prix le plus bas des 30 derniers jours. L’AGCM peut mettre des amendes, et les clients le sentent.</p>`,
  e: 'Avant : « Borraccia acciaio 500 ml BPA free ». Après : « Acqua fredda anche dopo una giornata al sole. Borraccia in acciaio da 500 ml, entra nella tasca dello zaino. »',
  a: 'Écris trois bénéfices de ton produit avec ce modèle : « … così tu … ».',
  q: [['Quel texte est un bénéfice ?', ['Poids : 80 grammes', 'Tu l’oublies dans ta poche', 'Matière : ABS'], 1, 'Il dit ce que ça change pour le client.'],
      ['Un compte à rebours qui recommence à chaque visite, c’est…', ['malin', 'une tromperie interdite', 'obligatoire'], 1, 'C’est une pratique commerciale trompeuse.']] },
{ id: 'i4', n: 2, t: 'Se faire payer en sécurité', m: 5,
  b: `<p>En Italie, propose au moins la <b>carte</b> et <b>PayPal</b>. Beaucoup de gens utilisent aussi <b>Postepay</b>, qui passe comme une carte. Le <b>contrassegno</b> (paiement à la livraison) rassure certains clients, mais il coûte plus cher et des colis reviennent refusés.</p>
<h3>Deux choses à savoir</h3>
<ul><li><b>L’argent n’arrive pas tout de suite.</b> Selon le service, il faut quelques jours. Un compte neuf peut avoir une partie bloquée. Garde de quoi acheter ton stock.</li><li><b>Le chargeback</b> : un client peut demander à sa banque d’annuler le paiement. Tu gagnes si tu as des preuves : suivi du colis, photos, messages.</li></ul>
<h3>Signes d’une commande suspecte</h3>
<ul><li>Très grosse commande d’un nouveau client, avec livraison express.</li><li>Adresse de facturation dans un pays, livraison dans un autre.</li><li>Plusieurs cartes refusées, puis une qui passe.</li></ul>
<p>Dans le doute, attends un jour, écris au client, et rembourse si tu n’as pas de réponse claire. Un bénéfice perdu coûte moins cher qu’un colis volé.</p>`,
  e: 'Commande de 6 montres pour 480 €, compte créé il y a 5 minutes, trois cartes refusées. Tu n’envoies pas. Tu rembourses.',
  a: 'Fais une liste de contrôle à lire avant chaque envoi de plus de 80 € : adresse, nom, nombre de cartes essayées.',
  q: [['Le meilleur moyen de gagner un chargeback ?', ['Un numéro de suivi et des photos', 'Insulter le client', 'Ne rien faire'], 0, 'La banque regarde les preuves, pas les promesses.'],
      ['Le contrassegno…', ['est gratuit', 'coûte plus cher et fait plus de refus', 'est interdit'], 1, 'Mets un supplément, ou propose-le seulement à partir d’un certain montant.']] },
{ id: 'i5', n: 2, t: 'Emballer et livrer', m: 5,
  b: `<p>Les transporteurs que tu vas croiser : <b>Poste Italiane, BRT, GLS, InPost, DHL, UPS</b>. Les prix changent avec le poids, la taille et le nombre de colis.</p>
<h3>Payer moins</h3>
<ul><li>Compare avec un site qui regroupe les transporteurs, par exemple Packlink ou Sendcloud.</li><li>Les <b>points relais et casiers</b> coûtent souvent moins cher que la livraison à la maison.</li><li>Le <b>poids volumétrique</b> : un gros carton léger peut être facturé comme un lourd. Prends la plus petite boîte possible.</li></ul>
<h3>L’emballage</h3>
<ul><li>Secoue la boîte fermée. Si ça bouge, remplis.</li><li>Un petit mot écrit à la main ne coûte rien et on s’en souvient.</li><li>Réutilise des cartons propres au début.</li></ul>
<h3>Offrir la livraison ?</h3>
<p>Une bonne technique : « Spedizione gratuita da 39 € » quand ton produit coûte 25 €. Le client en prend deux, et tu paies un seul envoi.</p>`,
  e: 'Un produit de 200 g dans un carton de 40 × 30 × 20 cm. Avec le calcul courant (volume en cm divisé par 5 000), il « pèse » 4,8 kg. Dans une enveloppe à bulles, il reste à 200 g.',
  a: 'Emballe ton produit, mesure, pèse. Demande le prix à trois transporteurs. Écris le moins cher dans le calculateur.',
  q: [['Un grand carton presque vide coûte cher à cause…', ['du poids volumétrique', 'de la couleur', 'du scotch'], 0, 'Le transporteur facture la place prise dans le camion.'],
      ['« Livraison offerte dès 39 € » sert à…', ['faire monter le panier', 'perdre de l’argent', 'vider le stock'], 0, 'Deux produits, un seul envoi : la marge monte.']] },
{ id: 'i6', n: 2, t: 'Retours et remboursements', m: 5,
  b: `<p>Quand tu vends en ligne comme professionnel à un particulier, la loi européenne lui donne des droits.</p>
<ul><li><b>Recesso</b> : le client a <b>14 jours</b> après la livraison pour changer d’avis, sans donner de raison.</li><li>Si tu ne l’informes pas de ce droit, le délai peut s’allonger de <b>12 mois</b>.</li><li>Depuis le <b>19 juin 2026</b>, ta boutique doit avoir une fonction de recesso en ligne, facile à voir. Vérifie que ta plateforme l’a.</li><li>Tu rembourses dans les 14 jours, livraison standard de départ comprise. Tu peux attendre d’avoir reçu l’objet.</li><li>Le client paie le renvoi <b>si tu l’as écrit</b> avant l’achat.</li><li><b>Garantie légale</b> : 2 ans sur un produit neuf qui a un défaut.</li></ul>
<h3>Comment en avoir moins</h3>
<p>Beaucoup de retours viennent d’une page pas claire. Mets les mesures, une photo dans la main, et la vraie couleur.</p>
<p>Un retour bien géré fait souvent un client fidèle. Réponds vite, reste calme, rembourse sans discuter quand il a raison.</p>`,
  e: 'Sur 20 ventes, 2 reviennent. Chaque retour te coûte l’envoi de départ, 5,50 €, et l’emballage. Si tu l’avais prévu dans ton prix, ce n’est pas un drame.',
  a: 'Écris ta règle de retour en trois phrases simples : combien de jours, qui paie, quand l’argent revient.',
  q: [['Le client change d’avis au jour 10, sans raison.', ['Je refuse', 'J’accepte, c’est son droit', 'Je lui donne un bon d’achat obligatoire'], 1, 'Il a 14 jours, et il a droit à son argent, pas à un bon.'],
      ['Qui paie le renvoi ?', ['Toujours le vendeur', 'Le client, si c’était écrit avant', 'Le transporteur'], 1, 'Sans information claire avant l’achat, c’est pour toi.']] },
{ id: 'i7', n: 2, t: 'Être en règle : le minimum', m: 6,
  b: `<p>Dès que tu ouvres une boutique, quelques informations sont obligatoires. Ce n’est pas compliqué, mais il faut le faire.</p>
<h3>Sur le site</h3>
<ul><li>Ton nom ou ta société, adresse, e-mail, <b>numéro de partita IVA</b>.</li><li>Prix <b>total</b>, livraison comprise, avant de payer.</li><li>Bouton de commande clair, par exemple « Ordine con obbligo di pagare ».</li><li>Conditions de vente, retours, confidentialité (GDPR), cookies.</li></ul>
<h3>Sur le produit</h3>
<ul><li>Règlement européen <b>GPSR</b> : nom et adresse du fabricant, et si le produit vient de hors Europe, une <b>personne responsable dans l’UE</b>. Avertissements de sécurité visibles dans l’annonce.</li><li><b>Marque CE</b> obligatoire pour les jouets, l’électronique et d’autres catégories.</li></ul>
<h3>Pour ouvrir</h3>
<p>En général : partita IVA avec le bon code d’activité, Camera di Commercio, SCIA à la commune, INPS. Un commercialista fait tout ça. Demande plusieurs devis, les prix changent beaucoup.</p>
<p>Demande toujours les documents de sécurité à ton fournisseur <b>avant</b> d’acheter. S’il n’en a pas, tu ne peux pas vendre.</p>`,
  e: 'Tu importes une veilleuse sans document CE. Elle chauffe et brûle un meuble. Aux yeux de la loi, celui qui l’a fait entrer en Europe, c’est toi.',
  a: 'Demande à un fournisseur : « Potete inviarmi la dichiarazione di conformità e i dati del produttore? » Regarde s’il répond vraiment.',
  q: [['Un produit vient de Chine sans responsable en Europe.', ['Je peux le vendre quand même', 'Je ne le vends pas', 'Je cache l’origine'], 1, 'Le GPSR demande une personne responsable dans l’UE.'],
      ['Le numéro de partita IVA sur le site est…', ['facultatif', 'obligatoire', 'secret'], 1, 'Il doit être visible. C’est aussi un signe de confiance.']] },
{ id: 'i8', n: 2, t: 'Premières ventes avec TikTok', m: 6,
  b: `<p>Une bonne vidéo peut t’amener des clients sans payer de pub. Tu as déjà un avantage : tu sais publier sur TikTok.</p>
<h3>Quatre vidéos qui marchent pour un produit</h3>
<ul><li><b>Le problème puis la solution</b> : montre l’agacement dans la première seconde, puis le produit.</li><li><b>L’emballage d’une commande</b> : « Preparo l’ordine di Giulia ».</li><li><b>Le test honnête</b> : tu essaies de le casser, tu dis ce qui est moins bien.</li><li><b>La réponse à un commentaire</b> : une question, une vidéo.</li></ul>
<h3>La méthode</h3>
<ul><li>Une vidéo par jour pendant 30 jours. Les dix premières servent à apprendre.</li><li>Accroche dans les 2 premières secondes, visage ou mains visibles, texte à l’écran.</li><li>Quand une vidéo marche mieux que les autres, refais la même idée trois fois autrement.</li><li>Une seule action demandée à la fin : « Link in bio ».</li></ul>
<p>N’achète jamais de vues ou d’abonnés : ils n’achètent rien et abîment ton compte. Si on te paie ou t’offre un produit pour en parler, il faut l’indiquer comme publicité.</p>`,
  e: 'Vidéo 1 à 6 : 300 vues. Vidéo 7, « 3 cose che odio dei cavi » : 14 000 vues. Tu fais « 3 cose che odio della scrivania », puis « dello zaino ».',
  a: 'Écris dix premières phrases pour ton produit. Une par ligne, moins de huit mots. Lis-les à voix haute.',
  q: [['Une vidéo fait beaucoup plus de vues que les autres. Tu fais quoi ?', ['Je change de sujet', 'Je refais la même idée autrement', 'Je la supprime'], 1, 'Tu as trouvé ce que les gens aiment. Continue tant que ça marche.'],
      ['Acheter 5 000 abonnés…', ['aide à vendre', 'ne sert à rien et abîme le compte', 'est obligatoire'], 1, 'De faux abonnés n’achètent pas et ne regardent pas tes vidéos.']] },
{ id: 'i9', n: 2, t: 'Donner confiance', m: 4,
  b: `<p>Personne ne te connaît. Le client se demande : « et si c’était une arnaque ? » Réponds avant qu’il demande.</p>
<ul><li><b>Montre qu’il y a quelqu’un</b> : ton prénom, tes mains, l’endroit où tu prépares les colis.</li><li><b>De vrais avis</b> : écris à chaque client 5 jours après la livraison pour lui demander une photo. N’en invente jamais.</li><li><b>Contact facile</b> : un e-mail et une réponse en moins de 24 heures.</li><li><b>Délais honnêtes</b> : annonce 4 jours et livre en 3. Jamais l’inverse.</li></ul>
<h3>Quand un client est fâché</h3>
<p>Quatre étapes : tu remercies, tu t’excuses pour le problème, tu dis ce que tu fais et quand, tu le fais. Ne te défends pas dans les commentaires publics : les autres clients lisent.</p>`,
  e: '« Ciao Marco, hai ragione, il pacco è in ritardo e mi dispiace. Ho aperto la segnalazione con il corriere. Se non arriva entro venerdì ti rimborso tutto. »',
  a: 'Écris le message que tu enverras 5 jours après chaque livraison pour demander un avis.',
  q: [['Tu n’as encore aucun avis.', ['J’en écris cinq moi-même', 'J’en demande à mes premiers clients', 'J’en achète'], 1, 'Les faux avis sont interdits. Trois vrais avis avec photo valent mieux que cent faux.'],
      ['Livraison prévue entre 3 et 5 jours. Tu écris…', ['3 jours', '5 jours', '1 jour'], 1, 'Mieux vaut une bonne surprise qu’une promesse ratée.']] },

{ id: 'a1', n: 3, t: 'Lire tes chiffres', m: 6,
  b: `<p>Chaque lundi, cinq chiffres suffisent. Tout le reste est du décor.</p>
<ul><li><b>Visiteurs</b> : combien de personnes sont venues.</li><li><b>Taux de conversion</b> : commandes ÷ visiteurs. Entre 1 et 3 % est un ordre de grandeur courant.</li><li><b>Panier moyen</b> : chiffre d’affaires ÷ commandes.</li><li><b>Reste par commande</b> : ton calculateur.</li><li><b>Coût par client</b> : pub dépensée ÷ commandes venues de la pub. On dit aussi CPA.</li></ul>
<h3>Trouver le problème</h3>
<ul><li>Peu de visiteurs : travaille les vidéos et la pub.</li><li>Beaucoup de visiteurs, peu de paniers : la page, le prix ou les photos.</li><li>Beaucoup de paniers, peu de paiements : frais de livraison surprise, ou paiement compliqué.</li><li>Beaucoup de ventes, pas d’argent : ta marge.</li></ul>
<p>Attends d’avoir au moins 100 visiteurs avant de juger une page. Avec 12 visiteurs, tu lis du hasard.</p>`,
  e: '1 000 visiteurs, 15 commandes, 450 € encaissés. Conversion 1,5 %, panier moyen 30 €. Si tu passes à 2 % sans un visiteur de plus, tu fais 20 commandes et 600 €.',
  a: 'Note ces cinq chiffres chaque lundi pendant quatre semaines. Change une seule chose par semaine.',
  q: [['800 visiteurs, 16 commandes. Taux de conversion ?', ['2 %', '16 %', '0,5 %'], 0, '16 ÷ 800 = 0,02, donc 2 %.'],
      ['Beaucoup de paniers mais peu de paiements. Tu regardes d’abord…', ['le logo', 'les frais de livraison et le paiement', 'le nombre d’abonnés'], 1, 'Une mauvaise surprise au moment de payer fait partir les gens.']] },
{ id: 'a2', n: 3, t: 'La pub payante sans se brûler', m: 7,
  b: `<p>La pub est l’endroit où les débutants perdent le plus. Elle n’arrange pas un mauvais produit : elle te fait perdre plus vite.</p>
<h3>Trois conditions avant de payer</h3>
<ul><li>Tu as déjà vendu <b>sans</b> pub, au moins dix fois.</li><li>Il te reste assez par commande pour payer un client.</li><li>Tu peux perdre tout le budget de test sans problème.</li></ul>
<h3>Le calcul qui compte</h3>
<p><b>Coût maximum par client = ce qu’il te reste par commande avant la pub.</b> S’il te reste 11 € et que la pub te coûte 15 € par vente, chaque vente te fait perdre 4 €.</p>
<p>Le <b>ROAS</b>, c’est chiffre d’affaires ÷ pub. Ton ROAS minimum = prix de vente ÷ ce qu’il te reste. Avec 25 € et 11 €, il te faut 2,3 juste pour ne rien perdre. Un « ROAS de 2 » peut donc être une perte.</p>
<h3>Un premier test propre</h3>
<ul><li>Fixe un total, par exemple 50 à 100 €, et une durée : 5 à 7 jours.</li><li>Mets une <b>limite de dépense</b> sur le compte dès le premier jour.</li><li>Pousse une vidéo qui a déjà marché sans pub.</li><li>À la fin : si le coût par client est au-dessus de ton maximum, tu arrêtes. Pas de « encore un petit peu ».</li></ul>`,
  e: '60 € de pub, 4 ventes à 25 €. La pub coûte 15 € par vente. Il restait 11 €. Résultat : 4 × 11 − 60 = 16 € de perte. Tu arrêtes et tu améliores la page ou la vidéo.',
  a: 'Dans le calculateur, mets la pub à 0. Le chiffre qui reste est ton coût maximum par client. Écris-le sur un papier à côté de toi.',
  q: [['Il te reste 9 € par commande avant la pub. La pub coûte 7 € par vente.', ['Je perds 7 €', 'Je gagne 2 € par vente', 'Je gagne 9 €'], 1, '9 − 7 = 2 €. C’est positif, mais fragile : un retour de trop et c’est fini.'],
      ['Ton test de 80 € est fini, zéro vente.', ['Je remets 80 €', 'J’arrête et je change la vidéo ou la page', 'Je vide mon épargne'], 1, 'Remettre de l’argent sans rien changer donne en général le même résultat.']] },
{ id: 'a3', n: 3, t: 'Créer et tester des pubs', m: 5,
  b: `<p>Aujourd’hui, le réglage de l’audience compte moins que la vidéo. Les plateformes trouvent les gens si la vidéo est bonne.</p>
<h3>Une pub en quatre morceaux</h3>
<ul><li><b>0 à 2 secondes</b> : le problème ou une image surprenante.</li><li><b>2 à 10 secondes</b> : le produit en action.</li><li><b>10 à 18 secondes</b> : une preuve. Un avis, un test, un avant/après vrai.</li><li><b>La fin</b> : prix, livraison, « Ordina dal link ».</li></ul>
<h3>Tester proprement</h3>
<ul><li>Garde la même vidéo et change <b>seulement les deux premières secondes</b>. Fais trois versions.</li><li>Même budget, même durée pour les trois.</li><li>Garde la meilleure, jette les deux autres, fais trois nouvelles versions à partir de la gagnante.</li></ul>
<h3>Ce que disent les chiffres</h3>
<ul><li>Les gens partent en 2 secondes : change le début.</li><li>Ils regardent mais ne cliquent pas : l’offre n’est pas claire.</li><li>Ils cliquent mais n’achètent pas : le problème est sur ta page.</li></ul>
<p>Une pub fatigue. Quand le coût par client monte plusieurs jours de suite, il faut une nouvelle vidéo, pas plus de budget. Et la musique doit être libre pour un usage commercial.</p>`,
  e: 'Trois débuts pour le même produit : « Odio questi cavi », « Guarda questa scrivania », « Costa 16 euro ». Le premier retient deux fois plus de monde. Tu gardes l’idée « odio ».',
  a: 'Prends ta meilleure vidéo et écris trois nouveaux débuts.',
  q: [['Beaucoup de clics, aucune vente. Le problème est sûrement…', ['la vidéo', 'la page produit ou le prix', 'l’heure'], 1, 'La vidéo a fait son travail : elle a amené les gens.'],
      ['Pour un bon test, tu changes…', ['une seule chose', 'tout en même temps', 'rien'], 0, 'Sinon tu ne sais pas ce qui a fait la différence.']] },
{ id: 'a4', n: 3, t: 'Vendre plus aux mêmes visiteurs', m: 5,
  b: `<p>Améliorer la boutique coûte moins cher que d’acheter plus de visiteurs.</p>
<h3>Par où commencer</h3>
<ul><li><b>Vitesse</b> : ouvre ta page en 4G. Si elle met plus de 3 secondes, réduis les photos et enlève des applis.</li><li><b>Le haut de la page</b> : photo, prix, livraison et bouton visibles sans bouger le doigt.</li><li><b>Achat sans compte</b> : n’oblige personne à s’inscrire.</li><li><b>Moins de champs</b> : chaque case en plus fait partir des gens.</li></ul>
<h3>Faire monter le panier</h3>
<ul><li><b>Lot</b> : 1 pour 16 €, 2 pour 27 €.</li><li><b>Complément</b> : un petit objet qui va avec, proposé dans le panier.</li><li><b>Livraison offerte</b> à partir d’un montant juste au-dessus du panier moyen.</li></ul>
<p>Vérifie toujours le lot dans le calculateur : le rabais doit rester plus petit que la livraison que tu économises.</p>`,
  e: 'Produit à 16 €, coût 4 €, livraison 5 €. Une pièce : il reste 7 €. Lot de deux à 27 € : 27 − 8 − 5 = 14 €. Même envoi, deux fois plus pour toi.',
  a: 'Crée un lot de deux. Calcule ce qu’il reste, et compare avec une vente simple.',
  q: [['Panier moyen 26 €. Seuil de livraison offerte ?', ['20 €', '35 €', '120 €'], 1, 'Juste au-dessus : le client ajoute un article. Trop haut, il abandonne.'],
      ['Demander la création d’un compte avant de payer…', ['rassure', 'fait perdre des ventes', 'est obligatoire'], 1, 'Propose-la après l’achat, jamais avant.']] },
{ id: 'a5', n: 3, t: 'Faire revenir les clients', m: 5,
  b: `<p>Trouver un nouveau client coûte cher. Un client content qui revient ne te coûte presque rien.</p>
<h3>Les quatre e-mails à préparer</h3>
<ul><li><b>Bienvenue</b> : qui tu es, et ton meilleur produit.</li><li><b>Panier abandonné</b> : après quelques heures, un rappel simple. Demande s’il y a eu un problème.</li><li><b>Après la livraison</b> : comment bien utiliser le produit, puis une demande d’avis.</li><li><b>Retour</b> : au bon moment pour racheter, par exemple 60 jours après.</li></ul>
<h3>Le GDPR en bref</h3>
<p>Pour envoyer de la publicité par e-mail, il faut l’accord clair de la personne : une case <b>non cochée</b> d’avance, et un lien pour se désinscrire dans chaque message. N’achète jamais une liste d’adresses.</p>
<h3>Le meilleur moyen gratuit</h3>
<p>Un bon produit, un colis soigné, une réponse rapide. Glisse une carte avec un petit code pour la prochaine commande ou pour un ami.</p>`,
  e: '100 clients, 15 reviennent une fois dans l’année à 25 €. Ça fait 375 € de ventes sans un euro de pub.',
  a: 'Écris l’e-mail « après la livraison » en cinq lignes, avec un vrai conseil d’utilisation.',
  q: [['Tu peux envoyer des promos à…', ['tous les e-mails que tu trouves', 'ceux qui ont dit oui', 'une liste achetée'], 1, 'Sans accord, c’est interdit, et tes messages finissent en spam.'],
      ['Un client a laissé son panier. Premier e-mail ?', ['Un rappel simple, avec une aide', '−50 % tout de suite', 'Rien'], 0, 'Si tu donnes un gros rabais à chaque fois, les gens apprennent à attendre.']] },
{ id: 'a6', n: 3, t: 'Stock et argent disponible', m: 6,
  b: `<p>Des boutiques qui vendent bien ferment quand même. La raison : plus d’argent sur le compte. C’est la <b>trésorerie</b>.</p>
<h3>Pourquoi ça arrive</h3>
<p>Tu paies le stock aujourd’hui. Tu vends dans un mois. Le paiement arrive quelques jours après. Pendant ce temps, il faut payer la pub, l’abonnement et l’INPS.</p>
<h3>Quand recommander</h3>
<p><b>Point de commande = ventes par jour × délai du fournisseur + une réserve.</b> Si tu vends 2 pièces par jour et que la livraison prend 15 jours, tu recommandes quand il en reste 30, plus 10 de réserve : 40.</p>
<h3>Trois enveloppes</h3>
<ul><li><b>Impôts et INPS</b> : mets de côté à chaque vente. Ton commercialista te dira le bon pourcentage.</li><li><b>Stock</b> : de quoi recommander.</li><li><b>Toi</b> : ce que tu peux vraiment prendre.</li></ul>
<p>N’emprunte pas pour acheter un stock que tu n’as pas testé. Garde deux mois de dépenses fixes de côté avant de grandir.</p>`,
  e: 'Tu vends 20 pièces en une semaine et tu en commandes 300 à 7 € : 2 100 €. La mode passe. Il t’en reste 240 dans la chambre, donc 1 680 € immobilisés.',
  a: 'Calcule ton point de commande avec tes vraies ventes des 30 derniers jours.',
  q: [['3 ventes par jour, livraison en 10 jours, réserve de 10. Tu recommandes à…', ['10 pièces', '40 pièces', '100 pièces'], 1, '3 × 10 = 30, plus 10 de réserve = 40.'],
      ['Une première semaine très forte veut dire…', ['commander énormément', 'recommander un peu et vérifier que ça dure', 'arrêter'], 1, 'Une semaine peut être un coup de chance. Monte par petites marches.']] },
{ id: 'a7', n: 3, t: 'Importer et créer ta marque', m: 7,
  b: `<p>Importer peut augmenter ta marge, mais tu deviens responsable du produit en Europe.</p>
<h3>Ce qui s’ajoute au prix</h3>
<ul><li><b>Transport</b> : par avion, rapide et cher. Par bateau, lent et moins cher.</li><li><b>Droits de douane</b> : un pourcentage qui dépend du produit.</li><li><b>IVA à l’import</b> : 22 % en général. En forfettario, tu ne la récupères pas : c’est un vrai coût.</li><li><b>Petits colis de moins de 150 €</b> achetés hors d’Europe : depuis juillet 2026, 3 € de douane par type d’article, et depuis novembre 2026, 2 € de frais de gestion en plus par type d’article.</li><li>Pour importer comme professionnel, il faut un numéro <b>EORI</b>.</li></ul>
<h3>La méthode prudente</h3>
<ul><li>Trois fournisseurs, trois échantillons, un seul choix.</li><li>Petite commande de test, puis contrôle qualité <b>avant</b> de payer le reste.</li><li>Paiement toujours dans la plateforme. En B2B classique : 30 % au départ, 70 % après le contrôle.</li></ul>
<h3>Ta marque</h3>
<p>Commence simple : autocollant et emballage à ton nom. Dépose la marque (UIBM pour l’Italie, EUIPO pour l’Europe) quand le produit marche déjà.</p>`,
  e: 'Produit à 3 € en Chine. Transport 1,20 € par pièce, douane 5 %, puis IVA 22 % : (3 + 1,20) × 1,05 × 1,22 = 5,38 €. Presque deux fois le prix affiché.',
  a: 'Prends un produit sur Alibaba et calcule son vrai prix rendu chez toi. Compare avec un grossiste européen.',
  q: [['Tu importes toi-même un produit dangereux. Le responsable en Europe, c’est…', ['l’usine', 'toi', 'Alibaba'], 1, 'Celui qui importe répond du produit.'],
      ['Produit à 4 € affiché en Chine. Il te coûtera…', ['4 €', 'plus, avec transport, douane et IVA', 'moins'], 1, 'Calcule toujours le prix rendu chez toi.']] },
{ id: 'a8', n: 3, t: 'Grandir, ou arrêter à temps', m: 5,
  b: `<p>Grandir, c’est refaire ce qui marche, avec un peu plus à chaque fois.</p>
<h3>Monter par marches</h3>
<ul><li>Augmente le budget pub de <b>20 % environ</b>, puis attends quelques jours. Si le coût par client reste bon, recommence.</li><li>Ajoute un produit <b>proche</b> du premier : les mêmes clients peuvent l’acheter.</li><li>Écris tes tâches qui se répètent. C’est la première chose à confier à quelqu’un ou à un logisticien, quand tu passes plus de temps à emballer qu’à vendre.</li></ul>
<h3>Quand arrêter un produit</h3>
<p>Décide la règle avant, à froid : « Si après 60 jours et 100 € de test je n’ai pas fait 15 ventes, j’arrête. » Vends le reste en lot, même sans bénéfice : cet argent servira mieux ailleurs.</p>
<p>Arrêter un produit n’est pas un échec. Presque tous les vendeurs en testent plusieurs avant d’en trouver un bon. Ce qui coûte cher, c’est de s’accrocher.</p>
<h3>Ne dépends pas d’un seul endroit</h3>
<p>Un compte TikTok ou une marketplace peut fermer du jour au lendemain. Garde tes clients dans une liste e-mail (avec leur accord) et vends à deux endroits.</p>`,
  e: 'Budget pub 10 € par jour, coût par client 6 €. Tu passes à 12 €, puis 15 €, puis 18 €. À 18 €, le coût par client monte à 12 €. Tu reviens à 15 €.',
  a: 'Écris ta règle d’arrêt pour ton produit actuel : une durée, un budget, un nombre de ventes.',
  q: [['La pub marche à 10 € par jour. Demain, tu mets…', ['12 €', '100 €', '500 €'], 0, 'De petites marches. Un grand saut casse souvent ce qui marchait.'],
      ['La règle d’arrêt se décide…', ['avant de commencer', 'quand on a tout perdu', 'jamais'], 0, 'À froid, tu réfléchis mieux qu’avec de l’argent déjà perdu.']] }
];
