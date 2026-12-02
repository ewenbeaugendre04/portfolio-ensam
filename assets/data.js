/* =====================================================================
   CONTENU DU PORTFOLIO — seul fichier à modifier pour le contenu.
   statut : "fait" | "en-cours" | "a-venir"
   Images : déposer dans assets/img/ puis mettre src: "assets/img/nom.jpg"
   (si src est vide, un emplacement réservé s'affiche).

   TYPES DE BLOCS disponibles dans "blocs" :
   { type:"texte",    titre, html, fond }   fond (optionnel) : "teinte" | "couleur" | "sombre"
   { type:"texte-figure" … fond } accepte aussi fond
   { type:"texte-figure", titre, html, src, legende, inverse:true/false }
   { type:"chiffres", items:[{val, label}] }
   { type:"liste",    titre, items:[...] }
   { type:"etapes",   titre, items:[{titre, texte}] }          (démarche numérotée)
   { type:"figure",   titre, src, legende }
   { type:"galerie",  titre, items:[{src, legende}] }
   { type:"videos",   titre, items:[{src:"assets/video/x.mp4", poster, legende}] }  (src vide = emplacement réservé)
   { type:"tableau",  titre, entetes:[...], lignes:[[...]] }
   { type:"equation", titre, formule, legende }
   { type:"citation", html }                                   (point clé mis en avant)
   { type:"stl3d",    titre, src:"assets/models/x.stl", legende }  (visionneuse 3D)
   { type:"widget",   nom:"map"|"matrice"|"rdm"|"courbe"|"iterations" }
   { type:"docs",     items:[{nom, lien}] }
   { type:"bilan",    titre, reussites:[...], difficultes:[...] }
   { type:"barres",   titre, unite, ref:{val,label}, items:[{label, val, alerte}] }
   ===================================================================== */

const PROFIL = {
  nom: "Ewen Beaugendre",
  accroche: "Élève ingénieur — conception mécanique, simulation & essais",
  intro: "Ce portfolio rassemble mes projets d'études, de mon BUT Génie Mécanique et Productique à mon cursus ingénieur aux Arts et Métiers. Chaque projet est détaillé étape par étape, du besoin jusqu'à la validation."
};

const ECOLES = {
  am: {
    court: "Arts et Métiers", long: "Arts et Métiers — Cycle ingénieur",
    periode: "2026 → 2029",
    texte: "Cursus ingénieur généraliste : projets de conception, simulation numérique et essais, menés en binôme sur un semestre.",
    semestres: [
      { id: "s5", label: "Semestre 5", periode: "Sept. → Déc. 2026", projets: ["pied"] }
      // { id: "s6", label: "Semestre 6", periode: "Janv. → Juin 2027", projets: [] },
    ]
  },
  but: {
    court: "BUT GMP", long: "BUT Génie Mécanique et Productique — IUT de Ville-d'Avray",
    periode: "2023 → 2026",
    texte: "Formation technologique : conception, fabrication, industrialisation. Projets à ajouter.",
    semestres: [
      // { id: "s1", label: "Semestre 1", periode: "…", projets: [] },
    ]
  }
};

