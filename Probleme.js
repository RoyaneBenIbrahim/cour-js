let nomProduit = "Cahier"; // 'let' au lieu de 'const' car la variable est modifiée plus bas
let prixUnitaire = 2500;
const quantite = Number("3"); // Conversion explicite en nombre (ou directement 3)
const tauxTVA = 0.2;

console.log("Produit : " + nomProduit); // Parenthèse fermante ajoutée

const totalHT = prixUnitaire * quantite; // Multiplication au lieu de l'addition
const totalTTC = totalHT * (1 + tauxTVA); // Respect de la casse : tauxTVA

console.log("Total TTC : " + totalTTC); // Correction de "consol" en "console"

nomProduit = "Stylo"; // Désormais valide grâce à 'let'

const moyenne = (12 + 15) / 2; // Parenthèses pour forcer l'addition avant la division
console.log("Moyenne des deux notes : " + moyenne);