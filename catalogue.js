
// Sélection des éléments du DOM
const listeProduitsEl = document.querySelector("#liste-produits");
const compteurEl = document.querySelector("#compteur");

// Crée un élément <li> pour un produit et retourne cet élément
function creerElementProduit(produit) {
  const li = document.createElement("li");
  li.classList.add("produit");

  if (produit.stock === 0) {
    li.classList.add("rupture");
  }

  li.textContent = `${produit.nom} — ${produit.prix} Ar (stock : ${produit.stock})`;
  return li;
}

// Vide la liste, insère chaque produit et met à jour le compteur
function afficherProduits(liste) {
  listeProduitsEl.replaceChildren();

  liste.forEach((produit) => {
    const elementProduit = creerElementProduit(produit);
    listeProduitsEl.append(elementProduit);
  });

  compteurEl.textContent = `${liste.length} produit(s) affiché(s)`;
}

// Lancement de l'affichage
afficherProduits(produits);