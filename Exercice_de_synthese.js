// 1. Déclaration des données et taux dans des constantes nommées
const NOM_PRODUIT = "Cahier A4";
const PRIX_UNITAIRE_HT = 2500;
const QUANTITE = 10;
const TAUX_REMISE = 0.10; // 10 %
const TAUX_TVA = 0.20;    // 20 %

// 2. Calculs dans l'ordre chronologique (remise avant TVA)
const totalHT = PRIX_UNITAIRE_HT * QUANTITE;
const montantRemise = totalHT * TAUX_REMISE;
const totalHTApresRemise = totalHT - montantRemise;
const montantTVA = totalHTApresRemise * TAUX_TVA;
const totalTTC = totalHTApresRemise + montantTVA;

// 3. Affichage de la fiche produit avec 2 décimales
console.log(`=== Fiche Produit : ${NOM_PRODUIT} ===`);
console.log(`Total HT : ${totalHT.toFixed(2)}`);
console.log(`Montant de la remise (10 %) : -${montantRemise.toFixed(2)}`);
console.log(`Total HT après remise : ${totalHTApresRemise.toFixed(2)}`);
console.log(`Montant TVA (20 %) : +${montantTVA.toFixed(2)}`);
console.log(`Total TTC : ${totalTTC.toFixed(2)}`);