// Premiers sous : étapes. Chaque étape a un identifiant fixe : ne pas le changer, il sert à la sauvegarde.
const DEPART = [
{ t: 'Vendre ce que tu as déjà', b: 'Budget : 0 à 10 €', d: 'Tu apprends tout le métier sans risque. Vise dix objets.', s: [
  ['p1', 'Trouver 10 objets', 'Vêtements, jeux, téléphone cassé, livres, chaussures, affaires de sport. Demande aussi à ta famille ce qui dort dans un placard. Garde seulement ce qui est propre et complet.'],
  ['p2', 'Regarder les vrais prix', 'Sur Vinted, cherche le même objet, même marque, même état. Sur eBay, filtre les objets vendus. Note le prix du milieu, pas le plus haut.'],
  ['p3', 'Créer les comptes', 'Vinted pour les vêtements et petits objets. Subito pour les gros objets et la vente près de chez toi. eBay pour les pièces rares ou de collection. Il faut être majeur : sinon, fais-le avec un parent, sur son compte.'],
  ['p4', 'Faire 5 photos par objet', 'Fenêtre, jour, fond simple. Entier, dos, détail, taille dans la main, défauts.'],
  ['p5', 'Publier 5 annonces', 'Le soir ou le week-end, quand les gens sont sur leur téléphone. Titre : objet, marque, taille, couleur, état. Publie-les sur plusieurs jours, pas toutes d’un coup.'],
  ['p6', 'Faire ta première vente', 'Réponds vite, reste dans l’appli, ne descends pas sous ton prix minimum.'],
  ['p7', 'Envoyer avec des preuves', 'Filme l’objet, la mise dans le colis et l’étiquette, en une seule vidéo. Garde le reçu. Si l’acheteur dit « c’est vide », tu as la preuve.'],
  ['p8', 'Mettre l’argent à part', 'Tout ce que tu gagnes ici devient ton budget pour la suite. Tu ne risques plus ton propre argent.']] },
{ t: 'Vendre pour les autres', b: 'Budget : 0 €', d: 'Plus d’objets, toujours sans acheter de stock.', s: [
  ['v1', 'Proposer à 5 personnes', 'Famille, voisins, amis. Tu fais les photos, l’annonce et l’envoi. Tu gardes une part fixée avant, par exemple 30 %.'],
  ['v2', 'Écrire l’accord', 'Un simple message suffit pour commencer : objet, prix minimum, ta part, et qui paie si ça ne se vend pas.'],
  ['v3', 'Contacter 5 artisans', 'Bijoux, savons, céramique, cuir : beaucoup savent fabriquer et pas vendre en ligne. Propose une vidéo gratuite d’un produit, puis le conto vendita. Le message est prêt dans Grossistes.'],
  ['v4', 'Vérifier avec un professionnel', 'Un coup de main de temps en temps, ça va. Si tu le fais toutes les semaines contre de l’argent, c’est une activité : demande à un commercialista ou un CAF.']] },
{ t: 'Tester un produit', b: 'Budget : 30 à 100 €', d: 'Seulement avec l’argent déjà gagné.', s: [
  ['t1', 'Noter 3 idées', 'Dans Outils, Idées de produits. Garde une idée au-dessus de 70 sur 100.'],
  ['t2', 'Vérifier la demande', 'Trois prix d’objets vendus, une plainte dans les avis, des recherches qui ne baissent pas.'],
  ['t3', 'Calculer avant d’acheter', 'Dans le calculateur, il doit rester au moins 30 % du prix de vente, avant la pub.'],
  ['t4', 'Commander un échantillon', 'Un seul. Utilise-le une semaine. Tu l’offrirais à un ami ? Sinon, change.'],
  ['t5', 'Demander pour la partita IVA', 'Acheter pour revendre souvent, c’est un commerce. Pose la question avant d’acheter plus : le premier rendez-vous est parfois gratuit.'],
  ['t6', 'Acheter 5 à 10 pièces', 'Pas cent. Même si le prix à l’unité est plus haut.'],
  ['t7', 'Publier 10 vidéos', 'Une idée différente à chaque fois. Montre le problème dans la première seconde.'],
  ['t8', 'Faire le bilan', 'Tout vendu en moins de 30 jours : recommande un peu plus. Presque rien vendu : liquide le reste et teste l’idée suivante.']] },
{ t: 'Passer au sérieux', b: 'Quand les ventes se répètent', d: 'Pas avant : c’est là que les frais fixes commencent.', s: [
  ['s1', 'Voir un commercialista', 'Demande le coût total de la première année : ouverture, comptable, INPS, impôts.'],
  ['s2', 'Ouvrir la partita IVA', 'Avec le bon code d’activité pour la vente en ligne.'],
  ['s3', 'Ouvrir ta boutique', 'Un à cinq produits, pages obligatoires, test complet sur ton téléphone.'],
  ['s4', 'Remettre la moitié, garder la moitié', 'Une règle simple : la moitié du bénéfice retourne dans le stock, l’autre reste de côté, impôts compris.']] }
];
const TIPS = [
  ['Vends en saison', 'Manteaux dès septembre, maillots dès avril, affaires d’école fin août. Hors saison, le même objet part pour moitié prix.'],
  ['Fais des lots', 'Cinq t-shirts à 4 € se vendent mal un par un. Le lot à 15 €, avec un seul envoi, part vite.'],
  ['Répare les petites choses', 'Un bouton, un lavage, un rasoir à peluches : dix minutes de travail et l’objet change de prix.'],
  ['Relance les favoris', 'Quelqu’un a mis ton objet en favori sur Vinted ? Envoie une petite offre le jour même.'],
  ['Baisse un peu chaque semaine', 'Pas de vente après 7 jours : change la première photo. Après 14 jours : baisse de 10 %.'],
  ['Demande un avis', 'Tes cinq premiers avis valent plus que cinq euros. Sois impeccable au début.'],
  ['Raconte ton trajet', 'Une vidéo « ho venduto il mio primo oggetto » avec les vrais chiffres peut intéresser plus que le produit.'],
  ['Reste sur une chose', 'Une plateforme, un type de produit, 30 jours. Ceux qui changent chaque semaine recommencent toujours à zéro.']
];
const ARNAQUES = [
{ t: 'Le faux acheteur', c: 'Quand tu vends', s: [
  'Il veut sortir de l’appli : WhatsApp, e-mail, SMS.', 'Il envoie un lien « pour recevoir l’argent » et demande ta carte ou un code.', 'Il t’envoie à un distributeur pour « encaisser » : en fait, c’est toi qui recharges sa carte Postepay.', 'Il dit qu’il envoie un coursier et que tu dois payer une assurance.'],
  f: 'Pour recevoir de l’argent, tu n’as jamais besoin de payer, de donner un code ou d’aller à un distributeur. Reste dans l’appli, bloque, signale.' },
{ t: 'Le colis « vide » ou « cassé »', c: 'Quand tu vends', s: [
  'Il dit que le colis est vide ou que l’objet est faux.', 'Il renvoie un autre objet, plus vieux ou cassé.', 'Il menace d’un mauvais avis si tu ne rembourses pas sans retour.'],
  f: 'Filme l’emballage en une seule prise, avec l’étiquette. Note le numéro de série. Réponds seulement dans l’appli et envoie tes preuves au support.' },
{ t: 'Le faux fournisseur', c: 'Quand tu achètes', s: [
  'Prix beaucoup trop bas, « seulement aujourd’hui ».', 'Paiement seulement par virement, crypto ou recharge, souvent sur le compte d’une personne.', 'Site neuf, pas de partita IVA, photos prises ailleurs.', 'Il refuse l’échantillon ou l’appel vidéo.'],
  f: 'Vérifie la partita IVA, cherche les photos dans Google Lens, commande un échantillon, paie avec une protection.' },
{ t: 'Le gourou et sa formation à 1 000 €', c: 'Quand tu apprends', s: [
  'Voitures, villas, captures d’écran de ventes. Il ne montre jamais le bénéfice.', '« Plus que 3 places », prix qui double ce soir.', 'Un appel gratuit qui devient une vente sous pression, avec paiement en plusieurs fois.', 'Il gagne quand tu recrutes d’autres élèves.'],
  f: 'En juin 2025, l’autorité italienne AGCM est intervenue contre plusieurs influenceurs qui promettaient des gains faciles. Tout ce qu’il faut pour débuter existe gratuitement. N’emprunte jamais pour un cours.' },
{ t: 'La boutique « clé en main »', c: 'Quand tu apprends', s: [
  '« On te crée une boutique qui rapporte 3 000 € par mois. »', 'Revenus automatiques, rien à faire.', 'Tu paies d’abord, et le contact disparaît ensuite.'],
  f: 'Si la boutique rapportait autant, ils la garderaient. Une boutique vide se crée toute seule en un week-end.' },
{ t: 'La contrefaçon', c: 'Quand tu achètes', s: [
  '« Qualité 1:1 », « AAA », « inspiré de ».', 'Marques connues à 10 ou 15 €.', 'Le fournisseur dit : « tout le monde le fait ».'],
  f: 'Tu risques la saisie, la fermeture de tes comptes, des amendes et des poursuites, même si tu ne savais pas. Pas de marque sans facture d’un distributeur officiel.' },
{ t: 'La palette mystère', c: 'Quand tu achètes', s: [
  'Palette « Amazon » à 50 € vendue sur les réseaux.', 'Pas de liste du contenu, pas d’adresse, pas de facture.', 'Photos de téléphones et de consoles, jamais du vrai lot.'],
  f: 'Les vrais déstockeurs donnent une liste, un état (neuf, retour, cassé) et une facture. Un lot de retours contient toujours une part d’objets inutilisables.' },
{ t: 'Le faux message officiel', c: 'Tout le temps', s: [
  'SMS de la Poste : 1,99 € pour libérer un colis.', 'Faux support Vinted, TikTok ou PayPal qui demande un code.', 'Faux « contrôle » de ton compte dans les 24 heures.'],
  f: 'N’ouvre pas le lien. Ouvre toi-même l’appli officielle et regarde. Aucun support ne demande ton mot de passe ou ton code.' }
];
const DEJA = [
  ['Bloque l’argent', 'Appelle ta banque ou Poste tout de suite, fais bloquer la carte et demande la contestation du paiement (chargeback). Pour un virement, demande le rappel des fonds : chaque heure compte.'],
  ['Garde tout', 'Captures des messages, du profil, de l’annonce, des reçus, du compte qui a reçu l’argent. Ne supprime rien.'],
  ['Signale et porte plainte', 'Signale dans l’appli, puis à la Polizia Postale sur commissariatodips.it, et fais une querela à la police ou aux carabiniers.'],
  ['Attention à la deuxième arnaque', 'Quelqu’un te propose de récupérer ton argent contre des frais ? C’est souvent le même groupe.']
];
// Tests : [question, poids si « oui », explication]. 3 = très grave
const TESTS = {
fournisseur: { t: 'Un fournisseur', i: 'Pense à un vendeur précis et réponds.', q: [
  ['Il accepte seulement le virement, la crypto ou une recharge de carte ?', 3, 'Une fois envoyé, cet argent ne revient presque jamais. Exige PayPal « biens et services », la carte ou le paiement protégé de la plateforme.'],
  ['Le compte bancaire est au nom d’une personne ou d’une autre société ?', 3, 'Le nom sur le compte doit être celui de l’entreprise sur la facture.'],
  ['Il vend des marques connues à un prix très bas ?', 3, 'C’est presque toujours de la contrefaçon.'],
  ['Pas de partita IVA, ou elle n’est pas valide quand tu la vérifies ?', 3, 'Une vraie entreprise a un numéro qui se vérifie gratuitement.'],
  ['Il refuse l’échantillon ?', 2, 'Un vendeur sérieux préfère un petit test à un client fâché.'],
  ['Il te met la pression : « dernier jour », « dernier lot » ?', 2, 'La pression sert à t’empêcher de vérifier.'],
  ['Il veut parler hors de la plateforme pour payer moins cher ?', 3, 'Hors plateforme, tu perds toute protection.'],
  ['Le site a moins de six mois ou pas d’adresse réelle ?', 2, 'Cherche la date du site avec un outil Whois et l’adresse sur Google Maps.'],
  ['Les photos existent sur d’autres sites (Google Lens) ?', 1, 'Pas toujours grave pour un revendeur. Demande une photo du produit avec ton prénom sur un papier.'],
  ['Il ne répond pas clairement sur les documents CE ou de sécurité ?', 2, 'Sans documents, tu ne peux pas vendre le produit.']] },
acheteur: { t: 'Un acheteur', i: 'Tu vends un objet et quelque chose te gêne.', q: [
  ['Il veut continuer sur WhatsApp ou par e-mail ?', 2, 'Hors de l’appli, le support ne peut plus t’aider.'],
  ['Il t’a envoyé un lien pour recevoir l’argent ?', 3, 'N’ouvre pas. Pour recevoir, tu n’as rien à cliquer hors de l’appli.'],
  ['Il demande ton numéro de carte, ton code ou un code reçu par SMS ?', 3, 'Avec un code SMS, il vide ton compte.'],
  ['Il te demande d’aller à un distributeur ou de faire une recharge ?', 3, 'C’est toi qui paies, pas lui.'],
  ['Il dit avoir trop payé et veut la différence ?', 3, 'Son paiement est faux ou sera annulé. Ta différence, elle, sera vraie.'],
  ['Il accepte ton prix tout de suite, sans aucune question sur l’objet ?', 1, 'Possible, mais fréquent chez les arnaqueurs.'],
  ['Il parle d’un coursier ou d’une assurance à payer par toi ?', 3, 'Le vendeur ne paie jamais pour vendre.'],
  ['Son profil est tout neuf, sans avis ?', 1, 'Tout le monde commence un jour. Reste juste dans l’appli.']] },
formation: { t: 'Une formation', i: 'Quelqu’un te propose un cours, un coaching ou une boutique toute faite.', q: [
  ['On promet un montant : « 3 000 € par mois » ?', 3, 'Personne ne peut promettre ça honnêtement.'],
  ['On montre des ventes, mais jamais les coûts ?', 2, 'Sans les coûts, une capture d’écran ne prouve rien.'],
  ['Le prix augmente ce soir, ou il reste 3 places ?', 2, 'Un fichier vidéo n’a pas de nombre de places.'],
  ['On te propose un crédit ou un paiement en plusieurs fois ?', 3, 'S’endetter pour apprendre à gagner de l’argent est un très mauvais départ.'],
  ['Tu gagnes de l’argent en amenant d’autres personnes ?', 3, 'Ça ressemble à une pyramide. C’est interdit et tu y perds tes amis.'],
  ['Pas de nom d’entreprise, pas de partita IVA, société à l’étranger ?', 2, 'Tu ne pourras pas te faire rembourser.'],
  ['On ne te donne pas le programme avant de payer ?', 1, 'Demande la liste des leçons. Compare avec ce qui est gratuit.'],
  ['On te répond mal quand tu demandes un délai pour réfléchir ?', 2, 'Quelqu’un de sérieux te laisse le temps.']] }
};
// Fournisseurs. p = pour qui, i = partita IVA nécessaire, k = coût, a = attention
const GROSSISTES = [
{ n: 1, t: 'Pour commencer', d: 'Sans gros budget. Presque tout se fait sans partita IVA.', f: [
  { t: 'Chez toi, ta famille, tes voisins', p: 'Objets d’occasion', i: 'Non', k: '0 €', a: 'Vérifie que rien n’est cassé et que la personne est d’accord sur le prix.' },
  { t: 'Artisans et petits fabricants', p: 'Bijoux, savons, cuir, céramique, en conto vendita', i: 'À voir selon la fréquence', k: '0 € avant la vente', a: 'Trouve-les sur les marchés, Instagram et Google Maps. Écris l’accord. Les savons et cosmétiques ont des règles à part.' },
  { t: 'Vinted et Subito', u: 'https://www.subito.it', p: 'Lots à trier : cherche « lotto » ou « stock »', i: 'Non pour acheter', k: 'Prix du lot', a: 'Demande la liste et les défauts. Paie dans l’appli. Revendre souvent devient une activité.' },
  { t: 'Marchés et brocantes', p: 'Vêtements vintage, objets déco, jeux', i: 'Non pour acheter', k: '5 à 50 €', a: 'Arrive tôt, ou à la fin pour négocier. Cherche le prix sur ton téléphone avant de payer.' },
  { t: 'Printful, Printify, Gelato', u: 'https://www.printful.com/it', p: 'T-shirts, tasses et affiches avec tes dessins', i: 'Oui si la vente est régulière', k: 'Inscription gratuite, tu paies chaque pièce', a: 'Marge petite : commande un échantillon et calcule avec la livraison. Pas de personnage ou de logo connu.' }] },
{ n: 2, t: 'Quand tu vends régulièrement', d: 'Grossistes en Italie et en Europe. Prépare ta partita IVA.', f: [
  { t: 'Centergross, Bologna', u: 'https://www.centergross.com', p: 'Mode, accessoires, maison : un très grand centre de grossistes', i: 'En principe oui', k: 'Minimum selon le grossiste', a: 'Je n’ai pas trouvé les règles d’entrée exactes. Écris à infopoint@centergross.com ou regarde le site avant d’y aller.' },
  { t: 'Europages', u: 'https://www.europages.it', p: 'Annuaire pour trouver des fabricants européens', i: 'Selon l’entreprise', k: 'Recherche gratuite', a: 'C’est un annuaire, pas une garantie. Vérifie chaque entreprise.' },
  { t: 'Ankorstore', u: 'https://it.ankorstore.com', p: 'Petites marques européennes : déco, cadeaux, épicerie', i: 'Oui, réservé aux commerçants', k: 'Souvent 100 € minimum par marque', a: 'Certaines marques refusent la revente en ligne. Demande avant.' },
  { t: 'Faire', u: 'https://www.faire.com', p: 'Marques indépendantes du monde entier', i: 'Oui, réservé aux commerçants', k: 'Minimum fixé par chaque marque', a: 'Paiement à 60 jours possible : pratique, mais c’est une dette. Regarde si la marque envoie depuis l’Europe.' },
  { t: 'BigBuy', u: 'https://www.bigbuy.eu', p: 'Dropshipping et gros depuis l’Espagne', i: 'Oui', k: 'Environ 69 à 99 € par mois, plus 90 € d’inscription (à vérifier)', a: 'Beaucoup de vendeurs ont les mêmes produits. Fais le calcul avant de t’abonner.' }] },
{ n: 3, t: 'Quand tu maîtrises tes chiffres', d: 'Plus gros volumes, plus de risque. Seulement avec un produit qui se vend déjà.', f: [
  { t: 'Alibaba', u: 'https://www.alibaba.com', p: 'Fabricants, surtout en Chine', i: 'Oui, plus un numéro EORI', k: 'Souvent 50 à 500 pièces minimum', a: 'Paie seulement avec Trade Assurance, dans le site. « Verified Supplier » ne remplace pas cette protection.' },
  { t: 'CJdropshipping', u: 'https://cjdropshipping.com', p: 'Dropshipping, avec des entrepôts en Europe', i: 'Oui pour vendre', k: 'Compte gratuit, tu paies chaque commande', a: 'Choisis les produits déjà en Europe. Depuis la Chine : délais longs, douane, et règles GPSR pour toi.' },
  { t: 'Merkandi', u: 'https://merkandi.com', p: 'Invendus et fins de série en gros lots', i: 'Oui', k: 'Abonnement, prix à demander', a: 'Avis partagés. Le site met en relation, il ne garantit pas la marchandise. Demande liste, photos et facture.' },
  { t: 'Stocklear', u: 'https://www.stocklear.fr', p: 'Enchères d’invendus et de retours de grandes enseignes', i: 'Oui', k: 'Prix de l’enchère, plus frais et transport', a: 'Site français : demande s’ils livrent en Italie. Un retour client peut être cassé.' }] }
];
const VERIF = [
  ['Partita IVA italienne', 'Contrôle gratuit de l’Agenzia delle Entrate.', 'https://telematici.agenziaentrate.gov.it/VerificaPIVA/Scegli.do'],
  ['Numéro de TVA européen', 'Service officiel VIES.', 'https://ec.europa.eu/taxation_customs/vies/'],
  ['L’entreprise existe', 'Nom, adresse, activité au registre italien.', 'https://www.registroimprese.it'],
  ['Produits dangereux', 'Les produits retirés en Europe.', 'https://ec.europa.eu/safety-gate-alerts/'],
  ['Marque déposée', 'Pour ne pas copier une marque sans le savoir.', 'https://www.tmdn.org/tmview/'],
  ['Âge du site', 'Regarde la date de création (Creation date).', 'https://lookup.icann.org']
];
const MESSAGES = [
  ['Premier contact fournisseur', 'Tu demandes les prix, le minimum et un échantillon.', 'Buongiorno,\nho un piccolo progetto di vendita online e mi interessa il vostro prodotto: [nome del prodotto].\nPotete indicarmi:\n- prezzo per 10, 50 e 100 pezzi, IVA esclusa o inclusa\n- quantità minima\n- costo e tempi di spedizione\n- possibilità di acquistare un campione\nGrazie mille,\n[nome]'],
  ['Documents de sécurité', 'À demander avant d’acheter un stock.', 'Buongiorno,\nprima di ordinare avrei bisogno dei documenti del prodotto:\n- dichiarazione di conformità CE, se prevista\n- nome e indirizzo del produttore\n- persona responsabile nell’Unione Europea\n- istruzioni e avvertenze in italiano\nPotete inviarmeli via e-mail? Grazie.'],
  ['Négocier après l’échantillon', 'Tu montres que tu es sérieux, puis tu demandes un geste.', 'Buongiorno,\nho provato il campione e la qualità mi piace.\nVorrei partire con [20] pezzi. Se le vendite vanno bene, riordino ogni mese.\nPotete farmi un prezzo migliore o includere la spedizione?\nGrazie,\n[nome]'],
  ['Artisan : conto vendita', 'Tu proposes de vendre ses créations sans acheter.', 'Buongiorno,\nho visto i vostri prodotti e mi piacciono molto.\nMi occupo di video e vendita online. Vorrei proporvi una prova: scelgo 3 prodotti, faccio foto e video, e vi pago quando li vendo, con una percentuale concordata prima.\nIl primo video lo faccio gratis, così vedete come lavoro.\nPossiamo parlarne?\n[nome]'],
  ['Alibaba, en anglais', 'Même demande pour un fabricant en Chine.', 'Hello,\nI run a small online shop in Italy and I am interested in [product].\nPlease send me:\n- unit price for 1 sample, 50 and 200 pieces\n- shipping cost and time to Italy\n- CE documents and EU responsible person\n- photos of the real product and packaging\nI only pay through Alibaba Trade Assurance.\nThank you,\n[name]'],
  ['Répondre à une offre trop basse', 'Poli, court, avec un prix.', 'Ciao! A quel prezzo non riesco, ma a [20] € te lo spedisco oggi stesso.'],
  ['Refuser de sortir de l’appli', 'À envoyer, puis à ne plus discuter.', 'Ciao! Vendo solo qui sull’app, con pagamento e spedizione dell’app. Se ti interessa puoi acquistare direttamente dall’annuncio.'],
  ['Demander un avis', 'Cinq jours après la livraison.', 'Ciao [nome], spero che sia arrivato tutto bene! Se ti va, lascia una recensione, anche breve: per chi inizia come me fa una grande differenza. Se invece c’è un problema scrivimi e lo risolviamo.'],
  ['Colis en retard', 'Tu réponds avant qu’il s’énerve.', 'Ciao [nome], hai ragione, il pacco è in ritardo e mi dispiace. Ho aperto una segnalazione con il corriere. Se non arriva entro [venerdì] ti rimborso.']
];
const CRITERES = [
  ['Il est petit, léger et solide', 'Non', 'Moyen', 'Oui'], ['Je peux le vendre 3 fois son prix d’achat', 'Non', 'Presque', 'Oui'],
  ['Il règle un vrai problème ou plaît à des passionnés', 'Non', 'Un peu', 'Oui'], ['J’ai trouvé des objets déjà vendus à ce prix', 'Non', 'Peu', 'Beaucoup'],
  ['On comprend en 3 secondes en vidéo', 'Non', 'Moyen', 'Oui'], ['Pas de marque, pas de règle de sécurité spéciale', 'Risqué', 'À vérifier', 'Aucun souci'],
  ['Je peux le trouver en Italie ou en Europe', 'Non', 'Peut-être', 'Oui'], ['Peu de retours possibles (taille, casse)', 'Beaucoup', 'Quelques-uns', 'Presque aucun']
];
// Idées de départ : nom, pourquoi, notes proposées pour les 8 critères (la demande, 4e critère, reste à 0 : à vérifier soi-même)
const IDEES = [
  ['Organisateur de câbles pour bureau', 'Léger, le résultat se voit tout de suite.', [2,2,2,0,2,2,1,2]],
  ['Accessoires de pêche artisanaux', 'Des passionnés qui rachètent souvent.', [2,1,2,0,1,2,2,2]],
  ['Vêtements vintage triés à la main', 'Pièces uniques, peu de concurrence directe.', [2,2,2,0,1,1,2,0]],
  ['Porte-clés en cuir gravé', 'Cadeau, possible avec un artisan.', [2,2,1,0,2,2,2,2]],
  ['Affiches de villes italiennes', 'Impression à la demande, pas de stock.', [2,1,1,0,1,2,2,2]],
  ['Accessoires de voyage pour chien', 'Des maîtres qui dépensent, vidéos faciles.', [1,2,2,0,2,2,1,1]],
  ['Pots et supports pour petites plantes', 'Très visuel, attention à la casse.', [1,1,1,0,2,2,2,1]],
  ['Lots de livres ou manga d’occasion', 'Achat pas cher, lourd à envoyer.', [0,2,2,0,1,1,2,2]]
];
const LEXIQUE = [
  ['Bon de livraison', 'DDT', 'Le papier qui accompagne la marchandise entre professionnels.'], ['Bénéfice', 'utile', 'Ce qui reste quand tous les coûts sont payés.'],
  ['Chargeback', 'chargeback', 'La banque annule un paiement à la demande du client.'], ['Chiffre d’affaires', 'fatturato', 'Tout l’argent encaissé, avant les coûts.'],
  ['Conto vendita', 'conto vendita', 'Tu vends la marchandise d’un autre et tu le paies après la vente.'], ['Conversion', 'tasso di conversione', 'La part des visiteurs qui achètent.'],
  ['CPA', 'costo per acquisizione', 'Ce que la pub te coûte pour obtenir une commande.'], ['DAC7', 'DAC7', 'Règle qui oblige les plateformes à transmettre certaines ventes au fisc.'],
  ['Dropshipping', 'dropshipping', 'Le fournisseur envoie le produit directement à ton client.'], ['Échantillon', 'campione', 'Une pièce achetée pour vérifier la qualité.'],
  ['EORI', 'codice EORI', 'Le numéro pour importer comme professionnel.'], ['Facture', 'fattura', 'Le document officiel d’une vente. Demande-la toujours.'],
  ['Forfettario', 'regime forfettario', 'Régime fiscal simple pour les petites partite IVA.'], ['Fournisseur', 'fornitore', 'Celui à qui tu achètes.'],
  ['GPSR', 'GPSR', 'Règlement européen sur la sécurité des produits.'], ['Grossiste', 'grossista', 'Il vend en quantité, à des commerçants.'],
  ['INPS', 'contributi INPS', 'Les cotisations sociales, avec un minimum fixe par an.'], ['Marge', 'margine', 'Prix de vente moins coûts, souvent en %.'],
  ['MOQ', 'quantità minima', 'Le nombre minimum de pièces à commander.'], ['Panier moyen', 'scontrino medio', 'Le montant moyen d’une commande.'],
  ['Partita IVA', 'partita IVA', 'Le numéro d’une activité professionnelle.'], ['Rétractation', 'recesso', 'Le droit du client de changer d’avis pendant 14 jours.'],
  ['ROAS', 'ROAS', 'Chiffre d’affaires de la pub divisé par son coût.'], ['Suivi', 'tracking', 'Le numéro qui montre où est le colis.'],
  ['Trésorerie', 'liquidità', 'L’argent vraiment disponible aujourd’hui.'], ['TVA', 'IVA', 'La taxe comprise dans les prix, 22 % en général.']
];
const SOURCES = [
  ['INPS : cotisations des commerçants 2026', 'https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.02.gestioni-artigiani-e-commercianti-i-contributi-per-il-2026.html'],
  ['Réduction de 35 % en forfettario', 'https://www.partitaiva.it/contributi-inps-artigiani-commercianti-2026/'],
  ['Forfettario 2026', 'https://www.fiscoetasse.com/approfondimenti/15066-regime-forfettario-2026-tutte-le-regole.html'],
  ['Vinted, partita IVA et DAC7', 'https://www.partitaiva.it/vendere-su-vinted-serve-partita-iva/'],
  ['Colis hors d’Europe : 3 € et 2 €', 'https://www.altroconsumo.it/soldi/imposte-e-tasse/news/tassa-pacchi'],
  ['Droit de recesso depuis le 19 juin 2026', 'https://www.altroconsumo.it/vita-privata-famiglia/servizi-e-contratti/news/novita-diritto-recesso-online'],
  ['Sécurité des produits (GPSR)', 'https://www.confcommercio.it/rubriche/regolamento-gpsr'],
  ['Vinted : frais et protection', 'https://www.altroconsumo.it/vita-privata-famiglia/servizi-e-contratti/news/problemi-vinted'],
  ['Arnaques sur Subito', 'https://www.altroconsumo.it/soldi/truffe/news/truffe-su-subito'],
  ['AGCM et les influenceurs', 'https://www.open.online/2025/06/11/antitrust-istutttorie-multe-fuggaguru-influencer-marketin-chi-sono/'],
  ['TikTok Shop et partita IVA', 'https://www.eurofiscalis.com/it/partita-iva-tiktok-shop/'],
  ['Prix de Shopify', 'https://it.shopify.com/pricing']
];
