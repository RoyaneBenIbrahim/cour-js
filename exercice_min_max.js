// --- 1. Version déterministe ---
let minimum = Infinity;
let maximum = -Infinity;

for (let i = 1; i <= 10; i++) {
  const valeur = (i * 7) % 11;
  if (valeur < minimum) minimum = valeur;
  if (valeur > maximum) maximum = valeur;
}
console.log("Déterministe :", `${minimum} ${maximum}`);

// --- 2. Version interactive ---
function analyserSaisiesMinMax() {
  const nbElements = Number(prompt("Combien de nombres voulez-vous saisir ?"));

  if (!Number.isInteger(nbElements) || nbElements <= 0) {
    console.log("Nombre d'éléments invalide : veuillez saisir un entier strictement positif.");
    return;
  }

  let minSaisi = Infinity;
  let maxSaisi = -Infinity;

  for (let i = 1; i <= nbElements; i++) {
    const nombre = Number(prompt(`Entrez le nombre ${i} :`));
    if (nombre < minSaisi) minSaisi = nombre;
    if (nombre > maxSaisi) maxSaisi = nombre;
  }

  console.log(`Minimum : ${minSaisi}, Maximum : ${maxSaisi}`);
}

analyserSaisiesMinMax();

// --- 3. Fonction plusGrand(a, b) ---
function plusGrand(a, b) {
  return a > b ? a : b;
}

const premierNombre = Number(prompt("Entrez le premier nombre :"));
const deuxiemeNombre = Number(prompt("Entrez le deuxième nombre :"));
const troisiemeNombre = Number(prompt("Entrez le troisième nombre :"));

const maxTroisNombres = plusGrand(plusGrand(premierNombre, deuxiemeNombre), troisiemeNombre);
console.log(`Le maximum des trois nombres est : ${maxTroisNombres}`);