// TP1 MongoDB : Mises à jour
// Compatible avec le shell mongo 4.2.24.

var db = db.getSiblingDB("sample_mflix");

// ATTENTION : ce script modifie réellement la base locale.
// Le lancer une seule fois si l'on souhaite ajouter exactement 100 votes.

// 11. Ajouter ou remplacer le champ etat pour Jaws.
print("Exercice 11");
printjson(db.movies.updateOne({ title: "Jaws" }, { $set: { etat: "culte" } }));
db.movies.find({ title: "Jaws" }, { title: 1, etat: 1 }).forEach(printjson);

// 12. Ajouter 100 votes sans écraser la valeur initiale.
print("Exercice 12");
printjson(db.movies.updateOne({ title: "Inception" }, { $inc: { "imdb.votes": 100 } }));
db.movies.find({ title: "Inception" }, { title: 1, "imdb.votes": 1 }).forEach(printjson);

// 13. Supprimer le champ poster de tous les films, pas les documents eux-mêmes.
print("Exercice 13");
printjson(db.movies.updateMany({}, { $unset: { poster: "" } }));
print("Champs poster restants : " + db.movies.countDocuments({ poster: { $exists: true } }));

// 14. Modifier un film Titanic en conservant directors sous forme de tableau.
print("Exercice 14");
printjson(db.movies.updateOne({ title: "Titanic" }, { $set: { directors: ["James Cameron"] } }));
db.movies.find({ title: "Titanic" }, { title: 1, year: 1, directors: 1 }).forEach(printjson);
