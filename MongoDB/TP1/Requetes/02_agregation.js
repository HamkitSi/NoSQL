// TP1 MongoDB : Agrégation
// Compatible avec le shell mongo 4.2.24.

var db = db.getSiblingDB("sample_mflix");

// 6. Regrouper les films par année et compter un document par film.
print("Exercice 6");
db.movies.aggregate([
    { $group: { _id: "$year", total: { $sum: 1 } } },
    { $sort: { _id: 1 } }
]).forEach(printjson);

// 7. Un film peut avoir plusieurs genres : unwind les sépare avant le calcul.
// avg ignore les valeurs non numériques.
print("Exercice 7");
db.movies.aggregate([
    { $unwind: "$genres" },
    { $group: { _id: "$genres", moyenne: { $avg: "$imdb.rating" } } },
    { $sort: { moyenne: -1 } }
]).forEach(printjson);

// 8. Compter les films par pays, y compris les coproductions.
print("Exercice 8");
db.movies.aggregate([
    { $unwind: "$countries" },
    { $group: { _id: "$countries", total: { $sum: 1 } } },
    { $sort: { total: -1 } }
]).forEach(printjson);

// 9. Compter les films par réalisateur, trier puis garder les cinq premiers.
print("Exercice 9");
db.movies.aggregate([
    { $unwind: "$directors" },
    { $group: { _id: "$directors", total: { $sum: 1 } } },
    { $sort: { total: -1 } },
    { $limit: 5 }
]).forEach(printjson);

// 10. Trier les films par note IMDb et ne garder que les champs utiles.
print("Exercice 10");
db.movies.aggregate([
    { $sort: { "imdb.rating": -1 } },
    { $project: { title: 1, "imdb.rating": 1 } }
]).forEach(printjson);
