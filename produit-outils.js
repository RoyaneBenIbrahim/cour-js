/**
 * Calcule le prix TTC à partir d'un prix HT et d'un taux de TVA (en %).
 */
function calculerPrixTTC(prixHT, tauxTVA) {
  return prixHT * (1 + tauxTVA / 100);
}

/**
 * Applique une remise en pourcentage sur un prix et retourne le nouveau prix.
 */
function appliquerRemise(prix, pourcentage) {
  return prix * (1 - pourcentage / 100);
}

/**
 * Valide les informations d'un produit.
 * Retourne "" si tout est valide, sinon un message d'erreur explicite.
 */
function validerProduit(nom, prix, quantite) {
  if (typeof nom !== "string" || nom.trim().length < 2) {
    return "Erreur : le nom du produit doit contenir au moins 2 caractères.";
  }

  if (typeof prix !== "number" || Number.isNaN(prix) || prix <= 0) {
    return "Erreur : le prix doit être un nombre strictement supérieur à 0.";
  }

  if (!Number.isInteger(quantite) || quantite < 0) {
    return "Erreur : la quantité doit être un entier supérieur ou égal à 0.";
  }

  return "";
}

// --- Tests pour vérifier l'affichage ---
console.log("Test valide :", JSON.stringify(validerProduit("Stylo", 500, 10))); // ""
console.log("Test nom :", validerProduit(" A ", 500, 10));
console.log("Test prix :", validerProduit("Stylo", -5, 10));
console.log("Test quantité :", validerProduit("Stylo", 500, 2.5));
console.log("Prix TTC :", calculerPrixTTC(2500, 20));
console.log("Après remise :", appliquerRemise(3000, 10));