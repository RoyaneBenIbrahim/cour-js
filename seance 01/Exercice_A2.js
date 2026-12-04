// 1. Constante nommée pour le taux de change
const TAUX_EUR_VERS_AR = 5000;

// --- Conversion 1 : Euros vers Ariary ---
const saisieEur = prompt("Entrez un montant en euros (EUR) :");
const montantEur = Number(saisieEur);

if (!Number.isNaN(montantEur) && saisieEur !== null && saisieEur.trim() !== "") {
    const resultatAr = montantEur * TAUX_EUR_VERS_AR;
    console.log(`${montantEur} EUR → ${resultatAr} Ar`);
} else {
    console.log("Erreur : Montant en euros invalide.");
}

// --- Conversion 2 : Ariary vers Euros ---
const saisieAr = prompt("Entrez un montant en ariary (Ar) :");
const montantAr = Number(saisieAr);

if (!Number.isNaN(montantAr) && saisieAr !== null && saisieAr.trim() !== "") {
    const resultatEur = montantAr / TAUX_EUR_VERS_AR;
    console.log(`${montantAr} Ar → ${resultatEur.toFixed(2)} EUR`);
} else {
    console.log("Erreur : Montant en ariary invalide.");
}