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
