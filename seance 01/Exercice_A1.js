// 1. Définition des constantes pour éviter les "nombres magiques"
const FACTEUR_FAHRENHEIT = 9 / 5;
const DECALAGE_FAHRENHEIT = 32;
const ZERO_ABSOLU_CELSIUS = 273.15;

// 2. Saisie et conversion explicite
const saisieCelsius = prompt("Entrez une température en °C :");
const celsius = Number(saisieCelsius);

// 3. Vérification et calculs
if (!Number.isNaN(celsius) && saisieCelsius !== null && saisieCelsius.trim() !== "") {
    const fahrenheit = (celsius * FACTEUR_FAHRENHEIT) + DECALAGE_FAHRENHEIT;
    const kelvin = celsius + ZERO_ABSOLU_CELSIUS;

    console.log(`${celsius} °C → ${fahrenheit} °F → ${kelvin} K`);
} else {
    console.log("Erreur : Veuillez entrer une température numérique valide.");
}