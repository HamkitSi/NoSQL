# MongoDB

Ce dossier regroupe mes supports de cours et mes travaux pratiques
sur MongoDB dans le cadre du module NoSQL.

L'objectif est de comprendre le fonctionnement d'une base de données
orientée documents, de manipuler les données et d'étudier les
mécanismes de réplication et de tolérance aux pannes.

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

## Organisation du dossier

```text
MongoDB/
├── Cours/
│   └── MongoDB_cours.pdf
├── TP1/
├── TP2/
│   └── Compte_rendu_TP2.pdf
└── README.md
```

