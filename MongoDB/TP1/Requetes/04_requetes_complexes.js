// TP1 MongoDB : Requêtes complexes
// Compatible avec le shell mongo 4.2.24.

var db = db.getSiblingDB("sample_mflix");

// 15. Calculer la décennie en retirant le reste de la division par 10.
// La correction du TP retourne la note maximale, sans le titre du film.
// On conserve son principe, mais on filtre les années et notes numériques
// pour éviter les erreurs de calcul ou les maxima sur des chaînes de caractères.
print("Exercice 15");
db.movies.aggregate([
    { $match: { year: { $type: "number" }, "imdb.rating": { $type: "number" } } },
    { $project: {
        title: 1,
        decade: { $subtract: ["$year", { $mod: ["$year", 10] }] },
        "imdb.rating": 1
    } },
    { $group: { _id: "$decade", maxRating: { $max: "$imdb.rating" } } },
    { $sort: { _id: 1 } }
]).forEach(printjson);

// Variante : retourner aussi les titres de tous les films ex aequo.
// Le tri précède le regroupement pour récupérer la note maximale avec $first.
// Cette variante est laissée en commentaire pour ne pas modifier la sortie du TP.
/*
db.movies.aggregate([
    { $match: { year: { $type: "number" }, "imdb.rating": { $type: "number" } } },
    { $project: { title: 1, decade: { $subtract: ["$year", { $mod: ["$year", 10] }] }, rating: "$imdb.rating" } },
    { $sort: { rating: -1 } },
    { $group: { _id: "$decade", maxRating: { $first: "$rating" }, films: { $push: { title: "$title", rating: "$rating" } } } },
    { $project: { maxRating: 1, films: { $filter: { input: "$films", as: "film", cond: { $eq: ["$$film.rating", "$maxRating"] } } } } },
    { $sort: { _id: 1 } }
]).forEach(printjson);
*/

// 16. Le symbole ^ indique le début du titre.
print("Exercice 16");
db.movies.find({ title: /^Star/ }, { title: 1 }).forEach(printjson);

// 17. Version du TP avec $where, protégée contre un tableau absent.
print("Exercice 17");
db.movies.find({ $where: "Array.isArray(this.genres) && this.genres.length > 2" }, { title: 1, genres: 1 }).forEach(printjson);
// Alternative sans JavaScript côté serveur :
// db.movies.find({ "genres.2": { $exists: true } }, { title: 1, genres: 1 });

// 18. Rechercher Nolan dans le tableau directors.
print("Exercice 18");
db.movies.find({ directors: "Christopher Nolan" }, { title: 1, year: 1, "imdb.rating": 1 }).forEach(printjson);
