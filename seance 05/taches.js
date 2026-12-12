// ==========================================
// DONNÉES (aucun accès au DOM ici)
// ==========================================
const etatInitial = typeof chargerEtat === "function"
  ? chargerEtat()
  : { taches: [], prochainId: 1 };

let taches = etatInitial.taches;
let prochainId = etatInitial.prochainId;

function persister() {
  if (typeof sauvegarderEtat === "function") {
    sauvegarderEtat(taches, prochainId);
  }
}

function validerTitre(titre) {
  if (typeof titre !== "string") {
    return "Le titre doit être une chaîne de caractères.";
  }
  const titreNettoye = titre.trim();
  if (titreNettoye.length === 0) {
    return "Le titre de la tâche ne peut pas être vide.";
  }
  if (titreNettoye.length > 100) {
    return "Le titre ne doit pas dépasser 100 caractères.";
  }
  return "";
}

function ajouterTache(titre) {
  const erreur = validerTitre(titre);
  if (erreur !== "") {
    return erreur;
  }

  taches.push({
    id: prochainId,
    titre: titre.trim(),
    terminee: false
  });
  prochainId += 1;
  persister();

  return "";
}

function basculerTache(id) {
  const tache = taches.find((item) => item.id === id);
  if (tache) {
    tache.terminee = !tache.terminee;
    persister();
  }
}

function modifierTache(id, nouveauTitre) {
  const erreur = validerTitre(nouveauTitre);
  if (erreur !== "") {
    return erreur;
  }

  const tache = taches.find((item) => item.id === id);
  if (!tache) {
    return "Tâche introuvable.";
  }

  tache.titre = nouveauTitre.trim();
  persister();
  return "";
}

function supprimerTache(id) {
  taches = taches.filter((item) => item.id !== id);
  persister();
}

function toutEffacerTaches() {
  taches = [];
  prochainId = 1;
  persister();
}

// ==========================================
// AFFICHAGE & ÉVÉNEMENTS (DOM)
// ==========================================
const formulaire = document.querySelector("#form-tache");
const champTitre = document.querySelector("#titre-tache");
const zoneErreur = document.querySelector("#erreur-tache");
const listeTaches = document.querySelector("#liste-taches");
const compteurTaches = document.querySelector("#compteur-taches");
const btnToutEffacer = document.querySelector("#btn-tout-effacer");

function mettreAJourCompteur() {
  const total = taches.length;
  const restantes = taches.filter((tache) => !tache.terminee).length;
  const motTache = restantes <= 1 ? "tâche" : "tâches";
  const motRestante = restantes <= 1 ? "restante" : "restantes";

  compteurTaches.textContent = `${restantes} ${motTache} ${motRestante} sur ${total}`;
}

function afficherTaches() {
  listeTaches.replaceChildren();

  taches.forEach((tache) => {
    const li = document.createElement("li");
    li.className = "tache-item";

    const spanTitre = document.createElement("span");
    spanTitre.textContent = tache.titre;
    spanTitre.className = tache.terminee ? "tache-titre terminee" : "tache-titre";

    const actions = document.createElement("div");
    actions.className = "actions-tache";

    const btnBasculer = document.createElement("button");
    btnBasculer.type = "button";
    btnBasculer.className = "btn-basculer";
    btnBasculer.textContent = tache.terminee ? "Rouvrir" : "Terminer";
    btnBasculer.addEventListener("click", () => {
      basculerTache(tache.id);
      afficherTaches();
    });

    const btnModifier = document.createElement("button");
    btnModifier.type = "button";
    btnModifier.className = "btn-modifier";
    btnModifier.textContent = "Modifier";
    btnModifier.addEventListener("click", () => {
      const saisie = window.prompt("Nouveau titre de la tâche :", tache.titre);
      if (saisie === null) {
        return;
      }

      const erreur = modifierTache(tache.id, saisie);
      if (erreur !== "") {
        zoneErreur.textContent = erreur;
        return;
      }

      zoneErreur.textContent = "";
      afficherTaches();
    });

    const btnSupprimer = document.createElement("button");
    btnSupprimer.type = "button";
    btnSupprimer.className = "btn-supprimer";
    btnSupprimer.textContent = "Supprimer";
    btnSupprimer.addEventListener("click", () => {
      supprimerTache(tache.id);
      afficherTaches();
    });

    actions.append(btnBasculer, btnModifier, btnSupprimer);
    li.append(spanTitre, actions);
    listeTaches.appendChild(li);
  });

  if (btnToutEffacer) {
    btnToutEffacer.disabled = taches.length === 0;
  }

  mettreAJourCompteur();
}

formulaire.addEventListener("submit", (event) => {
  event.preventDefault();

  const erreur = ajouterTache(champTitre.value);
  if (erreur !== "") {
    zoneErreur.textContent = erreur;
    champTitre.focus();
    return;
  }

  zoneErreur.textContent = "";
  champTitre.value = "";
  champTitre.focus();
  afficherTaches();
});

if (btnToutEffacer) {
  btnToutEffacer.addEventListener("click", () => {
    if (taches.length === 0) {
      return;
    }
    const confirme = window.confirm("Voulez-vous vraiment effacer toutes les tâches ?");
    if (!confirme) {
      return;
    }
    toutEffacerTaches();
    zoneErreur.textContent = "";
    afficherTaches();
  });
}

// Restauration et affichage initial
afficherTaches();