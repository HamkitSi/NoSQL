# Comparaison des performances avec et sans index

## Objectif

Le but de cette partie du TP est de comprendre l'intérêt des index dans MongoDB et leur impact sur les performances d'une requête.

Pour cette expérience, j'ai utilisé la collection `movies` de la base `sample_mflix`, qui contient 21 349 documents.

## Requête sans index

```javascript
db.movies.find({year: 1995}).hint({$natural: 1}).explain("executionStats").executionStats
```

L'utilisation de `$natural` permet de forcer MongoDB à parcourir toute la collection sans utiliser d'index.

## Requête avec index

```javascript
db.movies.find({year: 1995}).hint({year: 1, "imdb.rating": -1}).explain("executionStats").executionStats
```

Pour cette comparaison, j'ai utilisé l'index composé créé à l'exercice 23.

## Résultats obtenus

| Indicateur | Sans index | Avec index composé |
|---|---:|---:|
| Documents retournés | 372 | 372 |
| Documents examinés | 21 349 | 372 |
| Clés d'index examinées | 0 | 372 |
| Temps d'exécution | 31 ms | 1 ms |
| Type de parcours | COLLSCAN | IXSCAN + FETCH |

## Analyse

Sans index, MongoDB parcourt l'ensemble des 21 349 documents pour trouver les films sortis en 1995. Cette opération correspond à un COLLSCAN.

Avec l'index, MongoDB recherche directement les clés correspondant à l'année 1995 (IXSCAN), puis récupère les documents associés (FETCH).

On constate que seulement 372 documents sont examinés avec l'index, contre 21 349 sans index. Cela représente une diminution d'environ 98,26 %.

Le temps d'exécution passe également de 31 ms à 1 ms lors de mon test. Il faut cependant prendre en compte le fait que ce temps peut varier selon le cache et la charge du serveur.

Le nombre de documents retournés reste identique dans les deux cas.

## Conclusion

Cette expérience m'a permis de comprendre qu'un index ne modifie pas le résultat d'une requête, mais la manière dont MongoDB accède aux données.

L'indexation est particulièrement intéressante lorsque les collections contiennent beaucoup de documents. Cependant, il ne faut pas indexer systématiquement tous les champs, car les index occupent de l'espace mémoire et disque et nécessitent une maintenance lors des opérations d'écriture.