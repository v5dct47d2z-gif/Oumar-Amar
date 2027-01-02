# Projet : chaîne TikTok d'histoires d'horreur en italien

L'utilisateur est débutant, parle français et travaille au téléphone. Répondre en français simple.
**Claude fait tout** : histoire, voix, images, son, montage, titres et textes. L'utilisateur ne filme pas, n'enregistre pas et ne démarche personne. Il publie et envoie ses statistiques.
Public : jeunes Italiens. Vidéos 100 % en italien. Ton sombre et adulte : rien d'enfantin, pas de quiz.

## Règles de chaque épisode
1. Accroche en pleine action dans les 2 premières secondes. Pas d'intro.
2. 60 à 75 secondes, une image ou une information nouvelle toutes les 2 à 4 secondes.
3. Une révélation, puis une coupure au pire moment.
4. Finir par une question facile à répondre en commentaire, et annoncer l'épisode suivant.
5. Numéro d'épisode visible. Textes hors des zones cachées par les boutons TikTok.
6. Peur et suspense, sans sang ni violence montrée.
7. Livrer avec : texte de publication (3 à 5 hashtags), commentaire à épingler, moment de couverture.
8. Rappeler l'option « contenu généré par IA ».
9. Avec les statistiques (durée moyenne, % complet, courbe), corriger l'épisode suivant.

## Références
- Saison : `storia/stagione-1.md`
- Voix validées, à garder : `generatore/voce/giulia.wav`, `generatore/voce/luca.wav`
- Photo de profil : `immagini/profilo-voce.png`

