// TP1 MongoDB : Filtrer et projeter les données
// Compatible avec le shell mongo 4.2.24.

var db = db.getSiblingDB("sample_mflix");

// 1. Afficher cinq films sortis depuis 2015.
// $gte signifie supérieur ou égal. Sans tri, ce ne sont pas forcément les plus récents.
print("Exercice 1");
db.movies.find({ year: { $gte: 2015 } }).limit(5).forEach(printjson);

// 2. Trouver les comédies. Le tableau genres doit contenir Comedy.
print("Exercice 2");
db.movies.find({ genres: "Comedy" }).forEach(printjson);

// 3. Films sortis entre 2000 et 2005 inclus.
// La projection conserve le titre, l'année et _id (par défaut).
print("Exercice 3");
db.movies.find({ year: { $gte: 2000, $lte: 2005 } }, { title: 1, year: 1 }).pretty().forEach(printjson);

// 4. Le tableau doit contenir les deux genres, pas seulement l'un des deux.
print("Exercice 4");
db.movies.find({ genres: { $all: ["Drama", "Romance"] } }, { title: 1, genres: 1 }).forEach(printjson);

// 5. Rechercher un champ absent, et non un champ contenant null.
print("Exercice 5");
db.movies.find({ rated: { $exists: false } }, { title: 1 }).forEach(printjson);
