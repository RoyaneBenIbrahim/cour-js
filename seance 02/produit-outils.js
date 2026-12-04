// produits-outils.js

// Calcule les indicateurs clés à partir d'une liste de produits
function statistiques(liste) {
  const nombreProduits = liste.length;

  if (nombreProduits === 0) {
    return {
      nombreProduits: 0,
      valeurStock: 0,
      prixMoyen: 0,
      nombreRuptures: 0
    };
  }

  const valeurStock = liste.reduce((total, produit) => {
    return total + (produit.prix * produit.stock);
  }, 0);

  const sommePrix = liste.reduce((total, produit) => {
    return total + produit.prix;
  }, 0);

  const prixMoyen = Math.round(sommePrix / nombreProduits);

  const nombreRuptures = liste.filter((produit) => produit.stock === 0).length;

  return {
    nombreProduits,
    valeurStock,
    prixMoyen,
    nombreRuptures
  };
}

// Fonctions utilitaires réutilisables pour la séance 5 (filtrage / recherche)
function filtrerParTexte(liste, texte) {
  const terme = texte.trim().toLowerCase();
  if (!terme) {
    return liste;
  }
  return liste.filter((produit) => produit.nom.toLowerCase().includes(terme));
}

function filtrerParCategorie(liste, categorie) {
  if (!categorie || categorie === "toutes") {
    return liste;
  }
  const cible = categorie.trim().toLowerCase();
  return liste.filter((produit) => produit.categorie.toLowerCase() === cible);
}