## Fabrication d'un épisode (modèle : `generatore/ep2/`)
1. `episodio.json` : répliques (G Giulia, X le numéro, Z la fille de l'armoire, L Luca, D faux Luca).
2. `voce/clone_ep.py` (Qwen3-TTS 1.7B Base, 3 prises), puis `voce/scegli.py` (meilleures prises, `tempi.json`). Durée ajustée ensuite dans `tempi.json`.
3. `immagini.py` avec DreamShaperXL Turbo V2 **SFW** (licence openrail++). Visage de Giulia : `ep2/img/face1.jpg`, à réutiliser en image de départ.
4. `audio_ep.py`, puis `render_ep.js` (aperçu possible avec une liste d'instants).
Modèles téléchargés depuis huggingface.co, à reprendre à chaque nouvelle session.

### Depuis l'épisode 3 : niveau de qualité à garder (modèle : `generatore/ep3/`)
- Images animées avec `anima.py` (LTX-Video 2B 0.9.8 distilled, texte `t5xxl_fp16`), environ 4 min par plan : le lancer en arrière-plan. Clips réutilisables dans `generatore/clip/ep3/`.
- Écrire « serious, scared » dans les prompts : « speaks » fait sourire le personnage.
- 5 prises par réplique (`clone_ep.py ... 5`). Z et P ont une voix froide automatique, P = voix derrière la porte.
- Clips découpés en images (30 i/s, ralenti 1,25x, 1080x1920), puis `CLIP=dossier node render_ep.js`.
- Sous-titres par petits groupes de mots, respirations (`respiri`), montée sonore avant chaque révélation.

### Horreur : corrections de l'utilisateur, à appliquer dès l'épisode 4
- **Aucun écho sur les voix**, ni derrière elles. Déjà retiré de `voce/scegli.py` : ne pas en remettre, même pour le numéro ou la fille de l'armoire.
- **Giulia doit jouer selon la scène** : terrifiée quand elle a peur (souffle court, voix qui tremble, chuchotement), plus calme sinon. Indiquer l'émotion de chaque réplique dans `episodio.json`. Garder son timbre (`giulia.wav`).
- L'utilisateur va envoyer une voix en exemple : en reprendre le jeu et l'intonation, sans cloner la personne. Faire écouter un extrait court de Giulia terrifiée avant l'épisode.
- Épisodes 1 à 3 : déjà faits, l'utilisateur a déjà publié. Ne pas refaire l'épisode 1.

### Épisode 4 : fait (modèle à suivre : `generatore/ep4/`)
- Giulia refaite avec un accent plus italien : `voce/giulia2/` (calma, sussurro, terrore, pianto, mamma). Prises : `voce/clone_emo.py` (émotion `e` par réplique), score d'accent : `voce/pronuncia.py`, choix : `PRON=pron.json voce/scegli.py`. Interrogé sur cet accent et sur la voix 1, l'utilisateur a répondu « tout est carré » : garder ces voix.
- Les phrases courtes ont un score bas même avec une voix de référence : comparer sur la même phrase. Éviter « apro » (souvent mal articulé).
- Fille de l'armoire : vrai chuchotement, sans écho.
- **Vitesse** : l'utilisateur trouve 3 h beaucoup trop long. Sur ce processeur (sans bf16), les scripts passent seuls en float32, 4 fois plus rapide. Un seul gros modèle à la fois (15 Go de mémoire). Réutiliser les images existantes et recadrer. Les plans nouveaux de l'épisode 4 sont des images fixes avec mouvement de caméra, pas animées.
- Donner une estimation de temps avant de commencer.

## Goûts de l'utilisateur (vidéos de référence qu'il a envoyées ; s'inspirer, ne pas copier)
- **Réf. 1, tuto « monter ses vidéos avec Claude »** : mot en cours surligné, calé sur la voix.
- **Réf. 2, « Sans Limites », motivation en français (292 000 likes en 2 jours)** : une métaphore simple dès la première seconde (goutte d'eau et pierre), images réalistes puis silhouettes orange lumineuses sur fond noir, une image nouvelle à chaque phrase, transitions fluides plutôt que coupes, phrases très courtes, une seule couleur d'accent, mot clé en italique coloré, texte en haut de l'écran.
- À appliquer à la série : sous-titres calés au mot avec Whisper, mot clé en rouge, une image par phrase, mouvements de caméra qui s'enchaînent.

## Deuxième format : motivation en italien (test, modèle : `generatore/mot1/`)
- 100 % italien aussi. Compte séparé de l'horreur. Style : début réaliste, puis silhouettes cyan sur fond noir, or pour la réussite. Une métaphore simple, « tu », question finale avec réponse courte.
- Narrateur : `voce/mentore.wav` (voix synthétique inventée). **Ne jamais cloner la voix d'un créateur réel.**
- Ordre : `voce/narratore.py`, `voce/scegli.py`, accélération légère, `voce/parole.py` (mots calés avec Whisper), `audio_mot.py`, `render_ep.js`.
- `voce/parole.py` est à utiliser aussi pour les prochains épisodes d'horreur.

### Motivation : corrections de l'utilisateur (modèle à suivre : `generatore/mot2/`)
- **Voix** : `voce/mentore.wav` (voir plus bas). Ne plus utiliser `narratore.wav` ni `coach.wav`. Le texte, lui, reste direct et secoue la personne.
- **Structure obligatoire** : 1) un vrai phénomène concret (nature, objet) où rien ne se voit au début, puis le résultat éclate ; 2) le lien avec la personne qui fait un petit effort chaque jour ou abandonne trop tôt ; 3) la claque ; 4) question avec réponse courte.
- S'inspirer de la référence sans reprendre son exemple ni ses images. Déjà utilisés : clés et porte, graine sous l'asphalte.
- Durée : plus de 60 secondes. Musique dure (`audio_mot2.py`).
- **VOIX OFFICIELLE DE LA MOTIVATION, choisie par l'utilisateur : `voce/mentore.wav`** (« voix 1 » : grave, environ 120 Hz, posée, directe, comme un grand frère). C'est la voix par défaut de `voce/narratore.py`. Ne plus en changer sans qu'il le demande.
  - `voce/scegli.py` choisit les prises proches de 122 Hz et met un effet micro léger. Ne pas baisser ni trop accélérer la voix (débit visé : environ 2,4 mots par seconde).
  - Testée sur 3 phrases nouvelles : elle reste grave (113 à 133 Hz) et les mots sont compris. Faire 4 prises par réplique.
  - Historique : `coach.wav` (vidéo « L'asfalto ») refusée, car accent étranger et voix trop haute (240 Hz). Images, animations et sons de « L'asfalto » jugés parfaits : garder ce niveau. Refaite à sa demande avec la voix 1 et un texte plus vrai (point faible, « col tempo ») : `video/motivazione-02-asfalto-v2.mp4`. **Validée (« tout est carré »)** : même voix, même rythme pour les prochaines. Il a fait enlever la phrase « Pubblichi due video, e controlli i numeri » : ne pas la remettre.
  - L'utilisateur vérifie si le phénomène est crédible : rester scientifiquement vrai.
  - Claude n'entend pas l'accent : pour toute nouvelle voix, envoyer 3 extraits courts et attendre le choix de l'utilisateur avant de fabriquer une vidéo.
  - Giulia et Luca (horreur) restent validés.
  - Essais dans `generatore/voce/candidati/` (voix 2 et 3 non retenues).
  - **Réf. 3 (voix)** : créateur italien, face caméra, environ 119 Hz, calme, direct, comme un grand frère, environ 2,4 mots par seconde. Reprendre cet esprit, ne pas cloner sa voix.
- **Demandes de l'utilisateur pour toutes les prochaines vidéos** (modèle : `generatore/mot3/`, « L'onda », 40 s) :
  - Raconter l'histoire et attendre son « oui » avant de fabriquer quoi que ce soit.
  - Intro courte (environ 10 secondes). Durée de 40 secondes acceptée (prévenu que la rémunération TikTok demande plus d'une minute).
  - Au moment « E tu?! », la voix hausse le ton comme une engueulade, puis redevient calme. Voix choisie : `voce/mentore2/rabbia.wav` (grave, colère retenue ; `rabbia2.wav` non retenue). Script : `voce/narratore_emo.py` avec `e` = calma ou rabbia. Garder les prises énervées vers 150-190 Hz (`F0N=150`), sinon le tri prend les plus calmes.
  - Priorité à l'accent : 4 à 5 prises, score `pronuncia.py`.
  - Ne pas afficher de lieu ni de preuve (« Nazaré » refusé). Idée du popcorn refusée.
  - Photo de profil : rien de dessiné (« gamin »), images réalistes.
- **Réf. 4 (28/12/2026), voix voulue pour les prochaines motivations** : vidéo d'un autre compte TikTok, voix d'homme vive et directe, environ 157 Hz (100 à 254), environ 2,9 mots par seconde, phrases du quotidien (« 3,40 €, è tutto quello che hai »). Il a demandé de la copier exactement : refusé, ne pas cloner. Proposé à la place : une voix inventée avec la même énergie, 3 extraits à choisir avant la vidéo.
- **Changer de style (demande du 28/12/2026)** : plus de métaphore de la nature comme les 3 premières vidéos ; « Giorno 40 » (lentille d'eau) refusée. Aller vers des scènes du quotidien d'un jeune, « tu », des chiffres concrets, un peu d'humour qui pique, sans reprendre les scènes de la réf. 4. Remplace la « structure obligatoire » plus haut.
- Voix inventées `voce/candidati/amico1.wav` à `amico3.wav` : **toutes refusées (« Aucun »)**, trop lentes (1,9 mot par seconde) et trop « narrateur ». Script : `voce/design_amico.py`, giro 3 = parlé rapide de story. Le créateur de la réf. 4 aurait dit que sa voix est une IA « faite par Claude » : non vérifié, demander le nom de l'outil de voix.
- **VOIX DU NOUVEAU STYLE, choisie par l'utilisateur (« 4 ») : `voce/amico.wav`** (ex `candidati/amico4.wav`, 163 Hz, environ 3,3 mots par seconde ; 5 et 6 non retenues). Pour les motivations « vraie vie » ; `mentore.wav` reste pour les anciennes. Trier les voix par hauteur ET par timbre (3e formant sous 2700 Hz = homme).
- **Motivation 4, « 104 lunedì »** (`generatore/mot4/`, `video/motivazione-04-lunedi.mp4`, 40 s) : modèle à suivre pour le style « vraie vie ».
  - **IMAGES : silhouettes lumineuses animées sur fond noir** (cyan, rouge pour la claque, or pour la réussite), comme « L'asfalto ». Une première version avec des photos réalistes d'un homme a été refusée (« c'est quoi ces images ? ») : ne pas en remettre pour la motivation. « Changer de style » concernait l'histoire, pas les images.
  - Tout est dessiné dans `scene.js` (lit, canapé, téléphone géant, mur de 104 lundis, course) : aucun modèle d'image à lancer, donc rapide. Voix : `narratore_emo.py` avec `e` = amico, 5 prises, `f0` visé par réplique ; musique : `audio_mot4.py`.
- Idées pour plus tard : la glace (« Tu t'es arrêté à -1 », mise de côté par l'utilisateur), la rouille, la vague. Logos d'applis (TikTok, Instagram) possibles quand la phrase en parle.

## Applications (vidéos et applis : toujours attendre le « oui »)
- **Logos pour l'écran d'accueil (sa demande du 01/01/2027)** : `immagini/loghi/*.png`, un par appli (1024 x 1024). Une page claude.ai ne peut pas avoir sa propre icône sur iPhone : il passe par l'appli Raccourcis (« Ouvrir les URL », puis « Sur l'écran d'accueil », puis choisir la photo). Pour toute nouvelle appli, faire aussi son logo et donner ces étapes.
- **Ne rien fabriquer avant d'avoir expliqué l'idée et reçu un « oui » clair**, pour les vidéos comme pour les applis.
- **Appli « Apprendre le e-commerce »** : page privée https://claude.ai/artifact/R4D7rRhWGGdUPHGJH8NYcd (slug `c2ce06f7-d98b-42b2-b7c6-cce4a794c9e6`). Source dans `app/ecommerce/` : `cours.js` (26 leçons), `guides.js` (étapes, arnaques, fournisseurs, messages, lexique, sources), `app.js`, `style.css`.
  - Republier avec `publish_files` sur ce slug. Ne jamais changer les identifiants des leçons et des étapes (`d1`, `p1`...) : ils servent à la sauvegarde (collections `fait`, `ventes`, `idees`).
  - Règles et prix vérifiés le 27/12/2026. À revérifier : loi de budget 2027 (forfettario), INPS 2027, taxes sur les colis hors UE, prix Shopify, commission TikTok Shop.
- **Appli « Italiano vero » (apprendre l'italien)** : page privée https://claude.ai/artifact/MphA4XHY8Qwpxe28kjc19P (slug `a89f7a40-03aa-4362-8522-104d9112e91e`). Source dans `app/italiano/` : `parole.js` (233 mots et expressions en 10 parcours), `orale.js` (16 défis de 30 secondes, 6 dialogues, 6 discussions, 8 points d'accent, conseils, sources), `app.js`, `style.css`, `img/`.
  - L'utilisateur parle très bien italien mais n'est pas à l'aise à l'oral et manque de vocabulaire. Il veut la vraie langue des jeunes, l'accent, des conseils. Pas de leçons de débutant.
  - Style demandé (ses 3 images) : fond crème, vert foncé et terre cuite, titres avec serif, cartes blanches arrondies, photos réalistes. Titres en italien, explications en français. Ne pas afficher de faux chiffres.
  - L'identifiant d'une carte est sa position (`g1`, `g2`...) : ajouter seulement à la fin d'une liste, ne rien insérer ni supprimer. Collections : `carte`, `giorni`, `fatti`, `mie`.
  - Capacités : `db`, `sample` (discussions et corrections par Claude), `microphone`, `speech`, `tts`. Les enregistrements de l'utilisateur ne sont jamais envoyés ni gardés.
  - **Voix choisie par l'utilisateur (« 2 ») : `generatore/voce/app/uomo.wav`** (même voix que `mentore.wav`, ton naturel, environ 115 Hz). Homme, grave, jeune, accent italien. La voix de l'iPhone et celle de Claude sont refusées (« ça pue ») : ne pas les remettre. Une voix de femme seulement en option, plus tard.
  - Enregistrements : `app/italiano/testi.js` (liste des textes), puis `generatore/voce/app/registra.py` (6 textes à la fois au maximum, sinon mémoire pleine), `controlla.py` (hauteur, accent), `monta.py` (MP3 et `voce.js`). Un mot court est dit deux fois et ralenti, sinon il dure 0,3 seconde. Après tout ajout de texte : enregistrer aussi le son. 612 textes enregistrés, tous avec un son. `coppie.py` vérifie que pala/palla sonnent différemment ; lische, ghiro, capello et camino ont été retirés, car la voix les disait mal. Mots encore faibles à refaire si l'utilisateur les signale : vabbè, daje, dai, truffa, boh, fra, tipo. Seules les réponses de Claude et les mots ajoutés par l'utilisateur n'ont pas de son.
  - L'argot change : « aura » mot des jeunes 2026, « chill » 2025. À revérifier en 2027.
- **Appli « Vocabolario italiano » (B1 à C2)** : page privée https://claude.ai/artifact/LTuhGxuhKTGFktuttYn9ze (slug `9d9f7256-def2-4719-8db6-50048e4614c7`). Source dans `app/vocabolario/`. 34 domaines x 4 niveaux x 5 mots (680) et 109 expressions.
  - Style demandé (ses 3 images) : sombre, bleu nuit et violet, photos réalistes, Colisée la nuit ; mode clair au choix. Titres en italien, explications en français. Jamais de faux chiffres.
  - Contenu dans `fonte/*.txt` (12 champs séparés par `|`), puis `node monta-dati.js` (vérifie et crée `dati.js`). Ajouter seulement à la fin d'un chapitre : l'identifiant d'un mot est sa position (`psi-b1-1`). Collections : `parole`, `giorni`, `liste`, `frasi`, `profilo`. Capacités : `db`, `sample` (correction des phrases).
  - Voix : la même que « Italiano vero » (`generatore/voce/app/uomo.wav`). `testi.js` donne la liste des textes (`node testi.js pacchi` : le paquet de chacun), puis `registra.py`, `controlla.py`, `scarti.py`, `monta.py`. Sans enregistrement, le bouton de son n'apparaît pas. Les 2258 textes ont tous un son. Ne pas lancer `controlla.py` pendant `registra.py` (mémoire pleine, 5 fois plus lent). Mots rares mal dits : faire dire le mot avec l'accent marqué (« maièutica ») et vérifier avec Whisper, plus fiable que le score d'accent pour les mots seuls et les nombres. Encore faibles : efferato, velleità, elzeviro.
  - Pour cette appli, l'utilisateur a demandé une autonomie totale : ne rien lui demander.
- **Appli « Glow » (peau, visage, looksmaxxing)** : page privée https://claude.ai/artifact/Doaskce4DMdFS5WRB1LeFa (slug `67aec0ea-0cec-4a67-8208-3e4fe0a17f39`). Source dans `app/glow/` : `contenu.js` (questions, bilan, routine, zones, vrai ou faux, produits, sources), `app.js`, `style.css`, `img/`.
  - **Version 1 refusée (« C'est nul »)** : questions, trop de texte, pas d'analyse de son visage. Version 2 : selfie analysé par Claude (`ia.js` : consignes et contrôle de la réponse), points et gros plans sur SA photo, 3 actions, plan, selfie de la semaine avec avant/après, coach. Textes courts, détail seulement au toucher.
  - Essai avant de mettre en ligne : `node generatore/app/glow-prova.js dossier 1` et `2` (faux Claude, donc la vraie analyse n'est pas testée ici).
  - **Version 3 (sa demande)** : mâchoire, rétention d'eau (« gonfiore »), joues creuses, nez et symétrie en premier ; skincare au second plan, il la connaît déjà. Photos de face ET de profil. Trois scans : visage, mâchoire seule (`solo`), symétrie (`simm`). `LIVELLI` dans `ia.js` : 3 niveaux décrits, pas une note sur 10.
  - Ne jamais pousser à maigrir, à se priver d'eau ou à manger moins. Symétrie : rassurer, tous les visages ont des différences ; visage qui tombe d'un coup = 112.
  - Style demandé (son image) : noir, cartes en verre, violet, touche pêche, visage en noir et blanc à l'accueil. Titres en italien, explications en français.
  - Pas de note de beauté, pas de faux chiffres : le bilan vient des réponses, les pourcentages des cases cochées. Rien de dangereux (bone smashing, crèmes éclaircissantes, traitements sans médecin). Partie « Fiducia » pour les rejets.
  - Ne pas changer les identifiants des étapes (`g1`, `m9`, `s5`, `w1`...), zones et produits. Collections : `jours`, `semaines`, `profil`, `selfie`. Capacités : `db`, `assets` (photos), `sample` avec images. Ne jamais ouvrir ses selfies sans qu'il le demande.
  - Conseils vérifiés en décembre 2026 : adapalène sur ordonnance en Italie, peroxyde de benzoyle 5 % sans ordonnance.
- **Appli « Lingua Life » (vivre une seconde vie en italien)** : page privée https://claude.ai/artifact/KweVR9oDtaD3cnjSJ6NS9i (slug `9965c371-c9fc-4f1d-a4c3-8165f67d88f5`). Source dans `app/vita/`.
  - Idée de l'utilisateur : une vraie vie, pas une appli scolaire. Jamais de leçon pendant une discussion ; mots, corrections et tournures plus naturelles seulement après (« Dopo la conversazione »). Tout en italien, français seulement pour traduire et expliquer. Ne pas développer d'autres langues pour l'instant.
  - Ville : **Bologne** (portiques, deux tours, Piazza Maggiore), à sa demande ; Florence, que Claude avait prise à cause du dôme sur ses 6 images, a été refusée. Marco, Giulia, Lorenzo, Signor Rossi, Elena, plus Bruno au café, et des passants au hasard. Lieux : casa, scale, via, bar, piazza, parco, fermata. Plus tard, avec son « oui » : stade, restaurant, salle de sport, gare.
  - **Façon de parler (sa demande)** : italien parlé compris partout, celui des jeunes d'Émilie-Romagne. Pas de florentin (« icché », « garba », « babbo »), pas de romain ni de napolitain ; au plus un petit « mo dai », « patacca » ou « bella lì » de temps en temps. Au bar on dit « brioche », pas « cornetto ». La règle est dans `ia.js`.
  - **Le temps du jeu n'a aucun lien avec le vrai temps (sa demande)** : il avance seulement quand on agit, on peut sauter à la soirée ou au lendemain et vivre 100 journées d'affilée. Ne jamais limiter par jour réel.
  - Fichiers : `it/persone.js`, `it/luoghi.js`, `it/eventi.js` (contenu), `ia.js` (consignes à Claude et contrôle des réponses), `mondo.js` (temps, météo, rencontres, mémoire, progrès), `dati.js` (sauvegarde), `app.js` (écrans). Collections : `vita`, `persone`, `conv`, `parole`, `giorni`. Capacités : `db`, `sample`, `speech`, `microphone`, `tts`.
  - Photos : `generatore/app/vita-immagini.json` et `vita-ritagli.py` (départ : ses images), `immagini.py` avec `CFG=1` (40 à 90 s par photo au lieu de 4 min). Ne rien lancer d'autre de lourd en même temps : la mémoire est pleine.
  - Voix : 16 voix inventées, seulement pour les 117 phrases d'ouverture : `vita-testi.js`, `vita-voci.py`, `vita-monta.py`. Marco = `voce/amico.wav` (la voix « 4 » choisie par l'utilisateur), `g1` = `voce/luca.wav`. Après chaque série, `vita-scelta.py` (hauteur : les phrases courtes d'hommes sortent souvent trop aiguës, refaire 2 à 3 prises) et Whisper. Les réponses en direct se lisent ; la voix de Claude est en option, éteinte.
  - Essai avant mise en ligne : `node generatore/app/vita-prova.js dossier 1` et `2` (faux Claude, donc les vraies discussions ne sont pas testées ici).
  - Sur iPhone, l'appli Claude pose un rond « son » en bas à droite dès qu'une page joue du son (il couvrait le bouton d'envoi, signalé par l'utilisateur) : ne rien mettre à toucher dans ce coin (environ 74 px de large, 56 px de haut). Vérifié par `vita-prova.js`.
  - **Consommer peu de tokens (sa demande)** : les consignes de `ia.js` repartent à chaque message, donc les garder courtes (mesure : `node generatore/app/vita-peso.js $PWD/app/vita`). Traduction seulement quand il touche « Fr », bilan automatique à partir de 3 phrases, fiche de mot courte puis « Scheda completa » au toucher, modèle `default` et pas le plus gros.
  - **Garder et apprendre les phrases (sa demande)** : dans le bilan, « + » à côté de chaque correction et tournure plus naturelle ; onglet Parole > Frasi, « Ripassa » (10 phrases au maximum, apprise après 3 bonnes réponses). Collection `frasi`. La révision n'appelle jamais Claude : 0 token. `app.js` est entouré de `{ }` : y ajouter le code, pas dans un fichier à part.
  - **Voix et micro (signalé : « j'appuie et ça se fait pas »)** : une seule voix à la fois, les appuis répétés pendant le chargement sont ignorés, l'icône montre « arrive » / « stop », les pannes sont dites. Dans l'appli Claude sur téléphone, le micro des pages est toujours refusé : le bouton ouvre alors le clavier, qui a son micro. Essai : `node generatore/app/vita-audio-prova.js`.
- **Appli « Second Life » (évolution personnelle)** : page privée https://claude.ai/artifact/5D62nLRof5BPuZKchTMCZY (slug `22149486-0580-4a91-aa87-57643a385f6b`). Source dans `app/second/`. Première version le 31/12/2026.
  - Priorité de l'utilisateur : **repartie, communication, psychologie, spontanéité, savoir quoi répondre au bon moment**. **Pas d'espagnol** (il l'a fait enlever). Tout en français, italien et anglais en matières.
  - Style demandé (sa maquette) : noir et blanc, montagne en haut de l'accueil, 5 onglets (Accueil, Apprendre, Plan, Évolution, Profil), blanc comme seul accent, vert réservé à ce qui a progressé.
  - **Aucun faux chiffre** : tout part de zéro et sort de `motore.js`. Le niveau monte seulement avec des preuves (leçon réussie, retenue deux jours après, mission racontée, épreuve, simulation, séance). Cocher une tâche ou ouvrir l'appli ne compte pas.
  - Fichiers : `fonte/*.txt` puis `node monta.js` (crée `corsi.js`, 78 leçons), `contenuti.js` (domaines, 48 situations Réflexe, 12 simulations, missions, sport), `ia.js` (consignes à Claude et contrôle des réponses), `dati.js` (sauvegarde), `motore.js` (calculs), `schermi.js`, `pratica.js`, `corpo.js` (sport), `app.js` (navigation, actions, temps).
  - Ajouter seulement à la fin d'une liste ou d'un niveau : l'identifiant d'une leçon, d'une situation ou d'une mission est sa position. Collections : `moi`, `lecons`, `jours`, `missions`, `sport`, `epreuves`, `simulations`, `perso`, `taches`. Capacités : `db`, `sample`.
  - Claude n'est appelé que quand il touche un bouton (mentor, simulation, épreuve, avis, leçon sur mesure, futur moi). Leçons, Réflexe, révisions, sport et statistiques : 0 token. Aucun son, donc pas de rond « son » de l'appli Claude.
  - Sport : rythme lent et réaliste, pas de produits, pas de promesse. Poids visé trop bas refusé.
  - Essai avant mise en ligne, les deux parties en même temps : `node generatore/app/second-prova.js dossier 1` et `2` (faux Claude, donc les vraies réponses ne sont pas testées ici).
- **Appli « Social Intelligence » (abilità sociali, 100 % en italien)** : page privée https://claude.ai/artifact/17Ddpvo5oCrcwQeVjUDcrF (slug `00de3fca-07a5-4587-b918-a05f77972864`). Source dans `app/sociale/`. Première version le 01/01/2027.
  - Contenu : 53 leçons (ragazze 14, amicizia 11, intelligenza 10, umorismo 8, presenza 10), 200 situations réelles, 144 expressions avec leur registre, 24 simulations, 45 défis, 22 exercices à voix haute, 36 mini tests, 36 phrases prêtes pour « Cosa rispondere? ».
  - **Style « trop clean » (sa demande, 2 images : Zenrixa et affiche noir et blanc)**, remplace le noir et rouge : fond gris très clair, figures détourées en noir et blanc sombre, mot géant qui s'efface derrière, police Archivo large, boutons noirs arrondis avec flèche dans un rond blanc, **une seule couleur : orange**, beaucoup de vide. « Tu changes rien, j'aime trop le style » : garder.
  - **Ses propres photos : essayées puis refusées** (« enlève mes images ») : ne pas en remettre. Personnages inventés, beaux et bien habillés, en noir et blanc sombre, visière orange dessinée à l'accueil (`generatore/app/sociale-figure.py`).
  - « Parler avec les filles » et les filles du simulateur : femme arabe aux cheveux bouclés, inventée (sa demande). Objets : `generatore/immagini.py`, puis `generatore/app/sociale-figure.py`.
  - Pas de bouton « Pro », pas de points ni de jeu, **aucun faux chiffre** : tout part de zéro (calcul dans `motore.js`, expliqué dans l'appli).
  - Fichiers : `fonte/*.txt` puis `node monta.js` (crée `dati-corsi.js`), `contenuti.js`, `ia.js` (consignes à Claude), `dati.js` (sauvegarde), `motore.js` (calculs et programme du jour), `schermi.js`, `pratica.js`, `app.js`. Ajouter seulement à la fin d'une liste ou d'un lieu : l'identifiant est la position. Collections : `io`, `lezioni`, `situazioni`, `giorni`, `sfide`, `simulazioni`, `salvate`. Capacités : `db`, `sample`.
  - Jamais de manipulation, d'insistance ni de phrases de séducteur ; si l'autre n'est pas intéressé, on apprend à partir poliment. Le langage du corps n'est pas une science exacte. Italien des jeunes adultes compris partout ; régional signalé.
  - Claude seulement quand il touche un bouton : simulateur, « Trova le risposte », avis, analyse complète. Le reste : 0 token. Aucun son.
  - Essai avant mise en ligne, les deux parties en même temps : `node generatore/app/sociale-prova.js dossier 1` et `2` (faux Claude).
- **Jeu « Lingua Life 3D »** (« oui » reçu, première version le 01/01/2027) : page privée https://claude.ai/artifact/CQPTerLzQrYxaruDSf7p53 (slug `5c587920-10cd-4acd-b0e1-a63057937076`). Source dans `app/faenza/`. Le Lingua Life d'avant ne bouge pas.
  - Toute la vraie ville de **Faenza** (4700 x 4500 m environ, vraies rues, vrais bâtiments, vrais numéros, parc Bucci, gare), vue à la troisième personne. Façades, boutiques et habitants inventés. Rendu réaliste et cinéma : ni cartoon, ni enfantin, ni Roblox.
  - **« Le mélange » (son choix)** : on marche librement en 3D ; quand on parle à quelqu'un, l'écran passe à une belle image réaliste avec bulle, 3 réponses et « Consiglio linguistico ».
  - **Le héros est noir** (sa demande), coupe afro courte, visage rasé, veste noire, t-shirt blanc, sac à dos noir. Ses photos personnelles ne vont ni dans le jeu ni dans ce dépôt. Ce dépôt est public : ne rien y écrire sur sa vie privée.
  - Fichiers : `storie.js` (6 personnages, 12 conversations entendues, 8 passants, 6 missions), `citta.js` (ville par carrés de 200 m), `luce.js` (ciel, soleil), `gente.js` (corps, gestes, héros), `suono.js` (voix, pas, oiseaux), `gioco.js` (boucle, caméra, commandes, lieux), `schermi.js` (écrans), `ia.js` (consigne à Claude), `dati.js` (sauvegarde). Repères : mètres depuis la Torre dell'Orologio, x = est, y = nord (dans three.js : X = x, Z = -y).
  - Ajouter seulement à la fin d'une liste : l'identifiant est la position (`a0`, `m0`, `p0`). Collections : `io`, `parole`, `fatti`. Capacités : `db`, `sample`. Claude seulement quand il écrit lui-même ; tout le reste : 0 token. Aucun faux chiffre : tout part de zéro.
  - Rien à toucher en bas à droite (rond « son » de l'appli Claude). Qualité réglée toute seule selon la vitesse, et choix « légère » dans Progressi.
  - Carte : `generatore/gioco/mappa.py` (Overture Maps) crée `cose/mappa.json`. Le reste de la fabrication (façades, gestes, voitures, arbres, allègement) : `generatore/gioco/fabbrica/`. Licences à garder : `LICENZE.txt`, `crediti.js`, page Crédits (Rocketbox MIT, 100STYLE et objets CC-BY, OpenStreetMap ODbL).
  - Le chargement des images des modèles 3D passe par `<img>` (`lib/GLTFLoader.js` modifié) : la page ne peut pas lire une adresse `blob:` avec fetch.
  - Voix : `generatore/app/vita-voci.py`, `vita-scelta.py`, `vita-monta.py` avec les textes de `testi()` dans `storie.js`. Les 657 phrases italiennes dites par les habitants ont un son (deux personnes ne doivent pas dire exactement la même phrase : le son est rangé par texte) ; les réponses de Claude se lisent.
  - Essais avant mise en ligne (faux Claude) : `node generatore/gioco/prova.js dossier dialoghi|ascolto|fogli|mappa|passi|voci|guida|guida2|traffico [largeur hauteur]`, et `foto 'x,y,angle;@marco,2.3,.3'` pour des images. Trois au maximum en même temps.
  - **Conduite, comme dans GTA (sa demande)** : toutes les voitures et Vespa se prennent (garées, en circulation, laissées plus loin). `guida.js` : circulation dans les vraies rues avec les vrais sens uniques, vol (le conducteur descend et râle en italien, `FURTO` dans `storie.js`), conduite, chocs, passants qui s'écartent (`SCHIVA`). Les gens percutés meurent et la voiture ne s'arrête jamais contre eux (sa demande, remplace l'ancienne règle). Commandes : volant rouge pour monter, rond à gauche pour tourner, pédales à droite, sortie en haut des pédales ; au clavier F et H.
  - **Armes et coups, comme dans GTA (sa demande)** : `armi.js`. Bouton main = changer (mains, pistolet, mitraillette), bouton rouge = frapper ou tirer (appui long, on vise en glissant) ; au clavier C et X. 3 coups de poing ou 2 balles pour tuer, petite aide à la visée, les murs arrêtent les balles. Les gens autour fuient et crient (`PAURA` dans `storie.js`). Un personnage tué revient au bout de 50 s quand on est à plus de 45 m, pour ne pas bloquer les missions. Garder : **pas de sang, aucun enfant**, pas de police (pas demandée). Essais : `armi`, `armi2`, `armi3`, `pose`.
  - Plus de monde (sa demande) : 30 passants environ, groupes et gens sur les bancs (`popola()` dans `gioco.js`), 15 véhicules qui roulent, environ 7 000 garés, surtout sur les parkings. Moitié moins en qualité légère.
  - **Lumière (sa demande : « fades », puis « encore plus clair »)** : plein soleil d'été, ciel bien bleu, couleurs vives, ombres claires. Réglages : `colori()` et `luce()` dans `luce.js`, couleurs du sol dans `citta.js`. Ne pas revenir à la fin d'après-midi. L'herbe ne doit pas devenir fluo (effet dessin animé).
  - **Routes et stationnement (sa demande)** : routes un peu plus larges que les vraies, très peu de voitures garées au bord (elles gênent la conduite), rien en plein milieu. Dans l'ordre : `mappa.py`, `piu-auto.py`, `strade-libere.py --auto`. Ne pas remettre de voitures le long des rues.
  - **Formule 1 rouge Ferrari (sa demande)** : `sf1` dans `guida.js`, sans logo, cockpit ouvert avec le héros dedans, 370 km/h. Une sur la place au départ, une vers Via Firenze (points rouges sur le plan). Essai : `formula`.
  - **Supercars à 300 km/h et plus (sa demande)** : 3 modèles (`cose/super.json`, réglages `MOD` s85, s21, s37 dans `guida.js`), garées toujours aux mêmes endroits (`SUPER`, points noirs sur le plan) et parfois dans la circulation. Lignes droites : Via Firenze, Via Emilia. Essais : `veloce`, `supercar`.
  - **Conversations longues et variées (sa demande : « toujours les mêmes »)** : textes dans `app/faenza/fonte/` (`ascolti.txt`, `dialoghi.txt`, `passanti.txt`), puis `node fonte/monta.js` (crée `storie2.js`). Un même couple change de sujet quand on reste ; chaque personnage a plusieurs discussions à la suite (`d-bruno`, `d-bruno-1`...) ; tous les passants parlent et changent de phrase. Un texte sans enregistrement reste caché : `node fonte/monta.js tout`, `generatore/gioco/testi2.mjs`, puis les voix, puis `monta.js` sans `tout`. Ajouter seulement à la fin des fichiers. Essai : `nuovo`.
  - Pendant l'enregistrement des voix, un seul essai de navigateur à la fois (mémoire pleine sinon).
  - Idées pour la suite, avec son « oui » : intérieurs (bar, magasin), plus de missions, nuit.
