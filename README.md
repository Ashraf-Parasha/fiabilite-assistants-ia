# Fiabilité des assistants d’intelligence artificielle

Projet proposé et suivi en cours par le professeur Jean Noël Mattéi. Données fournies dans le cadre de son enseignement.

[Rapport français · 11 pages](fr/rapport.pdf) · [Carnet Python FR](fr/analyse.ipynb) · [Code](analyse.py)

Pour 75 minutes de retard sur un trajet à 80 €, la bonne règle se trouve en deuxième position. La réponse enregistrée propose pourtant 80 € au lieu de 20 €. Ce cas permet d’isoler trois risques liés à l’orientation, à la sélection des sources et à la justification des réponses.

Le classifieur oriente correctement 251 messages sur 300. Au seuil choisi en validation, il en traite automatiquement 144, avec 5 erreurs. Sur 21 autres questions avec référence, BM25 retrouve la bonne procédure 20 fois au premier rang et 21 fois dans les trois premiers résultats.

## Reliability of Artificial Intelligence Assistants

Course project proposed and supervised by Professor Jean Noël Mattéi, who provided the course data.

[English report · 11 pages](en/rapport.pdf) · [Python notebook EN](en/analyse.ipynb) · [Code](analyse.py)

A passenger paid €80 and arrived 75 minutes late. The correct rule ranked second, yet the recorded answer proposed €80 instead of €20. The study separates routing, document ranking and support for each individual claim.

The classifier correctly routed 251 of 300 messages. The validation threshold automated 144 cases with five errors. On a separate set of 21 queries with references, BM25 ranked 20 correct rules first and all 21 in the top three.

## Reproduction / Replication

Python 3.12 · Node.js 24

```sh
python -m pip install -r requirements.txt
python analyse.py
node test.js
```

- Les 36 questions de test sont des exemples écrits pour ce projet. Le moteur local utilise des fiches reformulées. Les JSON de contrôle contiennent les résultats de calcul, les rangs et les tests. Sans Node.js, la commande Python seule affiche les résultats archivés.
- The 36 examples are original test fixtures. The local engine uses rewritten cards. The JSON files store computed metrics, ranks and test fixtures. Without Node.js, the default Python command only reads saved results.
- Pour réestimer les modèles sur les données du cours, les personnes disposant du ZIP original peuvent lancer `python analyse.py "/path/to/course.zip"`. Les fichiers pédagogiques et les réponses originales ne sont pas distribués.
- Holders of the course archive can use the same command to rerun the model fits. Course files and original responses are excluded.
- Sources LaTeX et figures dans chaque dossier de langue. Run `tectonic rapport.tex` in either language folder. The optional [Manim code](animations/scenes.py) uses manimlib 0.2.0, cairocffi, Pillow, Matplotlib, DejaVu Sans and FFmpeg.

RailNova est fictive. Extension indépendante pour le portfolio avec assistance IA. Les observations sur Qwen portent sur deux sorties préenregistrées. Aucune requête à un modèle externe.

RailNova is fictional. This independent AI-assisted portfolio extension examines two recorded Qwen outputs. No model API is used.
