// TP1 MongoDB : Indexation
// Compatible avec le shell mongo 4.2.24.

var db = db.getSiblingDB("sample_mflix");

// 19. Créer un index simple sur l'année.
print("Exercice 19");
printjson(db.movies.createIndex({ year: 1 }));

// 20. Afficher les index existants.
print("Exercice 20");
printjson(db.movies.getIndexes());

// 21. Comparer la même recherche avec et sans index.
// hint force le parcours choisi, sans devoir supprimer les autres index.
print("Exercice 21 : sans index");
printjson(db.movies.find({ year: 1995 }).hint({ $natural: 1 }).explain("executionStats"));
print("Exercice 21 : avec index");
printjson(db.movies.find({ year: 1995 }).hint({ year: 1 }).explain("executionStats"));

// 22. Supprimer seulement l'index simple, sans supprimer les documents.
print("Exercice 22");
printjson(db.movies.dropIndex({ year: 1 }));

// 23. Créer un index composé : année croissante, note décroissante.
print("Exercice 23");
printjson(db.movies.createIndex({ year: 1, "imdb.rating": -1 }));
// Vérifier le plan pour une recherche par année et un tri par note.
printjson(db.movies.find({ year: 1995 }).sort({ "imdb.rating": -1 }).explain("executionStats"));
