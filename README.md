# Fiabilité des assistants d’intelligence artificielle

Projet proposé et suivi en cours par le professeur Jean Noël Mattéi. Données fournies dans le cadre de son enseignement.

[Rapport français · 11 pages](fr/rapport.pdf) · [Carnet Python FR](fr/analyse.ipynb) · [Code](analyse.py)

Pour 75 minutes de retard sur un trajet à 80 €, la bonne règle se trouve en deuxième position. La réponse enregistrée propose pourtant 80 € au lieu de 20 €. Ce cas permet d’isoler trois risques liés à l’orientation, à la sélection des sources et à la justification des réponses.

## Du TP à l’extension personnelle

J’ai repris les 1 500 demandes en anglais et les trois lots fournis en cours. Les modèles apprennent sur 900 messages. Le F1 macro sur 300 autres guide le choix de la représentation. En TP, les mots seuls devancent les mots associés à leurs paires. Pour le portfolio, j’ai comparé les mots seuls aux fragments de 3 à 5 caractères. J’ai ensuite réentraîné les deux modèles retenus sur les 1 200 messages hors test.

| Même test de 300 demandes | Bien orientées | Exactitude | F1 macro |
|---|---:|---:|---:|
| TP · mots entiers | 227 | 75,67 % | 0,741 |
| Extension · fragments de mots | 251 | 83,67 % | 0,832 |

Les fragments corrigent 41 erreurs et en introduisent 17, soit un gain net de 24 demandes. Cette comparaison est rétrospective. Le lot de test du TP était déjà connu et couvre 30 situations.

- **Orientation automatique.** Au seuil de 0,35 choisi sur le lot de validation, le second modèle oriente 144 dossiers, dont 5 vers le mauvais service. Un agent examine les 156 autres.
- **Recherche documentaire.** Sur 21 questions distinctes, filtrer les fiches par le service prédit conserve la bonne fiche dans les trois premières 21 fois avec le modèle du TP et 19 fois avec les fragments. Sans ce filtre, BM25 la classe première 20 fois et dans les trois premières 21 fois.
- **Réponse.** Les deux sorties de Qwen fournies en cours illustrent des erreurs possibles. Elles ne permettent pas d’estimer un taux de fiabilité général.

## Reliability of Artificial Intelligence Assistants

Course project proposed and supervised by Professor Jean Noël Mattéi, who provided the course data.

[English report · 11 pages](en/rapport.pdf) · [Python notebook EN](en/analyse.ipynb) · [Code](analyse.py)

A passenger paid €80 and arrived 75 minutes late. The correct rule ranked second, yet the recorded answer proposed €80 instead of €20. The study separates routing, document ranking and support for each individual claim.

## From coursework to the portfolio study

The original split contains 900 training messages, 300 validation messages and 300 test messages. Selection uses validation macro F1. In class, whole words outperformed words combined with adjacent pairs. For the portfolio I compared whole words with three- to five-character fragments. Both selected models were then refitted on all 1,200 non-test messages.

| Same 300 test requests | Correctly routed | Accuracy | Macro F1 |
|---|---:|---:|---:|
| Coursework · whole words | 227 | 75.67% | 0.741 |
| Extension · character fragments | 251 | 83.67% | 0.832 |

Fragments corrected 41 errors and introduced 17, a net gain of 24. This retrospective comparison reuses the coursework test set, which covers 30 scenarios.

- **Automatic routing.** At the 0.35 validation threshold, the second model routes 144 requests, including five mistakes. An agent reviews the remaining 156.
- **Retrieval.** On 21 separate questions, filtering by predicted team keeps the right procedure in the top three 21 times with the coursework model and 19 times with fragments. Without that filter BM25 ranks it first 20 times and in the top three all 21 times.
- **Answers.** The two recorded Qwen outputs illustrate possible errors. They cannot establish an overall reliability rate.

## Reproduction / Replication

Python 3.12 · Node.js 24

```sh
python -m pip install -r requirements.txt
python analyse.py
node test.js
```

- Les 36 questions de test sont des exemples écrits pour ce projet. Le moteur local utilise des fiches reformulées. Les JSON de contrôle contiennent les résultats de calcul, les rangs et les tests. Sans Node.js, la commande Python vérifie la cohérence des résultats archivés.
- The 36 examples are original test fixtures. The local engine uses rewritten cards. The JSON files store computed metrics, ranks and test fixtures. Without Node.js, the default Python command checks the saved results for consistency.
- Pour réestimer les modèles sur les données du cours, les personnes disposant du ZIP original peuvent lancer `python analyse.py "/path/to/course.zip"`. Les trois CSV doivent être à la racine du ZIP. La commande recalcule les résultats du TP et de l’extension dans `metrics.json`. Les fichiers pédagogiques et les réponses originales restent privés.
- Holders of the course archive can use the same command to rerun the model fits. The three CSVs must be at the archive root. The command rebuilds both sets of results in `metrics.json`. The course materials and original replies remain private.
- Sources LaTeX et figures dans chaque dossier de langue. Run `tectonic rapport.tex` in either language folder. The optional [Manim code](animations/scenes.py) uses manimlib 0.2.0, cairocffi, Pillow, Matplotlib, DejaVu Sans and FFmpeg.

RailNova est fictive. Extension indépendante pour le portfolio avec assistance IA. Les observations sur Qwen portent sur deux sorties préenregistrées. Aucune requête à un modèle externe.

RailNova is fictional. This independent AI-assisted portfolio extension examines two recorded Qwen outputs. No model API is used.
