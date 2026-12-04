// exercice-b.js

// 1. Somme de prix * quantite pour chaque produit de la liste
function valeurDuStock(liste) {
  if (!Array.isArray(liste) || liste.length === 0) {
    return 0;
  }

  return liste.reduce((total, produit) => total + produit.prix * produit.quantite, 0);
}

// 2. Prix moyen des produits (0 si la liste est vide)
function prixMoyen(liste) {
  if (!Array.isArray(liste) || liste.length === 0) {
    return 0;
  }

  const sommePrix = liste.reduce((total, produit) => total + produit.prix, 0);
  return sommePrix / liste.length;
}

// 3a. Produit avec le prix le plus élevé (undefined si la liste est vide)
function produitLePlusCher(liste) {
  if (!Array.isArray(liste) || liste.length === 0) {
    return undefined;
  }

  return liste.reduce((maxProduit, produit) =>
    produit.prix > maxProduit.prix ? produit : maxProduit
  );
}

// 3b. Produit avec le prix le plus bas (undefined si la liste est vide)
function produitLeMoinsCher(liste) {
  if (!Array.isArray(liste) || liste.length === 0) {
    return undefined;
  }

  return liste.reduce((minProduit, produit) =>
    produit.prix < minProduit.prix ? produit : minProduit
  );
}

// 4. Nombre de produits dont la quantité est égale à 0
function compterRuptures(liste) {
  if (!Array.isArray(liste) || liste.length === 0) {
    return 0;
  }

  return liste.reduce(
    (compteur, produit) => (produit.quantite === 0 ? compteur + 1 : compteur),
    0
  );
}

// 5. Objet comptant le nombre de produits par catégorie : { categorie: nombre }
function compterParCategorie(liste) {
  if (!Array.isArray(liste) || liste.length === 0) {
    return {};
  }

  return liste.reduce((compteurs, produit) => {
    const cat = produit.categorie;
    compteurs[cat] = (compteurs[cat] || 0) + 1;
    return compteurs;
  }, {});
}

// 6. Objet regroupant toutes les statistiques sur la liste
function statistiques(liste) {
  return {
    valeurStock: valeurDuStock(liste),
    prixMoyen: prixMoyen(liste),
    produitLePlusCher: produitLePlusCher(liste),
    produitLeMoinsCher: produitLeMoinsCher(liste),
    ruptures: compterRuptures(liste),
    parCategorie: compterParCategorie(liste),
  };
}

// ==========================================
// Tests sur `produits` et sur une liste vide
// ==========================================
console.log("Valeur du stock :", valeurDuStock(produits));
console.log("Prix moyen :", prixMoyen(produits));
console.log("Produit le plus cher :", produitLePlusCher(produits));
console.log("Produit le moins cher :", produitLeMoinsCher(produits));
console.log("Nombre de ruptures :", compterRuptures(produits));
console.log("Par catégorie :", compterParCategorie(produits));
console.log("Statistiques complètes :", statistiques(produits));

console.log("Statistiques liste vide :", statistiques([]));