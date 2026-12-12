const CLE_STOCKAGE_TACHES = "taches-v1";

function etatParDefaut() {
  return {
    taches: [],
    prochainId: 1
  };
}

function normaliserTache(item) {
  if (!item || typeof item !== "object" || Array.isArray(item)) {
    return null;
  }
  if (!Number.isInteger(item.id) || item.id < 1) {
    return null;
  }
  if (typeof item.titre !== "string") {
    return null;
  }
  const titreNettoye = item.titre.trim();
  if (titreNettoye.length === 0 || titreNettoye.length > 100) {
    return null;
  }
  if (typeof item.terminee !== "boolean") {
    return null;
  }

  return {
    id: item.id,
    titre: titreNettoye,
    terminee: item.terminee
  };
}

function chargerEtat() {
  try {
    const brut = localStorage.getItem(CLE_STOCKAGE_TACHES);
    if (brut === null) {
      return etatParDefaut();
    }

    const parsed = JSON.parse(brut);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return etatParDefaut();
    }

    if (!Array.isArray(parsed.taches)) {
      return etatParDefaut();
    }

    // Garde uniquement les tâches valides et évite les doublons d'id
    const idsVus = new Set();
    const tachesValides = [];
    let maxId = 0;

    for (const element of parsed.taches) {
      const tachePropre = normaliserTache(element);
      if (tachePropre && !idsVus.has(tachePropre.id)) {
        idsVus.add(tachePropre.id);
        tachesValides.push(tachePropre);
        if (tachePropre.id > maxId) {
          maxId = tachePropre.id;
        }
      }
    }

    const idCalcule = maxId + 1;
    const idStocke =
      Number.isInteger(parsed.prochainId) && parsed.prochainId >= 1
        ? parsed.prochainId
        : 1;

    return {
      taches: tachesValides,
      prochainId: Math.max(idCalcule, idStocke)
    };
  } catch (e) {
    // JSON corrompu (ex. "{oups") ou localStorage indisponible
    return etatParDefaut();
  }
}

function sauvegarderEtat(taches, prochainId) {
  try {
    const payload = JSON.stringify({
      taches: taches,
      prochainId: prochainId
    });
    localStorage.setItem(CLE_STOCKAGE_TACHES, payload);
  } catch (e) {
    // Évite de casser l'application si le stockage est plein ou bloqué
  }
}