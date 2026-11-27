# TP NoSQL : CouchDB et MapReduce

Ce TP découvre CouchDB en mode centralisé, puis utilise MapReduce pour analyser une collection de 278 films et effectuer des calculs matriciels.

## Les trois rapports

- [01. Découverte de CouchDB](01_Decouverte_CouchDB.pdf) : modèle documentaire, API REST et importation massive.
- [02. Comprendre MapReduce](02_Comprendre_MapReduce.pdf) : Map, Sort, Shuffle, Reduce, films par année et par acteur.
- [03. Exercices MapReduce](03_Exercices_MapReduce.pdf) : matrice creuse, normes et produit matrice-vecteur.

## Démonstration interactive

[MapReduce étape par étape (HTML)](demo.html) : télécharger puis ouvrir le fichier dans un navigateur. Les boutons permettent de visualiser Map, le tri/regroupement et Reduce, par année ou par acteur, sans installation. Sur GitHub, le lien affiche le code source ; pour exécuter la page, ouvrir le fichier localement ou utiliser GitHub Pages.

## Installation (Windows)

1. Télécharger Apache CouchDB depuis https://couchdb.apache.org/#download.
2. Installer le serveur, configurer un administrateur et un seul nœud (Single Node).
3. Ouvrir http://localhost:5984/_utils/ (Fauxton).
4. Vérifier depuis PowerShell : `curl.exe -u admin http://localhost:5984/`.

Les commandes suivantes demandent le mot de passe de l’administrateur. Ne jamais le placer dans le dépôt.

## Reproduire les expériences

Récupérer `films_couchdb.json` fourni par le professeur (objet JSON contenant un tableau `docs`) et le placer dans le dossier courant. Le fichier du cours n’est pas inclus dans cette archive afin de ne pas republier les données sans autorisation. Exécuter depuis le dossier contenant les fichiers :

```powershell
curl.exe -u admin -X PUT http://localhost:5984/films_tp
curl.exe -u admin -X POST http://localhost:5984/films_tp/_bulk_docs -H "Content-Type: application/json" --data-binary "@films_couchdb.json"
curl.exe -u admin http://localhost:5984/films_tp
curl.exe -u admin -X PUT http://localhost:5984/matrices
curl.exe -u admin -X POST http://localhost:5984/matrices/_bulk_docs -H "Content-Type: application/json" --data-binary "@matrice.json"
```

Sur une base neuve, on attend 278 films et 4 documents matriciels. Ne pas réimporter dans les mêmes bases sans gérer les révisions existantes.

Les fichiers `vues_films.json` et `vues_matrices.json` permettent de créer les vues directement par API (sur des bases sans ces documents de conception) :

```powershell
curl.exe -u admin -X PUT http://localhost:5984/films_tp/_design/statistiques -H "Content-Type: application/json" --data-binary "@vues_films.json"
curl.exe -u admin -X PUT http://localhost:5984/matrices/_design/calculs -H "Content-Type: application/json" --data-binary "@vues_matrices.json"
curl.exe -u admin "http://localhost:5984/films_tp/_design/statistiques/_view/films_par_annee?group=true"
curl.exe -u admin "http://localhost:5984/films_tp/_design/statistiques/_view/films_par_acteur?group=true"
curl.exe -u admin "http://localhost:5984/matrices/_design/calculs/_view/normes?group=true"
curl.exe -u admin "http://localhost:5984/matrices/_design/calculs/_view/produit_matrice_vecteur?group=true"
```

Pour observer Map seul, remplacer `group=true` par `reduce=false`. Les vues sont également accessibles dans Fauxton.

## Résultats du TP

- Films par année : 1936 → 2 ; 1940 → 3 ; 1950 → 2.
- Films par acteur : Adam Driver → 4 ; Al Pacino → 7.
- Sommes des carrés : (20, 9, 1, 0). Normes : (√20, 3, 1, 0).
- Produit M × W avec W = (1, 2, 3, 4) : (14, 12, 4, 0).

Ces extraits proviennent des résultats obtenus dans CouchDB ; la racine carrée est calculée après Reduce. La matrice et W sont des exemples choisis pour le TP.

## Sources

Énoncé du TP, vidéos 1 et 2 du cours et manipulations locales. Documentation de référence : https://docs.couchdb.org/.
