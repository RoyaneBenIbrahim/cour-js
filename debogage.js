// 1. DONNÉES : tableau d'objets représentant les produits
const produits = [
  { id: 1, nom: "Stylo", prix: 500 },
  { id: 2, nom: "Gomme", prix: 300 }
];

// 2. TRAITEMENT : fonctions qui cherchent et retournent un résultat (sans console.log)
function trouverProduitParNom(listeProduits, nomRecherche) {
  return listeProduits.find((produit) => produit.nom === nomRecherche);
}

function obtenirPrixProduit(listeProduits, nomRecherche) {
  const produitTrouve = trouverProduitParNom(listeProduits, nomRecherche);

  if (produitTrouve === undefined) {
    return null;
  }

  return produitTrouve.prix;
}

// 3. AFFICHAGE : fonctions dédiées à la sortie (console aujourd'hui, DOM plus tard)
function afficherCatalogue(listeProduits) {
  console.table(listeProduits);
}

function afficherPrixProduit(nomRecherche, prix) {
  if (prix === null) {
    console.log("Produit introuvable");
  } else {
    console.log(prix);
  }
}

// Lancement du programme
afficherCatalogue(produits);

const nomRecherche = "Règle";
const prixTrouve = obtenirPrixProduit(produits, nomRecherche);
afficherPrixProduit(nomRecherche, prixTrouve);