/* État de l'art : 28 brevets. x = coût (-3 très coûteux → 3 peu coûteux), y = compatibilité impression 3D polymère (-3 → 3) */
const BREVETS = [
  {"n": 2, "titre": "Mécanisme de pompe", "num": "WO2025230944", "date": "29/04/2025", "lien": "https://data.inpi.fr/brevets/WO2025230944", "dep": "Össur Iceland EHF", "x": -3, "y": -3},
  {"n": 3, "titre": "Pied prothétique", "num": "FR3086860B1", "date": "10/04/2020", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR3086860B1", "dep": "École Nationale Supérieure d'Arts et Métiers", "x": 3, "y": 3},
  {"n": 4, "titre": "Plaque de pied prothétique bionique (surveillance de mouvement auto-alimentée)", "num": "WO2025217798", "date": "16/04/2024", "lien": "https://data.inpi.fr/brevets/WO2025217798", "dep": "Shenzhen Inst. of Adv. Tech. CAS", "x": -3, "y": -3},
  {"n": 5, "titre": "Pied prothétique", "num": "FR2902994A1", "date": "25/03/2009", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR2902994A1", "dep": "Tourneux Samuel", "x": 2, "y": 1},
  {"n": 6, "titre": "Pied prothétique avec plante flottante d'avant-pied", "num": "WO2012005856", "date": "08/06/2011", "lien": "https://data.inpi.fr/brevets/WO2012005856", "dep": "Freedom Innovations LLC", "x": 0, "y": -1},
  {"n": 7, "titre": "Pied prothétique étanche et procédé de fabrication", "num": "WO2026125292A1", "date": "12/06/2026", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR3169315A1", "dep": "Aqualeg", "x": 2, "y": 2},
  {"n": 8, "titre": "Ensemble pied-cheville prothétique réglable en composite", "num": "FR2658717A1", "date": "30/08/1991", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR2658717A1", "dep": "ADCRO Section Ceraval", "x": 1, "y": -1},
  {"n": 9, "titre": "Nouvelle structure de pied prothétique", "num": "FR2640499A1", "date": "22/06/1990", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR2640499A1", "dep": "Palfray Michel", "x": 2, "y": 2},
  {"n": 10, "titre": "Pied prothétique", "num": "EP3244841", "date": "14/01/2016", "lien": "https://data.inpi.fr/brevets/EP3244841", "dep": "Ability Dynamics LLC", "x": 2, "y": 2},
  {"n": 11, "titre": "Pied prothétique", "num": "EP3315099", "date": "28/10/2016", "lien": "https://data.inpi.fr/brevets/EP3315099", "dep": "Roadrunnerfoot Eng. S.R.L.", "x": 1, "y": 1},
  {"n": 12, "titre": "Structure de pied prothétique à restitution d'énergie", "num": "FR2698538A1", "date": "03/06/1994", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR2698538A1", "dep": "Proteor SA", "x": 3, "y": 2},
  {"n": 13, "titre": "Pied prothétique à cheville réglable et procédé", "num": "WO2005041819", "date": "21/10/2004", "lien": "https://data.inpi.fr/brevets/WO2005041819", "dep": "Applied Composite Technology", "x": 1, "y": 2},
  {"n": 14, "titre": "Pied prothétique à éléments de ressort espacés", "num": "EP3787551", "date": "02/11/2018", "lien": "https://data.inpi.fr/brevets/EP3787551", "dep": "Otto Bock HealthCare LP", "x": 0, "y": 0},
  {"n": 15, "titre": "Pied prothétique et prothèse pour l'extrémité inférieure", "num": "EP3487456A1", "date": "29/05/2019", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DEP3487456A1", "dep": "Radspieler Andreas", "x": 0, "y": 1},
  {"n": 16, "titre": "Structure réactive de pied prothétique", "num": "FR2734151A1", "date": "22/11/1996", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR2734151A1", "dep": "Corima", "x": 2, "y": 1},
  {"n": 17, "titre": "Support de montage reliant un membre prothétique à un pied", "num": "EP4213771A1", "date": "26/07/2023", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DEP4213771A1", "dep": "Proteor USA LLC", "x": 2, "y": 3},
  {"n": 18, "titre": "Prothèse de pied à talon réglable et plantiflexion", "num": "FR2999073", "date": "12/12/2012", "lien": "https://data.inpi.fr/brevets/FR2999073", "dep": "Proteor", "x": -1, "y": -3},
  {"n": 19, "titre": "Pied prothétique à élément d'accompagnement et d'amortissement", "num": "EP4590243A1", "date": "30/07/2025", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DEP4590243A1", "dep": "Proteor", "x": -3, "y": -2},
  {"n": 20, "titre": "Pied prothétique à rigidité médiane/latérale variable", "num": "WO2008091662", "date": "23/01/2008", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DWO2008091662A1", "dep": "Freedom Innovations LLC", "x": 2, "y": -1},
  {"n": 21, "titre": "Pied prothétique intégré comprenant un adaptateur", "num": "WO2023053138", "date": "29/09/2022", "lien": "https://data.inpi.fr/brevets/WO2023053138", "dep": "Gosakan Dr Haripriya Sumana", "x": 3, "y": 3},
  {"n": 22, "titre": "Pied prothétique bifurqué à usages multiples", "num": "WO2012009319", "date": "12/07/2011", "lien": "https://data.inpi.fr/brevets/WO2012009319", "dep": "Freedom Innovations LLC", "x": 2, "y": 0},
  {"n": 23, "titre": "Système sous vide pour pied prothétique", "num": "WO2019040837", "date": "24/08/2018", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DWO2019040837A1", "dep": "Ability Dynamics LLC", "x": 1.5, "y": 1},
  {"n": 24, "titre": "Prothèse de pied intégrée avec arc transversal", "num": "EP4245271", "date": "15/03/2023", "lien": "https://data.inpi.fr/brevets/EP4245271", "dep": "Jilin University", "x": 1, "y": 3},
  {"n": 25, "titre": "Pied artificiel", "num": "EP3793488A1", "date": "24/03/2021", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DEP3793488A1", "dep": "Mecuris GmbH", "x": 1, "y": 1},
  {"n": 26, "titre": "Pied artificiel", "num": "CH83211A", "date": "01/12/1919", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DCH83211A", "dep": "Bocksberger Oscar", "x": -1, "y": -1},
  {"n": 27, "titre": "Pied prothétique", "num": "WO2020012319A1", "date": "16/01/2020", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DWO2020012319A1", "dep": "Comité International de la Croix-Rouge (CICR)", "x": 1, "y": 3},
  {"n": 28, "titre": "Additive manufacturing produced prosthetic foot", "num": "US2016106555A1", "date": "21/04/2016", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DUS2016106555A1", "dep": "Ohio Willow Wood Co", "x": 2, "y": 3},
  {"n": 29, "titre": "Method for design and manufacture of compliant prosthetic foot", "num": "US12090067B2", "date": "21/04/2023", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DUS12090067B2", "dep": "Massachusetts Institute of Technology", "x": 3, "y": 2}
];

const PROJETS = {
  pied: {
    titre: "Pied prothétique pédiatrique",
    sousTitre: "Un pied monobloc imprimé en 3D pour un enfant amputé de 8 ans, du cahier des charges à l'essai sur banc",
    image: "assets/img/cao-hero.png",
    binome: ["Benoît Maret", "Ewen Beaugendre"],
    encadrants: "Xavier Bonnet · Pierre-Yves Rohan",
    resume: "Concevoir, dimensionner et valider un pied prothétique pour enfant fabriqué en impression 3D PLA. Il doit avoir une flèche de 23 mm sous 270 N appliqués à 20° sur l'avant-pied, et résister à 1080 N.",
    specs: [
      { val: "20°", label: "Angle de chargement" },
      { val: "270 N", label: "Charge de confort" },
      { val: "23 mm", label: "Flèche visée" },
      { val: "1080 N", label: "Charge de sécurité" }
    ],
    phases: [
      /* ---------------------------------------------------------- 01 */
      { id: "cdc", court: "Cahier des charges", titre: "Besoin & cahier des charges", statut: "fait",
        intro: "Un enfant amputé sous le genou, qui grandit, a besoin d'une prothèse abordable. Nous avons traduit ce besoin en fonctions hiérarchisées et en critères chiffrés.",
        blocs: [
          { type: "chiffres", items: [{ val: "8 ans", label: "Enfant amputé sous le genou" }, { val: "27 kg", label: "→ effort max. 1 080 N en plantiflexion" }, { val: "Pointure 35", label: "Pied de 220 mm à loger dans la chaussure" }, { val: "6 mois", label: "Durée de vie minimale visée" }] },
          { type: "texte", fond: "teinte", titre: "Le constat", html: "<p>L'utilisateur est un <b>enfant de 8 ans amputé sous le genou</b> (amputation transtibiale). Les prothèses du marché sont chères et peu adaptées à un enfant en croissance, qui doit en changer souvent. L'impression 3D permet au contraire de produire vite, sur mesure et à bas coût.</p>" },
          { type: "citation", html: "Comment concevoir, pour un enfant amputé, un pied monobloc imprimé en 3D, à moins de 500 €, qui résiste à 1 080 N sans rompre pendant 6 mois ?" },
          { type: "fast", titre: "Fonctions primaires — ce que le pied doit faire à chaque phase du pas", racine: "Marcher", branches: [
            { f: "Plantiflexion", s: ["Stabiliser", "Emmagasiner l'énergie, amortir le poids"] },
            { f: "Dorsiflexion", s: ["Restituer l'énergie", "Accrocher le sol en fin de mouvement"] }] },
          { type: "etapes", titre: "Bête à cornes", items: [
            { titre: "À qui rend-il service ?", texte: "Aux enfants amputés sous le genou, issus de familles aux moyens modestes." },
            { titre: "Sur quoi agit-il ?", texte: "Sur le quotidien de l'enfant et sa capacité à se déplacer librement et en autonomie." },
            { titre: "Dans quel but ?", texte: "Rendre la mobilité en remplaçant les petites articulations du pied par la déformation de la prothèse." }] },
          { type: "tableau", titre: "Cycle de vie : du besoin au critère", entetes: ["Phase", "Besoin", "Traduction", "Critère"], lignes: [
            ["Conception", "S'inspirer d'autres brevets pour la forme", "Forme", "Esthétique"],
            ["Fabrication", "Impression 3D", "Coût matière", "—"],
            ["Mise en place", "Se connecter à l'enfant", "Plaque carrée", "4 vis M5, entraxe 30 mm"],
            ["Utilisation", "Résister aux chocs et à la déformation", "Enfant de 27 kg", "1 080 N en restant élastique"],
            ["Maintenance", "Nettoyage", "Matériau résistant à l'eau et à la poussière", "Aucun recoin"],
            ["Stockage", "Encombrement", "Chaussure pointure 35", "22 × 7 × 11 cm (L × l × h)"],
            ["Vieillissement", "Usure quotidienne", "Frottements et déformations sur différents sols", "Durée de vie de 6 mois"],
            ["Fin de vie", "Recyclage", "Matériau recyclable", "—"]] },
          { type: "pieuvre", titre: "Analyse fonctionnelle externe — diagramme pieuvre", centre: "Pied prothétique", fp: { id: "FP1", label: "Se déplacer (course, saut)", a: "Enfant amputé", b: "Sol" }, fc: [
            { id: "FC1", label: "Fabrication", detail: "Être fabriqué en impression 3D — 1 pièce" },
            { id: "FC2", label: "Coût", detail: "Coût matière + procédé < 500 €" },
            { id: "FC3", label: "Environnement", detail: "Résister à l'environnement — 0 fissure" },
            { id: "FC4", label: "Durée de vie", detail: "6 mois minimum avant dégradation" },
            { id: "FC5", label: "Confort", detail: "Flèche < 23 mm, sans douleur" },
            { id: "FC6", label: "Dimensions", detail: "Entrer dans une chaussure (220 mm)" }] },
          { type: "fast", titre: "Analyse fonctionnelle interne — diagramme FAST", racine: "Marcher", branches: [
            { f: "Se lier à l'emboîture à l'endroit de l'amputation", s: ["Assurer la liaison mécanique", "Positionner le pied"] },
            { f: "Transmettre les efforts au sol", s: ["Résister à l'effort (1 080 N)", "Section"] },
            { f: "Reproduire le déroulé du pas", s: ["Rigidité du matériau", "Restituer l'énergie"] },
            { f: "Assurer le contact avec le sol", s: ["Hauteur du pied", "Répartition talon / avant-pied"] },
            { f: "Durer 6 mois", s: ["Éviter la rupture de fatigue"] },
            { f: "Être imprimable en 3D", s: ["Limiter les supports", "Alléger la pièce"] }] },
          { type: "tableau", titre: "Caractérisation des fonctions", entetes: ["Fonction", "Critère", "Niveau", "Limite", "Classe"], lignes: [
            ["<b>FP1</b> Se déplacer (course, saut)", "Résistance", "1 100 N", "1 080 N mini", "F0"],
            ["<b>FC1</b> Être fabriqué en impression 3D", "Nombre de pièces", "1", "1 max", "F0"],
            ["<b>FC2</b> Budget minimal", "Coût matière + procédé", "< 500 €", "500 € max", "F1"],
            ["<b>FC3</b> Résister à l'environnement", "Intégrité / rigidité", "0 fissure, < 2 % de perte", "< 5 % de perte", "F0"],
            ["<b>FC4</b> Durée d'utilisation", "Temps avant dégradation", "1 an", "6 mois mini", "F2"],
            ["<b>FC5</b> Confort, sans douleur", "Flèche", "< 23 mm", "23,5 mm max", "F0"],
            ["<b>FC6</b> Entrer dans la chaussure", "Longueur", "220 mm", "229 mm max", "F2"]] },
          { type: "barres", titre: "Hiérarchisation des fonctions", unite: "%", items: [{ label: "FC3 Environnement", val: 26 }, { label: "FP1 Se déplacer", val: 23 }, { label: "FC5 Confort", val: 15 }, { label: "FC6 Dimensions", val: 15 }, { label: "FC1 Impression 3D", val: 13 }, { label: "FC4 Durée de vie", val: 8 }, { label: "FC2 Coût", val: 0 }] },
          { type: "texte", fond: "sombre", titre: "Ce qu'on en retient", html: "<p>FC3 et FP1 pèsent à elles deux environ 50 % : <b>la sécurité mécanique de l'enfant passe avant le coût</b>. Ce sont elles qui guident le dimensionnement : résister à 1 080 N avec un coefficient de 4, tout en gardant une flèche de 23 mm pour le confort.</p>" },
          { type: "docs", items: [{ nom: "Rendu cahier des charges fonctionnel (30/09/2026)", lien: "assets/docs/cahier-des-charges.pdf" }, { nom: "Soutenance bloc 1", lien: "assets/docs/soutenance-bloc1.pdf" }] }
        ] },

      /* ---------------------------------------------------------- 02 */
      { id: "eda", court: "État de l'art", titre: "État de l'art — brevets & mapping", statut: "fait",
        intro: "Recenser les brevets de pieds prothétiques, les positionner sur une carte coût / compatibilité impression 3D, et repérer où notre solution peut se différencier.",
        blocs: [
          { type: "chiffres", items: [{ val: "28", label: "Brevets analysés" }, { val: "1919 → 2026", label: "Période couverte" }, { val: "2", label: "Critères de positionnement" }, { val: "INPI · Espacenet", label: "Bases consultées" }] },
          { type: "texte", fond: "teinte", titre: "Objectif", html: "<p>Étudier les brevets liés aux pieds prothétiques pour comprendre les technologies développées dans ce domaine et leur environnement concurrentiel. Nous avons d'abord recensé au moins une vingtaine de brevets pertinents, puis nous les avons analysés et organisés sous forme de cartographie (mapping). Celle-ci permet de comparer les innovations, de faire ressortir les tendances et les regroupements technologiques.</p><p class='mut' style='font-size:.9rem'>Rendu du 28/09/2026 — tuteur : N. Maranzana.</p>" },
          { type: "widget", nom: "brevets" },
          { type: "texte", titre: "Analyse du mapping", html: "<p>Le mapping situe chaque brevet selon deux critères : le <b>coût</b> (axe horizontal) et la <b>compatibilité avec l'impression 3D polymère</b> (axe vertical). La plupart des brevets se concentrent dans une zone centrale, avec un coût et une compatibilité intermédiaires. Cette concentration traduit une forte concurrence : c'est une <b>« mer rouge »</b>, où il est difficile de se différencier.</p><p>À l'inverse, le quart supérieur droit est beaucoup moins occupé. Il combine un coût faible et une bonne compatibilité avec l'impression 3D. Le brevet n°3 (Arts et Métiers) s'y place clairement, et les n°21 et 5 s'en approchent.</p>" },
          { type: "citation", html: "Notre ambition : se placer dans la zone supérieure droite, la « mer bleue » encore peu exploitée, avec une solution à coût réduit et bien adaptée à l'impression 3D polymère, tout en restant distinctive par rapport aux brevets existants." },
          { type: "texte", fond: "sombre", titre: "Limite de l'exercice", html: "<p>Le mapping n'illustre que les deux critères retenus. Être en haut à droite ne signifie pas qu'une solution est meilleure techniquement ou commercialement : cela indique surtout un positionnement stratégique intéressant au regard de ces critères.</p>" },
          { type: "figure", titre: "Mapping d'origine", src: "assets/img/eda-mapping.jpg", legende: "Mapping des brevets de pieds prothétiques — Maret B. & Beaugendre E." },
          { type: "tableau", titre: "Liste des brevets", entetes: ["N°", "Titre", "Brevet", "Dépôt", "Déposant"], lignes: BREVETS.map(b => [b.n, b.titre, `<a href="${b.lien}" target="_blank" rel="noopener">${b.num}</a>`, b.date, b.dep]) },
          { type: "docs", items: [{ nom: "Rendu état de l'art — brevets & mapping", lien: "assets/docs/etat-art-brevets-mapping.pdf" }] }
        ] },

      /* ---------------------------------------------------------- 03 */
      { id: "mat", court: "Matériaux", titre: "Matériau, procédé & caractérisation", statut: "fait",
        intro: "Choisir le matériau et le procédé avec CES EduPack, puis mesurer les vraies propriétés du PLA imprimé par un essai de flexion 3 points (ISO 178).",
        blocs: [
          { type: "etapes", titre: "CES EduPack : un indice de performance qui mène au PLA", items: [
            { titre: "Limites", texte: "Contraintes d'utilisation : limite élastique > 60 MPa, module E entre 2 et 8 GPa." },
            { titre: "Indice de performance", texte: "IP = σe / (E·ρ) : maximiser la flèche admissible tout en minimisant la masse." },
            { titre: "Coût", texte: "Minimiser le prix : les composites sortent de la sélection." },
            { titre: "Procédé", texte: "Compatible avec la forme et un faible coût d'outillage → extrusion de matière (FDM)." }] },
          { type: "texte-figure", titre: "Lecture de la carte CES", html: "<p>Sur la carte limite élastique σe en fonction de ρ·E, la droite de pente de l'indice IP = σe / (E·ρ) sépare les matériaux : tout ce qui est au-dessus est meilleur.</p><p>Les <b>composites (en rouge)</b> sont très performants mais trop chers pour un prototype. Les <b>polymères (en bleu)</b> respectent les limites à un coût bien plus faible : on poursuit avec eux, puis on compare leurs prix.</p>", src: "assets/img/mat-ces-indice.jpg", legende: "Capture CES EduPack — σe vs ρ·E" },
          { type: "plages", titre: "Prix des polymères retenus (CES EduPack)", unite: "€/kg", min: 1, max: 3, items: [
            { label: "PET", min: 1.06, max: 1.10 }, { label: "POM (polyacétal)", min: 1.41, max: 1.45 }, { label: "Polyester (UP)", min: 1.76, max: 2.0 },
            { label: "Polyamides (PA)", min: 1.89, max: 2.06 }, { label: "PMMA (acrylique)", min: 2.02, max: 2.17 }, { label: "Polyuréthane (tpPUR)", min: 1.73, max: 2.59 },
            { label: "PLA", min: 2.2, max: 2.7, focus: true }, { label: "Polycarbonate (PC)", min: 2.4, max: 2.77 }] },
          { type: "chiffres", items: [{ val: "PLA", label: "Lame imprimée en fabrication additive" }, { val: "FDM", label: "Extrusion de matière" }, { val: "≈ 2,5 €/kg", label: "Prix matière" }, { val: "≈ 519 €", label: "Imprimante de bureau (Bambu Lab P2S)" }] },
          { type: "bilan", titre: "Procédé : impression FDM", reussites: ["Prototype rapide directement depuis la CAO", "Géométrie personnalisable : le pied suit la croissance", "Coût accessible"], difficultes: ["Limite élastique faible des polymères", "Porosités et anisotropie (cf. essai ISO 178)", "Ra de 0,2 à 0,4 mm : post-traitement possible"] },
          { type: "texte-figure", fond: "sombre", titre: "Et l'emboîture ?", html: "<p>Le premier TP CES traitait aussi l'<b>emboîture</b>, qui doit être rigide et tenace plutôt que souple. On maximise le module d'Young et la ténacité (20 à 500 MPa·√m) tout en minimisant la masse volumique, puis le prix.</p><p>Ici, l'indice change complètement le classement : le <b>composite à fibres de carbone</b> répond à tous les critères. Il peut être mis en forme à l'ENSAM par moulage au sac sous vide : plus cher, mais sans porosité, avec un meilleur état de surface et répétable en petite série.</p>", src: "assets/img/mat-ces-emboiture.png", legende: "CES EduPack — E × ténacité en fonction de ρ (emboîture)", inverse: true },
          { type: "texte-figure", fond: "teinte", titre: "Pourquoi un essai de flexion ?", html: "<p>Lors de la marche, la lame se comporte comme une poutre encastrée côté jambe et chargée à son extrémité : sa raideur en flexion fixe la raideur du pied et la restitution d'énergie.</p><p>En flexion, la contrainte est nulle sur la fibre neutre et maximale sur les fibres extrêmes. On imprime donc le pied <b>« creux »</b> : des parois épaisses et un remplissage faible, sans perdre beaucoup de raideur. Mais une pièce imprimée est anisotrope et son comportement dépend du remplissage et des parois : il faut le mesurer.</p>", src: "assets/img/mat-cura-coupe-pied.jpg", legende: "Coupe du pied dans Cura : parois de 4 mm (5 lignes), remplissage 20 %" },
          { type: "texte-figure", titre: "Protocole — ISO 178 simplifiée", html: "<p>Éprouvettes 80 × 10 × 4 mm (b = 15 mm pour h = 8 mm), portée L = 64 mm, rayons du poinçon et des appuis de 5 mm. Vitesse de traverse de 5 mm/min, enregistrement continu de F = f(s) jusqu'à la rupture. Au moins 5 éprouvettes par configuration, à 20 °C.</p><p>Les courbes brutes sont transformées en σf = 3FL / 2bh² et εf = 6sh / L².</p>", src: "assets/img/mat-montage-flexion.jpg", legende: "Essai de flexion 3 points sur éprouvette PLA", inverse: true },
          { type: "galerie", titre: "Trois sens d'impression testés", items: [{ src: "assets/img/mat-orientation-XY.jpg", legende: "XY — à plat" }, { src: "assets/img/mat-orientation-YZ.jpg", legende: "YZ — sur la tranche" }, { src: "assets/img/mat-orientation-Z.jpg", legende: "Z — debout" }] },
          { type: "galerie", titre: "En salle d'essai", items: [{ src: "assets/img/mat-eprouvettes-plateau.jpg", legende: "Éprouvettes pleines et creuses (10 %) sur le plateau" }, { src: "assets/img/mat-flexion-instron.jpg", legende: "Éprouvette en flexion 3 points sur Instron" }, { src: "assets/img/mat-eprouvette-imprimee.jpg", legende: "Éprouvette avant essai" }, { src: "assets/img/mat-eprouvette-rompue.jpg", legende: "Éprouvette rompue" }] },
          { type: "barres", titre: "Résistance en flexion par orientation", unite: "MPa", ref: { val: 103, label: "Fiche Ultimaker PLA : 103 MPa" }, items: [{ label: "XY", val: 83.2 }, { label: "YZ", val: 93.5 }, { label: "Z", val: 69.4, alerte: true }] },
          { type: "tableau", titre: "Résultats vs fiche fournisseur (Ultimaker PLA)", entetes: ["", "XY", "YZ", "Z", "Référence"], lignes: [
            ["σmax (MPa)", "83,2 <span class='mut'>(−19,2 %)</span>", "93,5 <span class='mut'>(−9,2 %)</span>", "69,4 <span class='mut'>(−32,6 %)</span>", "103"],
            ["εfB (%)", "5,1 <span class='mut'>(−1,9 %)</span>", "6,2 <span class='mut'>(+19,2 %)</span>", "3,2 <span class='mut'>(−38,5 %)</span>", "5,2"],
            ["Ef (MPa)", "2 875 <span class='mut'>(−8,7 %)</span>", "2 970 <span class='mut'>(−5,7 %)</span>", "2 570 <span class='mut'>(−18,4 %)</span>", "3 150"]] },
          { type: "citation", html: "Le PLA imprimé est nettement anisotrope : le sens Z perd un tiers de sa résistance. → Imprimer le pied à plat (couches dans le plan de flexion) et concentrer la matière en périphérie." },
          { type: "texte-figure", fond: "sombre", titre: "Pleine ou creuse ?", html: "<p>Éprouvettes creuses : remplissage Grid 10 %, 5 parois (≈ 2 mm), peaux de 2,4 mm (16 couches). Rigidité et résistance baissent <b>beaucoup moins que la masse</b> : à masse égale, la poutre creuse est plus performante. En contrepartie, elle est nettement moins ductile.</p><p>Les peaux reprennent la traction et la compression, les parois le cisaillement, et le remplissage maintient l'écartement des peaux. Toute la charge passe par une coque mince : la peau comprimée, mal soutenue, peut être poinçonnée sous l'appui central.</p>", src: "assets/img/mat-eprouvette-creuse.jpg", legende: "Éprouvette creuse dans Cura (10 %, couches de 0,15 mm)" },
          { type: "texte", fond: "teinte", titre: "Vers un modèle de dimensionnement", html: "<p>Nous proposons un moment quadratique équivalent pour la section creuse, fonction de la largeur b, de la hauteur h, de l'épaisseur des parois e, du taux de remplissage ρ et de l'efficacité du motif k (≈ 0,3 pour un Grid à ±45°). Appliqué à notre éprouvette (L = 128, e = 2,4, b = 15, h = 8, k = 0,3, ρ = 0,1), ce <b>modèle I_eq</b> sera réutilisé pour dimensionner le pied. [Équation à ajouter]</p>" },
          { type: "docs", items: [{ nom: "TP flexion 3 points", lien: "assets/docs/tp-flexion-3-points.pdf" }, { nom: "TP1 CES — lame & emboîture", lien: "assets/docs/tp1-ces-lame-emboiture.pdf" }, { nom: "TP2 CES — choix des matériaux", lien: "assets/docs/tp-ces-choix-materiaux.pdf" }] }
        ] },

      /* ---------------------------------------------------------- 04 */
      { id: "rdm", court: "RDM", titre: "Dimensionnement RDM — modèle poutre", statut: "fait",
        intro: "Trois premiers modèles calculés à la main, tous refusés en résistance, puis une architecture monobloc dont on fixe les trois épaisseurs avec un modèle poutre d'Euler-Bernoulli.",
        blocs: [
          { type: "texte-figure", fond: "teinte", titre: "Étape 1 — Premiers modèles (24/09/2026)", html: "<p>Avant l'architecture finale, nous avons calculé trois modèles de lame de plus en plus réalistes, avec une même méthode : <b>imposer la flèche de 23 mm sous 270 N à 20°</b>, en déduire l'épaisseur, puis vérifier la contrainte de flexion avec un coefficient de sécurité de 4.</p><p class='mut' style='font-size:.9rem'>Données : E = 3 250 MPa, Re ≈ 101 MPa → Re/4 = 25,25 MPa, b = 40 mm. Encadrant : X. Bonnet.</p>", src: "assets/img/rdm-modele-simple-donnees.jpg", legende: "Modèle simple : poutre encastrée chargée à 20° — données de départ" },
          { type: "etapes", titre: "Trois modèles, une même démarche", items: [
            { titre: "Modèle simple", texte: "Poutre droite encastrée, section constante, L = 165 mm. La flèche de 23 mm donne h = 11,51 mm, mais σmax = 47,4 MPa." },
            { titre: "Modèle complexe 1", texte: "Section décroissante h(x) = a − kx. a = 16 mm est fixé par la résistance à l'encastrement ; c = 3,6 mm pour 23 mm de flèche. La contrainte max. se déplace à x = 117 mm : 35,2 MPa." },
            { titre: "Modèle complexe 2", texte: "Lame en « C » (partie courbe + partie droite), L = 176 mm. La flèche impose h = 12 mm, d'où σmax = 55 MPa : modèle non adapté." }] },
          { type: "equation", titre: "Modèle simple — flèche et épaisseur", formule: "v(L) = −L³·F·cos α / (3·E·I)  ⇒  h = ∛( 4·L³·F·cos α / (E·b·|v(L)|) )", legende: "A.N. : h = 11,51 mm · σmax = 6·F·L·cos α / (b·h²) = 47,4 MPa" },
          { type: "equation", titre: "Modèle complexe 1 — section variable", formule: "v(L) = 12·F·cos α·L³ / (E·b·(a − c)³) · [ ln(a/c) − 3/2 + 2c/a − c²/(2a²) ]", legende: "c ne s'isole pas : résolution par essais → c = 3,6 mm · σmax en x = L(2 − a/(a − c)) = 117 mm" },
          { type: "barres", titre: "Contrainte max. de chaque modèle vs Re/4", unite: "MPa", ref: { val: 25.25, label: "Re/4 = 25,25 MPa" }, items: [
            { label: "Simple (h = 11,5)", val: 47.4, alerte: true }, { label: "Complexe 1 (a = 16, c = 3,6)", val: 35.2, alerte: true }, { label: "Complexe 1 (a = 18, c = 2,1)", val: 47, alerte: true }, { label: "Complexe 2 en « C » (h = 12)", val: 55, alerte: true }, { label: "Monobloc retenu — itération 2", val: 19.9 }] },
          { type: "citation", html: "Aucune lame simple ne tient à la fois la flèche et la résistance : quand on amincit le bout pour gagner en souplesse, la contrainte max. part vers l'avant-pied (x = 143 mm pour a = 18, c = 2,1). D'où le passage à une architecture monobloc avec un bras incliné qui participe aussi à la flèche." },
          { type: "galerie", titre: "Extraits de la note de calcul", items: [{ src: "assets/img/edc/p2-modele-simple.jpg", legende: "Modèle simple — données et déformée" }, { src: "assets/img/edc/p4-modele-complexe1.jpg", legende: "Modèle complexe 1 — section variable" }, { src: "assets/img/edc/p7-complexe1-resistance.jpg", legende: "Complexe 1 — flèche et résistance" }, { src: "assets/img/edc/p9-modele-complexe2.jpg", legende: "Modèle complexe 2 — lame en C" }, { src: "assets/img/edc/p12-complexe2-resultat.jpg", legende: "Complexe 2 — σmax = 55 MPa" }] },
          { type: "galerie", titre: "Étape 2 — Modèles monoblocs envisagés", items: [{ src: "assets/img/rdm-modele1.jpg", legende: "Non calculé — épaisseur verticale limitée" }, { src: "assets/img/rdm-modele2.jpg", legende: "Calculé — difficile avec une section variable, ne résiste pas sans" }, { src: "assets/img/rdm-modele3.jpg", legende: "Calculé — très rigide en dorsiflexion" }, { src: "assets/img/rdm-modele4.jpg", legende: "✓ Retenu — calcul réalisable, bon compromis résistance / confort" }] },
          { type: "texte-figure", fond: "teinte", titre: "Trois inconnues : e, a et c", html: "<p>On calcule d'abord le <b>bras vertical</b> (épaisseur e), puis la <b>lame</b> à section décroissante, du coude (a) jusqu'au bout (c), en contrainte puis en flèche. La flèche totale est la somme de celle du bras et de celle de la lame.</p>", src: "assets/img/rdm-parametres.jpg", legende: "Paramètres de la version à calculer" },
          { type: "galerie", titre: "Étapes de calcul", items: [{ src: "assets/img/rdm-croquis1.jpg", legende: "① σmax → e · ② flèche du bras" }, { src: "assets/img/rdm-croquis2.jpg", legende: "③ σmax → a · ④ on déduit c avec v_h = 23 − v_v" }] },
          { type: "liste", titre: "Hypothèses", items: ["Poutre d'Euler-Bernoulli, section rectangulaire pleine, b = 42 mm", "Encastrement sous la plaque (partie haute non prise en compte)", "F = 270 N en bout de lame, inclinée de α = 20° (plantiflexion)", "PLA : E = 2 894 MPa, Rpe = 101 MPa", "L = 220 mm, H = L/2 = 110 mm"] },
          { type: "equation", titre: "Critère de résistance (FP1 / FC3)", formule: "σmax ≤ Rpe / 4 = 25,25 MPa", legende: "en tout point de la pièce" },
          { type: "equation", titre: "Critère de confort (FC5)", formule: "f_bras + f_lame = 23 mm", legende: "flèche totale sous 270 N" },
          { type: "tableau", titre: "Deux itérations pour valider résistance et flèche", entetes: ["", "Itération 1", "Itération 2"], lignes: [["Longueur de lame Lh", "140 mm", "<b>150 mm</b>"], ["Épaisseur du bras e", "19 mm", "<b>17 mm</b>"], ["Épaisseur au coude a", "15 mm", "<b>17 mm</b>"], ["Épaisseur en bout de lame c", "4,34 mm", "<b>6,51 mm</b>"], ["Flèche bras + lame", "7,28 + 15,72 = 23 mm", "11,87 + 11,13 = 23 mm"], ["σmax dans la lame", "<span style='color:#b03a2e;font-weight:700'>27,42 MPa > Rpe/4</span>", "<span style='color:#23683f;font-weight:700'>19,88 MPa < Rpe/4</span>"]] },
          { type: "barres", titre: "Contraintes max. vs Rpe/4", unite: "MPa", ref: { val: 25.25, label: "Rpe/4 = 25,25 MPa" }, items: [{ label: "It. 1 — lame (x = 57 mm)", val: 27.4, alerte: true }, { label: "It. 2 — encastrement", val: 23.1 }, { label: "It. 2 — coude", val: 18.8 }, { label: "It. 2 — lame (x = 83 mm)", val: 19.9 }] },
          { type: "citation", html: "Pourquoi itérer ? La section variable déplace la contrainte max. hors de l'encastrement (x = 83 mm). On allonge donc la lame et on épaissit le coude." },
          { type: "docs", items: [{ nom: "Note de calcul manuscrite — modèles complexes", lien: "assets/docs/rdm-calculs-manuscrits.pdf" }, { nom: "Soutenance bloc 1", lien: "assets/docs/soutenance-bloc1.pdf" }] },
          { type: "bilan", titre: "Les limites du modèle poutre", reussites: ["Dimensions validées en résistance et en flèche dès la 2e itération", "Calcul simple, réalisable à la main"], difficultes: ["Modèle 1D en petites déformations : or 23 mm de flèche sur 150 mm, et 42 mm de largeur", "Matériau supposé isotrope et plein, alors que la pièce imprimée est anisotrope et partiellement remplie", "Un seul effort statique : ni chocs (course, saut), ni fatigue sur 6 mois", "Talon : lame arrière calculée mais flèche inadaptée"] }
        ] },

      /* ---------------------------------------------------------- 05 */
      { id: "cao", court: "CAO & impression", titre: "Conception CAO & impression", statut: "fait",
        intro: "Du calcul à l'architecture : une pièce unique imprimée sans support, qui intègre les cotes issues du dimensionnement.",
        blocs: [
          { type: "stl3d", titre: "Le pied en 3D et ses vues", src: "assets/models/pied.stl", legende: "Modèle STL — PGE 1A TD2", vues: [{ label: "Iso", src: "assets/img/cao-stl-iso.png" }, { label: "Côté", src: "assets/img/cao-stl-cote.png" }, { label: "Dessus", src: "assets/img/cao-stl-dessus.png" }] },
          { type: "texte", fond: "teinte", titre: "Architecture monobloc", html: "<p>Une seule pièce, imprimée sans support : une <b>plaque de liaison</b> vissée sous l'emboîture, un <b>bras incliné</b> qui transmet l'effort et participe à la flèche, et une <b>lame à section décroissante</b> qui emmagasine puis restitue l'énergie.</p>" },
          { type: "etapes", titre: "Chaque zone a sa fonction", items: [
            { titre: "Plaque de liaison", texte: "Se lier à l'emboîture : 4 vis M5, entraxe 30 mm." },
            { titre: "Bras incliné (épaisseur e)", texte: "Transmettre l'effort au sol et participer à la flèche." },
            { titre: "Lame à section décroissante (a → c)", texte: "Emmagasiner puis restituer l'énergie, reproduire le déroulé du pas." },
            { titre: "Monobloc, sans support", texte: "Une seule pièce imprimée (FC1), sans assemblage ni articulation." }] },
          { type: "texte", fond: "teinte", titre: "Lien avec le FAST", html: "<p>Fonction « Marcher » : en <b>plantiflexion</b>, le pied doit stabiliser, emmagasiner l'énergie et amortir ; en <b>dorsiflexion</b>, il doit restituer l'énergie.</p>" },
          { type: "texte-figure", titre: "Esquisse paramétrée", html: "<p>Le profil est dessiné en 2D puis extrudé sur la largeur. L'esquisse fixe l'encombrement (220 mm de long, 110 mm de haut), l'angle de 135° entre le bras et la lame, et la direction de chargement à 20° en bout de lame.</p><p>Les épaisseurs sont pilotées par des paramètres pour suivre le dimensionnement : bras et plaque, coude, bout de lame et longueur de lame.</p>", src: "assets/img/cao-esquisse.png", legende: "Esquisse 2D cotée du profil du pied" },
          { type: "chiffres", items: [{ val: "220 mm", label: "Longueur" }, { val: "110 mm", label: "Hauteur" }, { val: "42 mm", label: "Largeur" }, { val: "0,15 kg", label: "PLA avec les paramètres choisis (0,31 kg si plein)" }] },
          { type: "tableau", titre: "Dimensions de pied par pointure (cm)", entetes: ["Pointure", "Longueur L", "Largeur A", "Largeur B"], focus: 0, lignes: [["<b>35</b>", "<b>22,9</b>", "<b>8,1</b>", "<b>5,2</b>"], ["36", "23,5", "8,15", "5,3"], ["37", "24,4", "8,3", "5,4"], ["38", "25", "8,4", "5,5"], ["39", "25,6", "8,5", "5,6"], ["40", "26,2", "8,6", "5,7"], ["41", "27", "8,7", "5,8"], ["42", "27,7", "8,8", "5,9"]] },
          { type: "liste", titre: "Cotes relevées sur le modèle", items: ["Lame : 17 mm au coude, 6,5 mm en bout", "Bras et plaque : 17 mm", "Plaque percée pour la liaison à l'emboîture", "Talon ajouté pour l'attaque du pas (flèche < 1 mm)", "Modèle poutre 1D symétrique dans le plan XY → il n'entre pas dans une pointure 35"] },
          { type: "texte-figure", fond: "sombre", titre: "Préparation de l'impression", html: "<p>Le pied est tranché dans Cura, imprimé à plat pour garder les couches dans le plan de flexion (cf. essai ISO 178). La matière est concentrée en périphérie : parois de 4 mm et remplissage de 20 %.</p><p>[À compléter : imprimante, durée d'impression]</p>", src: "assets/img/cao-cura.jpg", legende: "Tranchage dans Cura" },
          { type: "galerie", titre: "Le pied n°1 imprimé", items: [{ src: "assets/img/cao-pied1-imprime-1.jpg", legende: "Pied n°1 en PLA, adaptateur pyramidal vissé sur la plaque" }, { src: "assets/img/cao-pied1-imprime-2.jpg", legende: "Vue arrière : bras incliné et talon" }] }
        ] },

      /* ---------------------------------------------------------- 06 */
      { id: "marche", court: "Analyse de marche", titre: "Analyse de marche — MATLAB", statut: "en-cours",
        intro: "Mesurer la marche en salle de biomécanique pour obtenir la cinématique de la cheville et les efforts au sol.",
        blocs: [
          { type: "etapes", titre: "Démarche", items: [
            { titre: "Acquisition", texte: "Marqueurs sur les articulations, système de capture 3D [à compléter], plateformes de force." },
            { titre: "Reconstruction", texte: "Repères segmentaires, calcul des angles articulaires sous MATLAB." },
            { titre: "Efforts", texte: "Efforts de réaction au sol et moments à la cheville." }] },
          { type: "galerie", titre: "Salle de biomécanique", items: [{ src: "", legende: "Placement des marqueurs" }, { src: "", legende: "Acquisition" }] },
          { type: "figure", titre: "Angle de cheville sur un cycle", src: "", legende: "Dorsiflexion / flexion plantaire (%) du cycle" },
          { type: "citation", html: "Objectif : justifier l'angle de la butée ajoutée en phase MEF à partir de la dorsiflexion maximale mesurée." }
        ] },

      /* ---------------------------------------------------------- 07 */
      { id: "essai1", court: "Essai pied n°1", titre: "Essai du pied n°1 sur banc", statut: "fait",
        intro: "Charge imposée sur l'avant-pied à 20° pour vérifier la flèche et la résistance, puis analyse de la rupture.",
        blocs: [
          { type: "texte-figure", titre: "Montage", html: "<p>Le pied, équipé de son adaptateur pyramidal, est monté tête en bas sur la machine d'essai Instron : le pylône est fixé sur un support incliné et le plateau de la traverse vient appuyer sur l'avant-pied. L'effort reproduit ainsi le chargement incliné du cahier des charges. Vitesse [à compléter].</p>", src: "assets/img/essai1-montage.jpg", legende: "Pied n°1 sur la machine Instron" },
          { type: "videos", titre: "L'essai en vidéo", items: [{ src: "", poster: "assets/img/essai1-montage.jpg", legende: "Essai du pied n°1 — vidéo 1" }, { src: "", poster: "assets/img/essai1-rupture.jpg", legende: "Essai du pied n°1 — vidéo 2" }] },
          { type: "widget", nom: "courbe" },
          { type: "chiffres", items: [{ val: "[…] mm", label: "Flèche à 270 N (cible 23)" }, { val: "[…] N", label: "Effort à rupture (cible 1080)" }, { val: "[…] N/mm", label: "Raideur" }] },
          { type: "texte-figure", fond: "couleur", titre: "Pourquoi le pied a cassé", html: "<p>Le pied a rompu <b>au coude</b>, au raccordement entre le bras incliné et la lame, là où la géométrie change brutalement de direction.</p><p>La cassure met à nu la structure interne : parois périphériques pleines et remplissage en grille. Le faciès, en escalier, semble suivre les couches d'impression, ce qui laisse penser à une décohésion entre couches. [Effort à rupture à compléter]</p>", src: "assets/img/essai1-rupture.jpg", legende: "Pied n°1 rompu au coude", inverse: true },
          { type: "bilan", reussites: ["[…]"], difficultes: ["[…]"] }
        ] },

      /* ---------------------------------------------------------- 08 */
      { id: "mef", court: "MEF & butée", titre: "Dimensionnement MEF Abaqus & butée", statut: "fait",
        intro: "Un modèle éléments finis plus fin, recalé sur l'essai n°1, pour optimiser la géométrie et intégrer une butée de cheville.",
        blocs: [
          { type: "etapes", titre: "Mise en données", items: [
            { titre: "Géométrie & matériau", texte: "Import CAO, E issu de la flexion 3 points." },
            { titre: "Maillage", texte: "[type d'éléments], taille [..] mm, étude de convergence." },
            { titre: "Conditions aux limites", texte: "Encastrement, effort à 20°, [contact pour la butée]." }] },
          { type: "galerie", titre: "Premières simulations — vérification de la flèche", items: [{ src: "assets/img/mef-premiere-fleche1.jpg", legende: "Modèle complet — déplacement" }, { src: "assets/img/mef-premiere-fleche2.jpg", legende: "Modèle poutre — déplacement" }] },
          { type: "figure", titre: "Recalage sur l'essai n°1", src: "", legende: "Courbe essai vs simulation" },
          { type: "widget", nom: "iterations" },
          { type: "galerie", titre: "Cartes de contraintes", items: [{ src: "", legende: "V0 — Von Mises" }, { src: "", legende: "V2 — Von Mises" }, { src: "", legende: "V3 — avec butée" }] },
          { type: "texte-figure", fond: "teinte", titre: "La butée", html: "<p>[EXEMPLE] Ajoutée pour limiter la dorsiflexion comme une cheville naturelle. Contact à partir de […] mm de flèche, soit […]°. Le lien avec l'analyse de marche sera fait dès que les résultats MATLAB seront disponibles.</p>", src: "", legende: "Pied avec butée" },
          { type: "bilan", reussites: ["[…]"], difficultes: ["[…]"] }
        ] },

      /* ---------------------------------------------------------- 09 */
      { id: "pied2", court: "Pied n°2 & conclusion", titre: "Pied n°2 : métrologie, essai & conclusion", statut: "en-cours",
        intro: "Contrôler le pied optimisé, le tester, comparer aux simulations et conclure le projet.",
        blocs: [
          { type: "galerie", titre: "Contrôle dimensionnel", items: [{ src: "assets/img/pied2-metrologie-1.jpg", legende: "Pied bridé sur la machine à mesurer tridimensionnelle (palpeur Renishaw)" }, { src: "assets/img/pied2-metrologie-2.jpg", legende: "Palpage du bras et de la plaque" }] },
          { type: "tableau", titre: "Métrologie", entetes: ["Cote", "CAO (mm)", "Mesurée (mm)", "Écart"], lignes: [["[…]", "[…]", "[…]", "[…]"]] },
          { type: "figure", titre: "Essai du pied n°2", src: "", legende: "Courbe force – déplacement" },
          { type: "tableau", titre: "Comparaison", entetes: ["", "Exigence", "MEF", "Pied n°1", "Pied n°2"], lignes: [["Flèche à 270 N", "23 mm", "[…]", "[…]", "[…]"], ["Effort max", "1080 N", "[…]", "[…]", "[…]"]] },
          { type: "texte", fond: "sombre", titre: "Conclusion", html: "<p>[À VENIR]</p>" },
          { type: "liste", titre: "Perspectives", items: ["[…]"] },
          { type: "docs", items: [{ nom: "Présentation finale", lien: "" }] }
        ] }
    ]
  }
};

/* ---- Données des widgets ---- */
const MATRICE = {
  criteres: [{ nom: "Rigidité", poids: 3 }, { nom: "Résistance", poids: 3 }, { nom: "Coût", poids: 2 }, { nom: "Imprimabilité", poids: 2 }, { nom: "Dispo. école", poids: 1 }],
  materiaux: [{ nom: "PLA", notes: [4, 3, 5, 5, 5] }, { nom: "PETG", notes: [3, 3, 4, 4, 4] }, { nom: "Nylon (PA)", notes: [2, 4, 3, 2, 2] }, { nom: "ABS", notes: [3, 3, 4, 3, 3] }]
};
const ESSAI1 = { exemple: true,
  points: [[0,0],[2,22],[4,46],[6,70],[8,95],[10,120],[12,146],[14,172],[16,197],[18,222],[20,246],[22,268],[24,290],[26,311],[28,330],[30,346],[31,352],[31.5,40]],
  rupture: { d: 31, F: 352 } };
const ITERATIONS = [
  { v: "V0", desc: "Géométrie du pied n°1 (recalage)", fleche: 30.5, vm: 62, ok: false },
  { v: "V1", desc: "Épaississement zone de rupture", fleche: 25.1, vm: 44, ok: false },
  { v: "V2", desc: "Rayon de raccordement augmenté", fleche: 23.4, vm: 35, ok: true },
  { v: "V3", desc: "V2 + butée (contact)", fleche: 23.0, vm: 31, ok: true }
];
