const TAUX_REMISE = 10;

const prixInitial = Number(prompt("Prix initial :"));
const montantRemise = (prixInitial * TAUX_REMISE) / 100;
const prixFinal = prixInitial - montantRemise;

console.log(`Prix final : ${prixFinal}`);