const TAUX_TVA = 20;

function calculerTotalHT(prixUnitaire, quantite) {
  return prixUnitaire * quantite;
}

function appliquerRemise(montantHT, remisePourcent) {
  return montantHT * (1 - remisePourcent / 100);
}

function calculerTTC(montantApresRemise, tauxTVA) {
  return montantApresRemise * (1 + tauxTVA / 100);
}

function formaterMontant(montant) {
  return `${montant.toFixed(2)} Ar`;
}

function afficherFacture(nomProduit, prixUnitaire, quantite, remisePourcent, tauxTVA) {
  const totalHT = calculerTotalHT(prixUnitaire, quantite);
  const montantApresRemise = appliquerRemise(totalHT, remisePourcent);
  const totalTTC = calculerTTC(montantApresRemise, tauxTVA);

  console.log(`Produit : ${nomProduit}`);
  console.log(`Prix unitaire : ${formaterMontant(prixUnitaire)}`);
  console.log(`Quantité : ${quantite}`);
  console.log(`Total HT : ${formaterMontant(totalHT)}`);
  console.log(`Après remise (${remisePourcent} %) : ${formaterMontant(montantApresRemise)}`);
  console.log(`Total TTC (TVA ${tauxTVA} %) : ${formaterMontant(totalTTC)}`);
}

// Programme principal : aucun calcul direct ici
const nomProduit = "Cahier A4";
const prixUnitaire = 2500;
const quantite = 10;
const remisePourcent = 10;

afficherFacture(nomProduit, prixUnitaire, quantite, remisePourcent, TAUX_TVA);