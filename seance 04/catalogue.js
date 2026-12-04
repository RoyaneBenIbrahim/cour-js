// catalogue.js
const compteurEl = document.querySelector("#compteur");
const statsZoneEl = document.querySelector("#statistiques");
const zoneTableauEl = document.querySelector("#zone-tableau");

// Fonction auxiliaire pour créer une cellule <th> ou <td> de façon sécurisée
function creerCellule(tag, texte, options = {}) {
  const cellule = document.createElement(tag);
  cellule.textContent = texte;

  if (options.colSpan) {
    cellule.colSpan = options.colSpan;
  }

  return cellule;
}

// Crée une carte statistique à partir d'un libellé et d'une valeur
function creerCarteStat(label, valeur) {
  const carte = document.createElement("div");
  carte.classList.add("stat-carte");

  const titre = document.createElement("span");
  titre.classList.add("stat-label");
  titre.textContent = label;

  const donnee = document.createElement("strong");
  donnee.classList.add("stat-valeur");
  donnee.textContent = valeur;

  carte.append(titre, donnee);
  return carte;
}

// Affiche le bloc Statistiques à partir de statistiques(liste)
function afficherStatistiques(liste) {
  const stats = statistiques(liste);
  const grille = document.createElement("div");
  grille.classList.add("stats-grille");

  grille.append(
    creerCarteStat("Nombre de produits", stats.nombreProduits),
    creerCarteStat("Valeur du stock", `${stats.valeurStock} Ar`),
    creerCarteStat("Prix moyen", `${stats.prixMoyen} Ar`),
    creerCarteStat("Nombre de ruptures", stats.nombreRuptures)
  );

  statsZoneEl.replaceChildren(grille);
}

// Construit et retourne un élément <table> pour la liste reçue
function creerTableau(liste) {
  const table = document.createElement("table");

  // En-tête
  const thead = document.createElement("thead");
  const ligneEntete = document.createElement("tr");
  const colonnes = ["Nom", "Catégorie", "Prix (Ar)", "Stock"];

  colonnes.forEach((colonne) => {
    ligneEntete.append(creerCellule("th", colonne));
  });

  thead.append(ligneEntete);
  table.append(thead);

  // Corps
  const tbody = document.createElement("tbody");

  liste.forEach((produit) => {
    const ligne = document.createElement("tr");
    if (produit.stock === 0) {
      ligne.classList.add("rupture");
    }

    ligne.append(
      creerCellule("td", produit.nom),
      creerCellule("td", produit.categorie),
      creerCellule("td", produit.prix),
      creerCellule("td", produit.stock)
    );

    tbody.append(ligne);
  });

  table.append(tbody);

  // Pied de tableau
  const tfoot = document.createElement("tfoot");
  const ligneTotal = document.createElement("tr");
  const stats = statistiques(liste);

  ligneTotal.append(
    creerCellule("td", "Valeur totale du stock", { colSpan: 3 }),
    creerCellule("td", `${stats.valeurStock} Ar`)
  );

  tfoot.append(ligneTotal);
  table.append(tfoot);

  return table;
}

// Affiche le tableau et met à jour le compteur
function afficherTableau(liste) {
  const tableau = creerTableau(liste);
  zoneTableauEl.replaceChildren(tableau);
  compteurEl.textContent = `${liste.length} produit(s) affiché(s)`;
}

// Point d'entrée global réutilisable pour mettre à jour toute la vue
function afficherCatalogue(liste) {
  afficherStatistiques(liste);
  afficherTableau(liste);
}

// Affichage initial
afficherCatalogue(produits);