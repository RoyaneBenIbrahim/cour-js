const dividende = Number(prompt("Entrez le dividende (a) :"));
const diviseur = Number(prompt("Entrez le diviseur (b) :"));

const reste = dividende % diviseur;
const quotientEntier = (dividende - reste) / diviseur;

console.log(`Quotient entier : ${quotientEntier}`);
console.log(`Reste : ${reste}`);