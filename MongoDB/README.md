# MongoDB

Ce dossier regroupe mes supports de cours et mes travaux pratiques
sur MongoDB dans le cadre du module NoSQL.

L'objectif est de comprendre le fonctionnement d'une base de données
orientée documents, de manipuler les données et d'étudier les
mécanismes de réplication, de tolérance aux pannes et de partitionnement.

## Installation de MongoDB

Version utilisée : MongoDB 4.2.24 sous WSL (Ubuntu 20.04).

Pour accéder à Ubuntu depuis Windows :

```bash
wsl -d Ubuntu-20.04
```

Vérifier la version de MongoDB installée :

```bash
mongod --version
```

Démarrer le serveur MongoDB :

```bash
sudo service mongod start
```

Se connecter au serveur :

```bash
mongo --port 27017
```

Afficher les bases de données disponibles :

```javascript
show dbs
```

## Cours

[Consulter le cours MongoDB (PDF)](Cours/MongoDB_cours.pdf)

Le cours présente les notions suivantes :

- Introduction au NoSQL.
- Modèle documentaire et format BSON.
- Comparaison entre SQL et MongoDB.
- Requêtes, filtrage et projection.
- Pipelines d'agrégation.
- Opérations CRUD.
- Index et optimisation des requêtes.
- Réplication et partitionnement.

## TP1 : Manipulation des données

Ce premier TP repose sur la base de données sample_mflix,
qui contient notamment une collection de films.

Les manipulations portent sur :

- Le filtrage et la projection.
- Les agrégations.
- Les mises à jour des documents.
- Les requêtes complexes.
- La création d'index.
- La comparaison des performances avec et sans index.

[Accéder au TP1](TP1/)

## TP2 : Réplication et tolérance aux pannes

Ce deuxième TP consiste à mettre en place un Replica Set
composé de trois instances MongoDB et à observer son
comportement dans différentes situations.

Les expériences réalisées portent sur :

- La création d'un Replica Set.
- La réplication des données.
- Les rôles Primary, Secondary et Arbiter.
- Le basculement automatique.
- La perte et le rétablissement de la majorité.
- La confirmation des écritures avec WriteConcern.
- Les Secondaries cachés et retardés.
- La modification des priorités.
- Le basculement manuel avec rs.stepDown().
- Le blocage temporaire d'une candidature avec rs.freeze().

Le compte rendu contient les manipulations réalisées,
les résultats observés, des schémas explicatifs et les
réponses aux 45 questions du sujet.

[Consulter le compte rendu du TP2 (PDF)](TP2/Compte_rendu_TP2.pdf)

## TP3 : Partitionnement des données (Sharding)

Ce troisième TP consiste à mettre en place un cluster MongoDB
partitionné afin de comprendre comment une base de données
peut répartir ses données entre plusieurs serveurs.

Contrairement à la réplication, qui consiste à conserver plusieurs
copies des mêmes données, le partitionnement permet de distribuer
les données entre plusieurs shards afin de répartir la charge
et d'augmenter la capacité de stockage du cluster.

### Architecture mise en place

- Un Config Server sur le port 27019.
- Un routeur mongos sur le port 27017.
- Un premier shard sur le port 20004.
- Un deuxième shard sur le port 20005.
- Une collection de films partitionnée selon le champ titre.

### Manipulations réalisées

- Configuration et initialisation du Config Server.
- Configuration du routeur mongos.
- Création et initialisation des Replica Sets des deux shards.
- Activation du partitionnement sur une base et une collection.
- Choix d'une clé de partitionnement par intervalle.
- Génération et insertion d'un million de films avec Python.
- Observation de la répartition des données en temps réel.
- Observation du splitting automatique des chunks.
- Analyse des migrations de chunks entre les shards.
- Étude du fonctionnement du balancer.
- Mesure des performances d'insertion.
- Identification des documents orphelins.
- Analyse du plan d'exécution avec explain().
- Étude du mécanisme SHARDING_FILTER.

### Résultats expérimentaux

| Indicateur | Résultat |
|---|---:|
| Nombre de films insérés | 1 000 000 |
| Durée totale d'insertion | 26 min 14,66 s |
| Débit moyen d'insertion | 635 films/s |
| Nombre initial de chunks | 1 |
| Nombre final de chunks | 18 |
| Nombre de chunks par shard | 9 |
| Migrations réussies de la collection films | 6 |
| Documents orphelins détectés | 112 867 |
| Documents valides sur le shard 1 | 501 941 |
| Documents valides sur le shard 2 | 498 059 |
| Répartition logique sur le shard 1 | 50,19 % |
| Répartition logique sur le shard 2 | 49,81 % |

L'expérience a permis d'observer la répartition progressive
des données entre les deux shards, depuis une collection vide
jusqu'à une collection contenant un million de films.

L'analyse des plans d'exécution a également permis de comprendre
pourquoi le nombre de documents physiquement présents sur les
shards peut être supérieur au nombre de documents retournés
par une requête.

Le mécanisme SHARDING_FILTER permet notamment d'écarter les
documents qui n'appartiennent plus aux chunks du shard interrogé.

Le compte rendu expérimental contient les commandes utilisées,
les résultats obtenus, des tableaux comparatifs, des graphiques
d'évolution et des schémas explicatifs.

[Consulter le compte rendu du TP3 (PDF)](TP3/Compte_rendu_TP3.pdf)

## Organisation du dossier

```text
MongoDB/
├── Cours/
│   └── MongoDB_cours.pdf
├── TP1/
│   ├── Requetes/
│   │   ├── 01_filtrage_projection.js
│   │   ├── 02_agregation.js
│   │   ├── 03_mises_a_jour.js
│   │   ├── 04_requetes_complexes.js
│   │   └── 05_indexation.js
│   └── Resultats/
│       └── comparaison_index.md
├── TP2/
│   └── Compte_rendu_TP2.pdf
├── TP3/
│   └── Compte_rendu_TP3.pdf
└── README.md
```