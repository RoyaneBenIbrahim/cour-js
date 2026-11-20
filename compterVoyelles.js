function compterVoyelles(texte) {
  const voyelles = "aeiouyàâäéèêëîïôöùûü";
  const texteMinuscule = texte.toLowerCase();
  let compteur = 0;

  for (let i = 0; i < texteMinuscule.length; i++) {
    const caractere = texteMinuscule[i];

    if (voyelles.includes(caractere)) {
      compteur++;
    }
  }

  return compteur;
}

console.log(compterVoyelles("Bonjour tout le monde")); // 7
console.log(compterVoyelles("Algorithmique"));         // 6