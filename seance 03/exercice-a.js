// exercice-a.js
// Ce fichier suppose que `produits.js` a été chargé juste avant avec `defer`.

// 1. Retourne une phrase décrivant un produit `p`
function decrireProduit(p) {
  return `${p.nom} : ${p.prix} Ar (stock : ${p.quantite})`;
}

// 2. Retourne le produit ayant cet `id`, ou `undefined` s'il n'existe pas
function trouverProduitParId(id) {
  return produits.find((produit) => produit.id === id);
}

// 3. Retourne les produits dont le nom contient `texte` (sans majuscule/minuscule ni espaces autour)
function rechercherParNom(texte) {
  const recherche = texte.trim().toLowerCase();
  return produits.filter((produit) =>
    produit.nom.toLowerCase().includes(recherche)
  );
}

// 4. Retourne les produits dont la quantité est strictement supérieure à 0
function produitsEnStock() {
  return produits.filter((produit) => produit.quantite > 0);
}

// 5. Retourne les produits appartenant à la catégorie donnée
function filtrerParCategorie(categorie) {
  const cible = categorie.trim().toLowerCase();
  return produits.filter(
    (produit) => produit.categorie.toLowerCase() === cible
  );
}

// 6. Retourne les produits dont le prix est entre `min` et `max` (inclus)
function filtrerParPrix(min, max) {
  return produits.filter(
    (produit) => produit.prix >= min && produit.prix <= max
  );
}

// ==========================================
// Programme de test (le seul qui affiche)
// ==========================================
console.log("Test 1 - trouverProduitParId(99) :", trouverProduitParId(99));
console.log('Test 2 - rechercherParNom("cl") :', rechercherParNom("cl"));
console.log('Test 3 - rechercherParNom("CL ") :', rechercherParNom("CL "));
console.log("Test 4 - produitsEnStock().length :", produitsEnStock().length);
console.log("Test 5 - filtrerParPrix(1000, 20000) :", filtrerParPrix(1000, 20000));