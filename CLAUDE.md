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

## Goûts de l'utilisateur (vidéos de référence qu'il a envoyées ; s'inspirer, ne pas copier)
- **Réf. 1, tuto « monter ses vidéos avec Claude »** : mot en cours surligné, calé sur la voix.
- **Réf. 2, « Sans Limites », motivation en français (292 000 likes en 2 jours)** : une métaphore simple dès la première seconde (goutte d'eau et pierre), images réalistes puis silhouettes orange lumineuses sur fond noir, une image nouvelle à chaque phrase, transitions fluides plutôt que coupes, phrases très courtes, une seule couleur d'accent, mot clé en italique coloré, texte en haut de l'écran.
- À appliquer à la série : sous-titres calés au mot avec Whisper, mot clé en rouge, une image par phrase, mouvements de caméra qui s'enchaînent.

## Deuxième format : motivation en italien (test, modèle : `generatore/mot1/`)
- 100 % italien aussi. Compte séparé de l'horreur. Style : début réaliste, puis silhouettes cyan sur fond noir, or pour la réussite. Une métaphore simple, « tu », question finale avec réponse courte.
- Narrateur : `voce/narratore.wav` (voix synthétique inventée, type jeune et énergique). **Ne jamais cloner la voix d'un créateur réel.**
- Ordre : `voce/narratore.py`, `voce/scegli.py`, accélération légère, `voce/parole.py` (mots calés avec Whisper), `audio_mot.py`, `render_ep.js`.
- `voce/parole.py` est à utiliser aussi pour les prochains épisodes d'horreur.

### Motivation : corrections de l'utilisateur (modèle à suivre : `generatore/mot2/`)
- **Voix** : homme agressif, qui engueule comme un coach, au micro. Ne plus utiliser `narratore.wav` ni `coach.wav` (voir plus bas).
- **Structure obligatoire** : 1) un vrai phénomène concret (nature, objet) où rien ne se voit au début, puis le résultat éclate ; 2) le lien avec la personne qui fait un petit effort chaque jour ou abandonne trop tôt ; 3) la claque ; 4) question avec réponse courte.
- S'inspirer de la référence sans reprendre son exemple ni ses images. Déjà utilisés : clés et porte, graine sous l'asphalte.
- Durée : plus de 60 secondes. Musique dure (`audio_mot2.py`).
- **VOIX DU COACH REFUSÉE : priorité n°1 avant la prochaine vidéo de motivation.** Avis de l'utilisateur sur « L'asfalto » : images, animations et sons parfaits, à garder ; seule la voix ne va pas. Ne pas refaire « L'asfalto ».
  - Accent : on dirait un étranger qui parle italien. Il faut un vrai Italien natif.
  - Hauteur : pas assez grave pour motiver. `voce/coach.wav` mesure environ 240 Hz, trop haut pour un homme. Viser environ 100 à 140 Hz, avec une voix grave dès le départ, sans la baisser artificiellement. La mesure faite sur la vidéo de référence était sans doute faussée par la musique : ne plus s'y fier.
  - Ne plus utiliser `coach.wav`. Essayer aussi d'autres moteurs de voix que Qwen3-TTS (licence commerciale à vérifier).
  - Whisper vérifie les mots, pas l'accent, et Claude n'entend pas : envoyer 3 extraits courts (10 s) et attendre le choix de l'utilisateur AVANT de fabriquer la vidéo.
  - Giulia et Luca (horreur) restent validés.
  - **3 voix envoyées, choix de l'utilisateur en attente** : `video/prova-3-voci.mp4`, sons bruts dans `generatore/voce/candidati/`. Voix 1 (122 Hz, posée) et 3 (137 Hz, dure, graffiata) : Qwen3-TTS VoiceDesign, `crea_design.py` graine 13. Voix 2 (90 Hz) : voix prédéfinie italienne `im_nicola` de Kokoro (Apache-2.0, `crea_kokoro.py`), rendue plus vivante avec Qwen3-TTS Base (`crea_clone_kokoro.py`). Aucune n'est baissée artificiellement.
  - **Réf. 3 (voix)** : créateur italien, face caméra, environ 119 Hz, calme, direct, comme un grand frère, environ 2,4 mots par seconde. Reprendre cet esprit, ne pas cloner sa voix.
