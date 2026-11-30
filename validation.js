// projet-produits/validation.js
// Vérifie qu'un produit possède des données valides.
// Retourne "" si tout est valide, ou un message d'erreur sinon.

function validerProduit(produit) {
  if (!produit || typeof produit !== "object") {
    return "Le produit est invalide.";
  }

  if (typeof produit.nom !== "string" || produit.nom.trim() === "") {
    return "Le nom du produit est obligatoire.";
  }

  if (typeof produit.prix !== "number" || Number.isNaN(produit.prix) || produit.prix <= 0) {
    return "Le prix doit être un nombre supérieur à 0.";
  }

  if (
    typeof produit.quantite !== "number" ||
    !Number.isInteger(produit.quantite) ||
    produit.quantite < 0
  ) {
    return "La quantité doit être un entier positif ou nul.";
  }

  if (typeof produit.categorie !== "string" || produit.categorie.trim() === "") {
    return "La catégorie du produit est obligatoire.";
  }

  return "";
}