// ==========================================
// 1. CONSTANTES ET DONNÉES DE DÉPART
// ==========================================
const CLE_STORAGE = "produits-v1";

const PRODUITS_INITIAUX = [
    { id: 1, nom: "Ordinateur portable", prix: 850, quantite: 5, categorie: "Informatique" },
    { id: 2, nom: "Souris sans fil", prix: 25.5, quantite: 18, categorie: "Accessoires" },
    { id: 3, nom: "Ramette papier A4", prix: 6.9, quantite: 40, categorie: "Bureautique" },
    { id: 4, nom: "Écran 24 pouces", prix: 179, quantite: 7, categorie: "Informatique" }
];

// ==========================================
// 2. SÉLECTION DES ÉLÉMENTS DU DOM
// ==========================================
const formAjout = document.getElementById("form-ajout");
const inputNom = document.getElementById("nom");
const inputPrix = document.getElementById("prix");
const inputQuantite = document.getElementById("quantite");
const selectCategorie = document.getElementById("categorie");
const erreurMsg = document.getElementById("erreur-msg");

const inputRecherche = document.getElementById("recherche");
const selectFiltreCategorie = document.getElementById("filtre-categorie");
const btnReset = document.getElementById("btn-reset");

const tbodyProduits = document.getElementById("liste-produits");
const messageVide = document.getElementById("message-vide");
const compteurEl = document.getElementById("compteur");

// ==========================================
// 3. GESTION DU LOCALSTORAGE (AVEC SÉCURITÉ)
// ==========================================
function sauvegarderProduits(liste) {
    localStorage.setItem(CLE_STORAGE, JSON.stringify(liste));
}

function chargerProduits() {
    try {
        const brut = localStorage.getItem(CLE_STORAGE);
        if (!brut) {
            return [...PRODUITS_INITIAUX];
        }
        const parsed = JSON.parse(brut);
        // Vérifie que la donnée est bien un tableau non corrompu
        if (!Array.isArray(parsed)) {
            throw new Error("Format de stockage invalide");
        }
        return parsed;
    } catch (erreur) {
        console.warn("Stockage corrompu détecté, restauration des produits par défaut.", erreur);
        // On ignore le stockage corrompu et on repart sur les données de départ
        return [...PRODUITS_INITIAUX];
    }
}

// État global de l'application
let produits = chargerProduits();

// ==========================================
// 4. VALIDATION D'UN PRODUIT
// ==========================================
function validerProduit(produit) {
    if (!produit.nom || produit.nom.trim().length < 2) {
        return "Le nom du produit doit contenir au moins 2 caractères.";
    }
    if (Number.isNaN(produit.prix) || produit.prix <= 0) {
        return "Le prix doit être un nombre strictement positif.";
    }
    if (!Number.isInteger(produit.quantite) || produit.quantite < 0) {
        return "La quantité doit être un nombre entier positif ou nul.";
    }
    if (!produit.categorie) {
        return "Veuillez sélectionner une catégorie.";
    }
    return null; // Aucune erreur
}

// ==========================================
// 5. FILTRAGE ET AFFICHAGE
// ==========================================
function obtenirProduitsFiltres() {
    const terme = inputRecherche.value.trim().toLowerCase();
    const catSelectionnee = selectFiltreCategorie.value;

    return produits.filter((produit) => {
        const correspondNom = produit.nom.toLowerCase().includes(terme);
        const correspondCat = catSelectionnee === "Toutes" || produit.categorie === catSelectionnee;
        return correspondNom && correspondCat;
    });
}

function afficherProduits() {
    const listeAffichee = obtenirProduitsFiltres();

    // Mise à jour du compteur selon la liste affichée
    const nb = listeAffichee.length;
    compteurEl.textContent = `${nb} ${nb > 1 ? "produits affichés" : "produit affiché"}`;

    // Vider le tableau avant de le reconstruire
    tbodyProduits.innerHTML = "";

    if (nb === 0) {
        messageVide.hidden = false;
        return;
    }
    messageVide.hidden = true;

    listeAffichee.forEach((produit) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${echapperHTML(produit.nom)}</td>
            <td>${echapperHTML(produit.categorie)}</td>
            <td>${produit.prix.toFixed(2)} €</td>
            <td>${produit.quantite}</td>
            <td>
                <button type="button" class="btn btn-danger" data-id="${produit.id}">
                    Supprimer
                </button>
            </td>
        `;
        tbodyProduits.appendChild(tr);
    });
}

// Petite fonction de sécurité contre l'injection HTML (XSS)
function echapperHTML(texte) {
    const div = document.createElement("div");
    div.textContent = texte;
    return div.innerHTML;
}

// ==========================================
// 6. ÉVÉNEMENTS (AJOUT, FILTRES, SUPPR, RESET)
// ==========================================

// (a) Ajout de produit
formAjout.addEventListener("submit", (event) => {
    event.preventDefault();

    const nouveauProduit = {
        id: Date.now(), // Identifiant unique basé sur le timestamp
        nom: inputNom.value.trim(),
        prix: parseFloat(inputPrix.value),
        quantite: parseInt(inputQuantite.value, 10),
        categorie: selectCategorie.value
    };

    const erreur = validerProduit(nouveauProduit);
    if (erreur) {
        erreurMsg.textContent = erreur;
        return;
    }

    erreurMsg.textContent = "";
    produits.push(nouveauProduit);
    sauvegarderProduits(produits);
    formAjout.reset();
    afficherProduits();
});

// (b) Recherche en direct à chaque frappe
inputRecherche.addEventListener("input", afficherProduits);

// (c) Filtre par catégorie
selectFiltreCategorie.addEventListener("change", afficherProduits);

// (d) Suppression par ligne (délégation d'événements)
tbodyProduits.addEventListener("click", (event) => {
    if (event.target.matches("button[data-id]")) {
        const idASupprimer = Number(event.target.dataset.id);
        produits = produits.filter((p) => p.id !== idASupprimer);
        sauvegarderProduits(produits);
        afficherProduits();
    }
});

// (e) Bouton Réinitialiser
btnReset.addEventListener("click", () => {
    produits = [...PRODUITS_INITIAUX];
    sauvegarderProduits(produits);
    inputRecherche.value = "";
    selectFiltreCategorie.value = "Toutes";
    afficherProduits();
});

// ==========================================
// 7. INITIALISATION AU CHARGEMENT
// ==========================================
afficherProduits();