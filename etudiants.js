// etudiants.js

// --- 1. DONNÉES ---
const etudiants = [
  { nom: "Rakoto", notes: [12, 10, 14] }, // moyenne : 12.00
  { nom: "Rasoa", notes: [15, 17, 16] },  // moyenne : 16.00
  { nom: "Andry", notes: [8, 9, 8] }      // moyenne : 8.333...
];

// --- 2. TRAITEMENT (fonctions qui retournent un résultat) ---

// Reprise de la séance 2
function attribuerMention(moyenne) {
  if (moyenne >= 16) {
    return "Très bien";
  }
  if (moyenne >= 14) {
    return "Bien";
  }
  if (moyenne >= 12) {
    return "Assez bien";
  }
  if (moyenne >= 10) {
    return "Passable";
  }
  return "Ajourné";
}

function calculerMoyenne(notes) {
  if (!Array.isArray(notes) || notes.length === 0) {
    return 0;
  }

  let somme = 0;
  for (let i = 0; i < notes.length; i++) {
    somme += notes[i];
  }

  return somme / notes.length;
}

function ajouterEtudiant(liste, nom, notes) {
  const nouvelEtudiant = {
    nom: nom,
    notes: notes
  };
  liste.push(nouvelEtudiant);
  return nouvelEtudiant;
}

function trouverMeilleur(liste) {
  if (liste.length === 0) {
    return null;
  }

  let meilleur = liste[0];
  let meilleureMoyenne = calculerMoyenne(meilleur.notes);

  for (let i = 1; i < liste.length; i++) {
    const moyenneActuelle = calculerMoyenne(liste[i].notes);
    if (moyenneActuelle > meilleureMoyenne) {
      meilleur = liste[i];
      meilleureMoyenne = moyenneActuelle;
    }
  }

  return meilleur;
}

function obtenirNomsAdmis(liste, noteMinimale = 10) {
  return liste
    .filter((etudiant) => calculerMoyenne(etudiant.notes) >= noteMinimale)
    .map((etudiant) => etudiant.nom);
}

// --- 3. AFFICHAGE ---

function afficherEtudiants(liste) {
  liste.forEach((etudiant) => {
    const moyenne = calculerMoyenne(etudiant.notes);
    const mention = attribuerMention(moyenne);
    console.log(`${etudiant.nom} : ${moyenne.toFixed(2)} (${mention})`);
  });
}

function afficherMeilleur(liste) {
  const meilleur = trouverMeilleur(liste);
  if (meilleur !== null) {
    console.log(`Meilleur : ${meilleur.nom}`);
  }
}

function afficherAdmis(liste) {
  const nomsAdmis = obtenirNomsAdmis(liste, 10);
  console.log(`Admis : ${JSON.stringify(nomsAdmis)}`);
}

// --- LANCEMENT ---
ajouterEtudiant(etudiants, "Fara", [10, 12, 12]); // moyenne : 11.333...

afficherEtudiants(etudiants);
afficherMeilleur(etudiants);
afficherAdmis(etudiants);