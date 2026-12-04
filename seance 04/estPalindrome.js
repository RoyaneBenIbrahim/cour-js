function estPalindrome(mot) {
  const texteNormalise = mot.toLowerCase();

  for (let i = 0; i < texteNormalise.length / 2; i++) {
    const caractereDebut = texteNormalise[i];
    const caractereFin = texteNormalise[texteNormalise.length - 1 - i];

    if (caractereDebut !== caractereFin) {
      return false;
    }
  }

  return true;
}

console.log(estPalindrome("radar"));  // true
console.log(estPalindrome("Kayak"));  // true
console.log(estPalindrome("bonjour"));// false