// =====================================================
// Kata JS 10 — Pilotes, avions et vols
// Les questions du TP 7, en JavaScript.
// Suis les TODO dans l'ordre. pilotes, avions et vols viennent de avion.js.
// Chaque fonction RETOURNE son résultat : les affichages sont en bas du fichier.
// =====================================================


// ---------- Partie 1 — Sur une seule table ----------

// TODO 1 — Question 1
// Les numéros des pilotes en service et les villes de départ de leurs vols.
// Retourne un tableau d'objets { numPil, villeDep }.
function pilotesEtVillesDepart() {
  return vols.map((vol) => ({ numPil: vol.numPil, villeDep: vol.villeDep }))
}


// TODO 2 — Question 2
// Les vols au départ d'Oslo allant à Paris et décollant avant 18 heures.
// Retourne les vols entiers.
function volsOsloParis() {
  return vols.filter(
    (vol) => vol.villeDep === "Oslo" && vol.villeAr === "Paris" && vol.heureDep < 18
  )
}


// ---------- Partie 2 — Jointures et calculs ----------

// TODO 3 — Les jointures
// trouverPilote(3) retourne l'objet du pilote numéro 3.
// trouverAvion(4) retourne l'objet de l'avion numéro 4.
function trouverPilote(numPil) {
  return pilotes.find((pilote) => pilote.numPil === numPil)
}

function trouverAvion(numAvion) {
  return avions.find((avion) => avion.numAvion === numAvion)
}


// TODO 4 — Question 3
// Les villes de départ des vols des pilotes habitant à Nice.
// Retourne un tableau de villes.
function villesDepartPilotesNice() {
  return vols
    .filter((vol) => trouverPilote(vol.numPil).adresse === "Nice")
    .map((vol) => vol.villeDep)
}


// TODO 5 — Question 4
// a. dureeVol(vol) retourne la durée d'un vol, en heures.
// b. dureeMoyenneVersParis() retourne le temps moyen d'un vol à destination de Paris.
function dureeVol(vol) {
  return vol.heureAr - vol.heureDep
}

function dureeMoyenneVersParis() {
  const volsVersParis = vols.filter((vol) => vol.villeAr === "Paris")
  let total = 0
  for (const vol of volsVersParis) {
    total += dureeVol(vol)
  }
  return total / volsVersParis.length
}


// TODO 6 — Question 5
// Le nombre de vols de chaque pilote.
// Retourne un tableau d'objets { nomPil, nbVols }.
function nombreDeVolsParPilote() {
  return pilotes.map((pilote) => ({
    nomPil: pilote.nomPil,
    nbVols: vols.filter((vol) => vol.numPil === pilote.numPil).length,
  }))
}


// TODO 7 — Question 6
// Le nom des pilotes qui ont volé sur un avion localisé à Paris,
// chaque nom une seule fois. Retourne un tableau de noms.
function pilotesAvionsDeParis() {
  const noms = []
  for (const vol of vols) {
    const avion = trouverAvion(vol.numAvion)
    if (avion.loc === "Paris") {
      const nom = trouverPilote(vol.numPil).nomPil
      if (!noms.includes(nom)) {
        noms.push(nom)
      }
    }
  }
  return noms
}


// TODO 8 — Question 7
// Pour chaque avion, son nom et le nombre de vols effectués,
// y compris les avions qui n'ont fait aucun vol.
// Retourne un tableau d'objets { nomAvion, nbVols }.
function nombreDeVolsParAvion() {
  return avions.map((avion) => ({
    nomAvion: avion.nomAvion,
    nbVols: vols.filter((vol) => vol.numAvion === avion.numAvion).length,
  }))
}


// ---------- Affichages (ne pas modifier) ----------

console.log("Question 1")
console.table(pilotesEtVillesDepart())

console.log("Question 2")
console.table(volsOsloParis())

console.log("Question 3")
console.table(villesDepartPilotesNice())

console.log("Question 4")
console.log(dureeMoyenneVersParis())

console.log("Question 5")
console.table(nombreDeVolsParPilote())

console.log("Question 6")
console.table(pilotesAvionsDeParis())

console.log("Question 7")
console.table(nombreDeVolsParAvion())


// ---------- Pour aller plus loin ----------

// Question 8 — Pour chaque pilote, la somme des capacités des avions de ses vols.
function capaciteParPilote() {
  return pilotes.map((pilote) => {
    let capacite = 0
    for (const vol of vols) {
      if (vol.numPil === pilote.numPil) {
        capacite += trouverAvion(vol.numAvion).capacite
      }
    }
    return { nomPil: pilote.nomPil, capacite }
  })
}

// Question 9 — Les pilotes qui n'ont fait aucun vol.
function pilotesSansVol() {
  return pilotes.filter((pilote) => !vols.some((vol) => vol.numPil === pilote.numPil))
}

// Question 10 — Les vols qui partent de la ville où habite leur pilote.
function volsDepuisChezSoi() {
  return vols.filter((vol) => vol.villeDep === trouverPilote(vol.numPil).adresse)
}

// Question 11 — Le pilote qui a la plus longue durée totale de vol.
function piloteLePlusLongTemps() {
  // 1. La somme des durées de vol par pilote
  const durees = pilotes.map((pilote) => {
    let dureeTotale = 0
    for (const vol of vols) {
      if (vol.numPil === pilote.numPil) {
        dureeTotale += dureeVol(vol)
      }
    }
    return { nomPil: pilote.nomPil, dureeTotale }
  })

  // 2. Le plus grand
  let meilleur = durees[0]
  for (const d of durees) {
    if (d.dureeTotale > meilleur.dureeTotale) {
      meilleur = d
    }
  }
  return meilleur
}

console.log("Question 8")
console.table(capaciteParPilote())

console.log("Question 9")
console.table(pilotesSansVol())

console.log("Question 10")
console.table(volsDepuisChezSoi())

console.log("Question 11")
console.log(piloteLePlusLongTemps())