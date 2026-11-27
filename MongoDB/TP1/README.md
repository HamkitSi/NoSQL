# TP1 : Prise en main de MongoDB

L'objectif du TP est de manipuler une base documentaire, de construire des requêtes et de comprendre l'intérêt des index.

## Environnement

- Windows avec WSL Ubuntu 20.04
- MongoDB shell 4.2.24, port 27017
- Base `sample_mflix`, collection `movies`
- 21 349 documents observés après importation

## Lancer MongoDB

Depuis PowerShell :

```powershell
wsl -d Ubuntu-20.04
```

Depuis Ubuntu :

```bash
sudo service mongod start
mongo --port 27017
```

Si la base est absente, quitter le shell MongoDB et importer l'archive depuis Ubuntu :

```bash
curl https://atlas-education.s3.amazonaws.com/sampledata.archive -o sampledata.archive
mongorestore --archive=sampledata.archive --port=27017 --nsInclude="sample_mflix.*"
```

Ne pas réimporter inutilement une base déjà présente.

## Organisation des requêtes

| Partie | Fichier | Exercices |
|---|---|---|
| Filtrage et projection | `01_filtrage_projection.js` | 1 à 5 |
| Agrégation | `02_agregation.js` | 6 à 10 |
| Mises à jour | `03_mises_a_jour.js` | 11 à 14 |
| Requêtes complexes | `04_requetes_complexes.js` | 15 à 18 |
| Indexation | `05_indexation.js` | 19 à 23 |

## Exécution

Depuis le dossier TP1 dans Ubuntu (hors shell MongoDB) :

```bash
mongo --port 27017 sample_mflix Requetes/01_filtrage_projection.js
mongo --port 27017 sample_mflix Requetes/02_agregation.js
mongo --port 27017 sample_mflix Requetes/03_mises_a_jour.js
mongo --port 27017 sample_mflix Requetes/04_requetes_complexes.js
mongo --port 27017 sample_mflix Requetes/05_indexation.js
```

Les sorties de certaines requêtes sont longues. Les scripts affichent les résultats avec `forEach(printjson)` pour permettre leur lecture hors du shell interactif.

Attention : la partie 3 modifie les données, supprime le champ poster et ajoute 100 votes à chaque exécution. La partie 5 crée et supprime des index. Ne pas relancer ces scripts sans vérifier l'état de la base.

## Résultats

La [comparaison des index](Resultats/comparaison_index.md) est à compléter avec les mesures du terminal. Les scripts n'ont pas été testés sur le serveur local depuis ce dépôt.

Les exercices suivent l'énoncé. Pour le 15, le filtrage numérique a été ajouté et une variante avec les titres est proposée en commentaire. Pour le 17, une vérification du tableau est ajoutée au `$where`. Pour le 21, `hint()` impose les deux plans comparés.
