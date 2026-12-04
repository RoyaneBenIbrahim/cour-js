// tableau.js
const zoneTableauEl = document.querySelector("#zone-tableau");
const compteurEl = document.querySelector("#compteur");

// Fonction auxiliaire pour créer une cellule <th> ou <td> de façon sécurisée
function creerCellule(tag, texte, options = {}) {
  const cellule = document.createElement(tag);
  cellule.textContent = texte;

  if (options.colSpan) {
    cellule.colSpan = options.colSpan;
  }

  return cellule;
}

// Calcule la valeur totale du stock (somme des prix * stock)
function calculerValeurStock(liste) {
  return liste.reduce((total, produit) => {
    return total + (produit.prix * produit.stock);
  }, 0);
}

// Construit et retourne un élément <table> complet
function creerTableau(liste) {
  const table = document.createElement("table");

  // 1. En-tête <thead>
  const thead = document.createElement("thead");
  const ligneEntete = document.createElement("tr");
  const colonnes = ["Nom", "Catégorie", "Prix (Ar)", "Stock"];

  colonnes.forEach((titreColonne) => {
    ligneEntete.append(creerCellule("th", titreColonne));
  });

  thead.append(ligneEntete);
  table.append(thead);

  // 2. Corps <tbody>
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

  // 3. Pied de tableau <tfoot>
  const tfoot = document.createElement("tfoot");
  const ligneTotal = document.createElement("tr");
  const valeurTotale = calculerValeurStock(liste);

  ligneTotal.append(
    creerCellule("td", "Valeur totale du stock", { colSpan: 3 }),
    creerCellule("td", `${valeurTotale} Ar`)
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

// 1. Filtre les lignes déjà affichées en ajoutant/retirant la classe "cache"
function filtrerAffichage(texte) {
  const lignes = zoneTableauEl.querySelectorAll("tbody tr");
  const recherche = texte.trim().toLowerCase();
  let visibles = 0;

  lignes.forEach((ligne) => {
    const premiereCellule = ligne.querySelector("td");
    const nomProduit = premiereCellule ? premiereCellule.textContent.toLowerCase() : "";
    const correspond = nomProduit.includes(recherche);

    // true -> ajoute "cache" (masqué) ; false -> retire "cache" (visible)
    ligne.classList.toggle("cache", !correspond);

    if (correspond) {
      visibles += 1;
    }
  });

  compteurEl.textContent = `${visibles} produit(s) affiché(s)`;
}

// 2. Régénère le tableau uniquement avec les produits de la catégorie choisie
function afficherCategorie(categorie) {
  const cible = categorie.trim().toLowerCase();
  const produitsFiltres = produits.filter((produit) => {
    return produit.categorie.toLowerCase() === cible;
  });

  afficherTableau(produitsFiltres);
}

// Lancement initial
afficherTableau(produits);