// Vérifier que le tableau `produits` est bien disponible
console.log("Nombre de produits :", produits.length);

// 1. Calculer la valeur totale de chaque produit et du stock global
const produitsAvecValeur = produits.map((produit) => ({
  ...produit,
  valeurStock: produit.prix * produit.quantite,
}));

const valeurTotaleStock = produitsAvecValeur.reduce(
  (total, item) => total + item.valeurStock,
  0
);

console.log("Valeur totale du stock :", valeurTotaleStock);

// 2. Filtrer les produits en rupture de stock (quantite === 0)
const ruptures = produits.filter((produit) => produit.quantite === 0);
console.log("Produits en rupture :", ruptures);

// 3. Filtrer par catégorie (ex. "papeterie" ou "informatique")
const papeterie = produits.filter((produit) => produit.categorie === "papeterie");
console.log("Catégorie papeterie :", papeterie);