// 1. Erreur de syntaxe : parenthèse fermante manquante sur console.log
// 2. Erreur d'exécution : "tauxRemise" n'est pas déclaré
// 3. Erreur de logique : on ajoute la remise au lieu de la soustraire

const prixInitial = Number(prompt("Prix initial :"));
const montantRemise = (prixInitial * tauxRemise) / 100;
const prixFinal = prixInitial + montantRemise;

console.log("Prix final : " + prixFinal;