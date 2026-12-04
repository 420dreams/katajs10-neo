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


// =====================================================
// Questions de recul
//
// 1. Non, le Concorde n'est pas perdu en JS. Ma fonction part du tableau
//    avions (.map() sur chaque avion), puis compte les vols de cet avion
//    avec .filter().length. Un avion sans vol donne simplement un filter
//    vide, donc nbVols = 0. En SQL, un JOIN (INNER) part des paires
//    avion/vol qui correspondent : un avion sans vol n'a aucune paire, il
//    disparaît. Il faut un LEFT JOIN pour garder toutes les lignes de la
//    table de gauche. En JS, on contrôle explicitement de quel tableau on
//    part : partir des avions revient déjà à faire un LEFT JOIN.
//
// 2. Plus simple en SQL : les agrégats (Question 4 avec AVG, Questions 5
//    et 7 avec GROUP BY + COUNT) et le DISTINCT de la Question 6. SQL est
//    déclaratif : on décrit le résultat voulu et le moteur s'occupe du
//    comment (boucles, regroupement, dédoublonnage).
//    Plus simple en JS : la Question 7 (pas de piège du LEFT JOIN, on part
//    naturellement des avions) et les étapes de la Question 11, qu'on
//    construit pas à pas dans des variables au lieu d'imbriquer des
//    sous-requêtes. JS est impératif : on écrit chaque étape, c'est plus
//    long mais on voit exactement ce qui se passe.
//
// 3. Pour chaque vol (n vols), trouverAvion et trouverPilote parcourent
//    le tableau avions / pilotes avec .find(), et .includes() parcourt le
//    tableau des noms. Le coût est donc de l'ordre de n × (nb avions +
//    nb pilotes) : O(n × m). Avec 9 vols c'est instantané ; avec un
//    million de vols et des milliers d'avions/pilotes, ça fait des
//    milliards d'opérations. Pour améliorer, on pourrait indexer les
//    avions et les pilotes une seule fois dans un objet/Map par numéro
//    (accès en O(1)) et utiliser un Set pour le DISTINCT : on revient à
//    O(n). C'est exactement ce que fait PostgreSQL avec ses index et ses
//    algorithmes de jointure (hash join) : c'est pour ça qu'on laisse la
//    base faire les jointures plutôt que de charger un million de lignes
//    en JS.
// =====================================================
