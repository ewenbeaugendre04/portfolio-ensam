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
   { type:"equation", titre, formule, legende }   formule / legende : texte ou tableau de lignes (une ligne par élément)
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
  {"n": 2, "titre": "Mécanisme de pompe", "num": "WO2025230944", "date": "29/04/2025", "lien": "https://data.inpi.fr/brevets/WO2025230944", "dep": "Össur Iceland EHF", "x": -3, "y": -3, "x0": -3, "y0": -3, "mat": "Pompe à vide mécanique, lame non précisée"},
  {"n": 3, "titre": "Pied prothétique", "num": "FR3086860B1", "date": "10/04/2020", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR3086860B1", "dep": "École Nationale Supérieure d'Arts et Métiers", "x": 3, "y": 3, "x0": 3, "y0": 3, "mat": "Thermoplastique imprimé en 3D, renforcé de fibres continues"},
  {"n": 4, "titre": "Plaque de pied prothétique bionique (surveillance de mouvement auto-alimentée)", "num": "WO2025217798", "date": "16/04/2024", "lien": "https://data.inpi.fr/brevets/WO2025217798", "dep": "Shenzhen Inst. of Adv. Tech. CAS", "x": -3, "y": -3, "x0": -3, "y0": -3, "mat": "Carbone et électronique embarquée"},
  {"n": 5, "titre": "Pied prothétique", "num": "FR2902994A1", "date": "25/03/2009", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR2902994A1", "dep": "Tourneux Samuel", "x": 0, "y": -1, "x0": 2, "y0": 1, "mat": "Composite verre, bras articulé"},
  {"n": 6, "titre": "Pied prothétique avec plante flottante d'avant-pied", "num": "WO2012005856", "date": "08/06/2011", "lien": "https://data.inpi.fr/brevets/WO2012005856", "dep": "Freedom Innovations LLC", "x": -1, "y": -1.5, "x0": 0, "y0": -1, "mat": "Composite fibres / résine, ressorts pivotants"},
  {"n": 7, "titre": "Pied prothétique étanche et procédé de fabrication", "num": "WO2026125292A1", "date": "12/06/2026", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR3169315A1", "dep": "Aqualeg", "x": 2, "y": 2, "x0": 2, "y0": 2, "mat": "Lame non précisée, coque en EVA injectée"},
  {"n": 8, "titre": "Ensemble pied-cheville prothétique réglable en composite", "num": "FR2658717A1", "date": "30/08/1991", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR2658717A1", "dep": "ADCRO Section Ceraval", "x": -2.5, "y": -2, "x0": 1, "y0": -1, "mat": "Composite époxy (verre, carbone, aramide), levier réglable"},
  {"n": 9, "titre": "Nouvelle structure de pied prothétique", "num": "FR2640499A1", "date": "22/06/1990", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR2640499A1", "dep": "Palfray Michel", "x": -1, "y": -1, "x0": 2, "y0": 2, "mat": "Composite carbone"},
  {"n": 10, "titre": "Pied prothétique", "num": "EP3244841", "date": "14/01/2016", "lien": "https://data.inpi.fr/brevets/EP3244841", "dep": "Ability Dynamics LLC", "x": 0, "y": -1, "x0": 2, "y0": 2, "mat": "Composite verre ou carbone"},
  {"n": 11, "titre": "Pied prothétique", "num": "EP3315099", "date": "28/10/2016", "lien": "https://data.inpi.fr/brevets/EP3315099", "dep": "Roadrunnerfoot Eng. S.R.L.", "x": -1.5, "y": -1, "x0": 1, "y0": 1, "mat": "Composite carbone multicouche"},
  {"n": 12, "titre": "Structure de pied prothétique à restitution d'énergie", "num": "FR2698538A1", "date": "03/06/1994", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR2698538A1", "dep": "Proteor SA", "x": 0, "y": -0.5, "x0": 3, "y0": 2, "mat": "Composite tissé verre / carbone"},
  {"n": 13, "titre": "Pied prothétique à cheville réglable et procédé", "num": "WO2005041819", "date": "21/10/2004", "lien": "https://data.inpi.fr/brevets/WO2005041819", "dep": "Applied Composite Technology", "x": -2, "y": -1.5, "x0": 1, "y0": 2, "mat": "Composite carbone, cheville réglable"},
  {"n": 14, "titre": "Pied prothétique à éléments de ressort espacés", "num": "EP3787551", "date": "02/11/2018", "lien": "https://data.inpi.fr/brevets/EP3787551", "dep": "Otto Bock HealthCare LP", "x": -1, "y": -1.5, "x0": 0, "y0": 0, "mat": "Composite carbone"},
  {"n": 15, "titre": "Pied prothétique et prothèse pour l'extrémité inférieure", "num": "EP3487456A1", "date": "29/05/2019", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DEP3487456A1", "dep": "Radspieler Andreas", "x": -0.5, "y": 0, "x0": 0, "y0": 1, "mat": "Plastique, composite ou métal, articulation"},
  {"n": 16, "titre": "Structure réactive de pied prothétique", "num": "FR2734151A1", "date": "22/11/1996", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DFR2734151A1", "dep": "Corima", "x": -0.5, "y": -1, "x0": 2, "y0": 1, "mat": "Fibre de carbone et résine"},
  {"n": 17, "titre": "Support de montage reliant un membre prothétique à un pied", "num": "EP4213771A1", "date": "26/07/2023", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DEP4213771A1", "dep": "Proteor USA LLC", "x": -0.5, "y": -1.5, "x0": 2, "y0": 3, "mat": "Composite verre, articulation en élastomère"},
  {"n": 18, "titre": "Prothèse de pied à talon réglable et plantiflexion", "num": "FR2999073", "date": "12/12/2012", "lien": "https://data.inpi.fr/brevets/FR2999073", "dep": "Proteor", "x": -2, "y": -3, "x0": -1, "y0": -3, "mat": "Lame carbone, articulation réglable"},
  {"n": 19, "titre": "Pied prothétique à élément d'accompagnement et d'amortissement", "num": "EP4590243A1", "date": "30/07/2025", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DEP4590243A1", "dep": "Proteor", "x": -2, "y": -2, "x0": -3, "y0": -2, "mat": "Verre, carbone ou plastique injecté, ressorts articulés"},
  {"n": 20, "titre": "Pied prothétique à rigidité médiane/latérale variable", "num": "WO2008091662", "date": "23/01/2008", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DWO2008091662A1", "dep": "Freedom Innovations LLC", "x": -1.5, "y": -1.5, "x0": 2, "y0": -1, "mat": "Composite graphite (carbone)"},
  {"n": 21, "titre": "Pied prothétique intégré comprenant un adaptateur", "num": "WO2023053138", "date": "29/09/2022", "lien": "https://data.inpi.fr/brevets/WO2023053138", "dep": "Gosakan Dr Haripriya Sumana", "x": -0.5, "y": -0.5, "x0": 3, "y0": 3, "mat": "Composite carbone, adaptateur surmoulé"},
  {"n": 22, "titre": "Pied prothétique bifurqué à usages multiples", "num": "WO2012009319", "date": "12/07/2011", "lien": "https://data.inpi.fr/brevets/WO2012009319", "dep": "Freedom Innovations LLC", "x": -1.5, "y": -1, "x0": 2, "y0": 0, "mat": "Composite graphite (carbone)"},
  {"n": 23, "titre": "Système sous vide pour pied prothétique", "num": "WO2019040837", "date": "24/08/2018", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DWO2019040837A1", "dep": "Ability Dynamics LLC", "x": -1.5, "y": -2, "x0": 1.5, "y0": 1, "mat": "Composite verre, système de vide"},
  {"n": 24, "titre": "Prothèse de pied intégrée avec arc transversal", "num": "EP4245271", "date": "15/03/2023", "lien": "https://data.inpi.fr/brevets/EP4245271", "dep": "Jilin University", "x": -1, "y": -0.5, "x0": 1, "y0": 3, "mat": "Plaque en composite carbone"},
  {"n": 25, "titre": "Pied artificiel", "num": "EP3793488A1", "date": "24/03/2021", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DEP3793488A1", "dep": "Mecuris GmbH", "x": 1, "y": 2, "x0": 1, "y0": 1, "mat": "Corps imprimé en 3D, ressort composite"},
  {"n": 26, "titre": "Pied artificiel", "num": "CH83211A", "date": "01/12/1919", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DCH83211A", "dep": "Bocksberger Oscar", "x": -1, "y": -1, "x0": -1, "y0": -1, "mat": "Matériau non trouvé (brevet de 1919)"},
  {"n": 27, "titre": "Pied prothétique", "num": "WO2020012319A1", "date": "16/01/2020", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DWO2020012319A1", "dep": "Comité International de la Croix-Rouge (CICR)", "x": 2, "y": 1, "x0": 1, "y0": 3, "mat": "Thermoplastique injecté, composite à fibres longues"},
  {"n": 28, "titre": "Additive manufacturing produced prosthetic foot", "num": "US2016106555A1", "date": "21/04/2016", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DUS2016106555A1", "dep": "Ohio Willow Wood Co", "x": 2, "y": 3, "x0": 2, "y0": 3, "mat": "Nylon imprimé en 3D (frittage laser)"},
  {"n": 29, "titre": "Method for design and manufacture of compliant prosthetic foot", "num": "US12090067B2", "date": "21/04/2023", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DUS12090067B2", "dep": "Massachusetts Institute of Technology", "x": 3, "y": 2, "x0": 3, "y0": 2, "mat": "Nylon usiné, monobloc"}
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
          { type: "citation", html: "Comment concevoir, pour un enfant amputé, un pied monobloc imprimé en 3D, au coût à la pièce le plus faible possible, qui résiste à 1 080 N sans rompre pendant 6 mois ?" },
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
            { id: "FC2", label: "Coût", detail: "Prototypage < 500 € ; en usage normal, coût à la pièce le plus faible possible" },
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
            ["<b>FC2</b> Budget minimal", "Coût à la pièce (matière + procédé)", "Le plus faible possible", "Prototypage : 500 € max", "F1"],
            ["<b>FC3</b> Résister à l'environnement", "Intégrité / rigidité", "0 fissure, < 2 % de perte", "< 5 % de perte", "F0"],
            ["<b>FC4</b> Durée d'utilisation", "Temps avant dégradation", "1 an", "6 mois mini", "F2"],
            ["<b>FC5</b> Confort, sans douleur", "Flèche", "< 23 mm", "23,5 mm max", "F0"],
            ["<b>FC6</b> Entrer dans la chaussure", "Longueur", "220 mm", "223 mm max (± 3 mm)", "F2"]] },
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
          { type: "texte", titre: "Analyse du mapping", html: "<p>Le mapping situe chaque brevet selon deux critères : le <b>coût</b> (axe horizontal) et la <b>compatibilité avec l'impression 3D polymère</b>, en PLA dans notre cas (axe vertical).</p><p><b>Une nouvelle estimation, plus réelle (décembre 2026).</b> La première version reposait sur une appréciation globale de chaque brevet. Depuis, nous avons relu le texte de chacun pour en tirer de nouvelles informations : le <b>matériau de la lame</b> et la présence d'une <b>articulation</b>, d'une <b>pompe</b> ou d'<b>électronique</b>. Près de 20 brevets sur 28 reposent sur une lame en composite carbone ou fibré : elle coûte cher et se fabrique par drapage et cuisson, ce qui n'a rien à voir avec une impression PLA. Nous avons donc refait toutes les notes avec la grille ci-dessous.</p><p>Résultat : la concentration se trouve maintenant autour de (−1 ; −1). C'est la <b>« mer rouge »</b> des lames carbone. Le quart supérieur droit reste presque vide. Le brevet n°3 (Arts et Métiers, thermoplastique imprimé en 3D) s'y place seul ; les n°28 (nylon imprimé par frittage laser) et n°29 (nylon usiné, MIT) en sont les plus proches.</p>" },
          { type: "tableau", titre: "Grille de la nouvelle estimation", entetes: ["Ce que dit le brevet", "Coût", "Impression 3D (PLA)"], lignes: [
            ["Polymère imprimé en 3D, pièce unique", "+2 à +3", "+3"],
            ["Thermoplastique injecté, ou corps imprimé avec ressort rapporté", "+1 à +2", "+1 à +2"],
            ["Lame en composite verre, sans mécanisme", "0", "−0,5 à −1"],
            ["Lame en composite carbone, sans mécanisme", "−0,5 à −1,5", "−0,5 à −1,5"],
            ["Composite avec articulation ou réglage", "−1,5 à −2,5", "−1,5 à −2"],
            ["Électronique ou pompe", "−3", "−3"]] },
          { type: "citation", html: "Notre ambition : se placer dans la zone supérieure droite, la « mer bleue » encore peu exploitée, avec une solution à coût réduit et bien adaptée à l'impression 3D polymère, tout en restant distinctive par rapport aux brevets existants." },
          { type: "texte", fond: "sombre", titre: "Limite de l'exercice", html: "<p>Le mapping n'illustre que les deux critères retenus. Être en haut à droite ne signifie pas qu'une solution est meilleure techniquement ou commercialement : cela indique surtout un positionnement stratégique intéressant au regard de ces critères.</p>" },
          { type: "figure", titre: "Mapping d'origine (rendu du 28/09/2026)", src: "assets/img/eda-mapping.jpg", legende: "Première version, avant la prise en compte du matériau des lames — Maret B. & Beaugendre E." },
          { type: "tableau", titre: "Liste des brevets", entetes: ["N°", "Titre", "Brevet", "Dépôt", "Déposant", "Lame / principe"], lignes: BREVETS.map(b => [b.n, b.titre, `<a href="${b.lien}" target="_blank" rel="noopener">${b.num}</a>`, b.date, b.dep, b.mat]) },
          { type: "docs", items: [{ nom: "Rendu état de l'art — brevets & mapping", lien: "assets/docs/etat-art-brevets-mapping.pdf" }] }
        ] },

      /* ---------------------------------------------------------- 03 */
      { id: "rdm", court: "RDM", titre: "Dimensionnement RDM — modèle poutre", statut: "fait",
        intro: "Trois premiers modèles calculés à la main, tous refusés en résistance, puis une architecture monobloc dont on fixe les trois épaisseurs avec un modèle poutre d'Euler-Bernoulli.",
        blocs: [
          { type: "texte-figure", fond: "teinte", titre: "Étape 1 — Premiers modèles (24/09/2026)", html: "<p>Avant l'architecture finale, nous avons calculé trois modèles de lame de plus en plus réalistes, avec une même méthode : <b>imposer la flèche de 23 mm sous 270 N à 20°</b>, en déduire l'épaisseur, puis vérifier la contrainte de flexion avec un coefficient de sécurité de 4.</p><p class='mut' style='font-size:.9rem'>Données : E = 3 250 MPa, Re ≈ 101 MPa → Re/4 = 25,25 MPa, b = 40 mm. Encadrant : X. Bonnet.</p>", src: "assets/img/rdm-modele-simple-donnees.jpg", legende: "Modèle simple : poutre encastrée chargée à 20° — données de départ" },
          { type: "etapes", titre: "Trois modèles, une même démarche", items: [
            { titre: "Modèle simple", texte: "Poutre droite encastrée, section constante, L = 165 mm. La flèche de 23 mm donne h = 11,51 mm, mais σmax = 47,4 MPa." },
            { titre: "Modèle complexe 1", texte: "Section décroissante h(x) = a − kx. a = 16 mm est fixé par la résistance à l'encastrement ; c = 3,6 mm pour 23 mm de flèche. La contrainte max. se déplace à x = 117 mm : 35,2 MPa." },
            { titre: "Modèle complexe 2", texte: "Lame en « C » (partie courbe + partie droite), L = 176 mm. La flèche impose h = 12 mm, d'où σmax = 55 MPa : modèle non adapté." }] },
          { type: "equation", titre: "Modèle simple — flèche et épaisseur", formule: ["v(L) = −F·cos α·L³ / (3·E·I)", "⇒ h = ∛( 4·F·cos α·L³ / (E·b·|v|) )"], legende: ["A.N. : h = 11,51 mm", "σmax = 6·F·L·cos α / (b·h²) = 47,4 MPa"] },
          { type: "equation", titre: "Modèle complexe 1 — section variable", formule: ["v(L) = 12·F·cos α·L³ / (E·b·(a−c)³)", "  × [ ln(a/c) − 3/2 + 2c/a − c²/2a² ]"], legende: ["c ne s'isole pas : résolution par essais", "→ c = 3,6 mm", "σmax en x = L·(2 − a/(a − c)) = 117 mm"] },
          { type: "barres", titre: "Contrainte max. de chaque modèle vs Re/4", unite: "MPa", ref: { val: 25.25, label: "Re/4 = 25,25 MPa" }, items: [
            { label: "Simple (h = 11,5)", val: 47.4, alerte: true }, { label: "Complexe 1 (a = 16, c = 3,6)", val: 35.2, alerte: true }, { label: "Complexe 1 (a = 18, c = 2,1)", val: 47, alerte: true }, { label: "Complexe 2 en « C » (h = 12)", val: 55, alerte: true }, { label: "Monobloc retenu — itération 2", val: 19.9 }] },
          { type: "citation", html: "Aucune lame simple ne tient à la fois la flèche et la résistance : quand on amincit le bout pour gagner en souplesse, la contrainte max. part vers l'avant-pied (x = 143 mm pour a = 18, c = 2,1). D'où le passage à une architecture monobloc avec un bras incliné qui participe aussi à la flèche." },
          { type: "galerie", titre: "Extraits de la note de calcul", items: [{ src: "assets/img/edc/p2-modele-simple.jpg", legende: "Modèle simple — données et déformée" }, { src: "assets/img/edc/p4-modele-complexe1.jpg", legende: "Modèle complexe 1 — section variable" }, { src: "assets/img/edc/p7-complexe1-resistance.jpg", legende: "Complexe 1 — flèche et résistance" }, { src: "assets/img/edc/p9-modele-complexe2.jpg", legende: "Modèle complexe 2 — lame en C" }, { src: "assets/img/edc/p12-complexe2-resultat.jpg", legende: "Complexe 2 — σmax = 55 MPa" }] },
          { type: "galerie", titre: "Étape 2 — Modèles monoblocs envisagés", items: [{ src: "assets/img/rdm-modele1.jpg", legende: "Non calculé — épaisseur verticale limitée" }, { src: "assets/img/rdm-modele2.jpg", legende: "Calculé — difficile avec une section variable, ne résiste pas sans" }, { src: "assets/img/rdm-modele3.jpg", legende: "Calculé — très rigide en dorsiflexion" }, { src: "assets/img/rdm-modele4.jpg", legende: "✓ Retenu — calcul réalisable, bon compromis résistance / confort" }] },
          { type: "texte-figure", fond: "teinte", titre: "Trois inconnues : e, a et c", html: "<p>On calcule d'abord le <b>bras vertical</b> (épaisseur e), puis la <b>lame</b> à section décroissante, du coude (a) jusqu'au bout (c), en contrainte puis en flèche. La flèche totale est la somme de celle du bras et de celle de la lame.</p>", src: "assets/img/rdm-parametres.jpg", legende: "Paramètres de la version à calculer" },
          { type: "galerie", titre: "Étapes de calcul", items: [{ src: "assets/img/rdm-croquis1.jpg", legende: "① σmax → e · ② flèche du bras" }, { src: "assets/img/rdm-croquis2.jpg", legende: "③ σmax → a · ④ on déduit c avec v_h = 23 − v_v" }] },
          { type: "liste", titre: "Hypothèses", items: ["Poutre d'Euler-Bernoulli, section rectangulaire pleine, b = 42 mm", "Encastrement sous la plaque (partie haute non prise en compte)", "F = 270 N en bout de lame, inclinée de α = 20° (plantiflexion)", "PLA : E = 2 894 MPa, Rpe = 101 MPa", "L = 220 mm, H = L/2 = 110 mm"] },
          { type: "texte", fond: "teinte", titre: "Pourquoi encore 25,25 MPa ?", html: "<p>Au moment de ce dimensionnement, le <b>TP de flexion 3 points n'avait pas encore eu lieu</b> : nous ne connaissions ni la raideur ni la résistance réelles du PLA imprimé. Pour pouvoir avancer, nous avons gardé l'<b>admissible du fournisseur, Rpe = 101 MPa</b>, divisé par un coefficient de sécurité de 4, soit <b>25,25 MPa</b>.</p><p>Les valeurs mesurées ensuite (étape suivante, Matériaux) sont reprises dans la simulation Abaqus.</p>" },
          { type: "equation", titre: "Critère de résistance (FP1 / FC3)", formule: "σmax ≤ Rpe / 4 = 25,25 MPa", legende: "en tout point de la pièce" },
          { type: "equation", titre: "Critère de confort (FC5)", formule: "f_bras + f_lame = 23 mm", legende: "flèche totale sous 270 N" },
          { type: "tableau", titre: "Deux itérations pour valider résistance et flèche", entetes: ["", "Itération 1", "Itération 2"], lignes: [["Longueur de lame Lh", "140 mm", "<b>150 mm</b>"], ["Épaisseur du bras e", "19 mm", "<b>17 mm</b>"], ["Épaisseur au coude a", "15 mm", "<b>17 mm</b>"], ["Épaisseur en bout de lame c", "4,34 mm", "<b>6,51 mm</b>"], ["Flèche bras + lame", "7,28 + 15,72 = 23 mm", "11,87 + 11,13 = 23 mm"], ["σmax dans la lame", "<span style='color:#b03a2e;font-weight:700'>27,42 MPa > Rpe/4</span>", "<span style='color:#23683f;font-weight:700'>19,88 MPa < Rpe/4</span>"]] },
          { type: "barres", titre: "Contraintes max. vs Rpe/4", unite: "MPa", ref: { val: 25.25, label: "Rpe/4 = 25,25 MPa" }, items: [{ label: "It. 1 — lame (x = 57 mm)", val: 27.4, alerte: true }, { label: "It. 2 — encastrement", val: 23.1 }, { label: "It. 2 — coude", val: 18.8 }, { label: "It. 2 — lame (x = 83 mm)", val: 19.9 }] },
          { type: "citation", html: "Pourquoi itérer ? La section variable déplace la contrainte max. hors de l'encastrement (x = 83 mm). On allonge donc la lame et on épaissit le coude." },
          { type: "docs", items: [{ nom: "Note de calcul manuscrite — modèles complexes", lien: "assets/docs/rdm-calculs-manuscrits.pdf" }, { nom: "Soutenance bloc 1", lien: "assets/docs/soutenance-bloc1.pdf" }] },
          { type: "bilan", titre: "Les limites du modèle poutre", reussites: ["Dimensions validées en résistance et en flèche dès la 2e itération", "Calcul simple, réalisable à la main"], difficultes: ["Modèle 1D en petites déformations : or 23 mm de flèche sur 150 mm, et 42 mm de largeur", "Matériau supposé isotrope et plein, alors que la pièce imprimée est anisotrope et partiellement remplie", "Un seul effort statique : ni chocs (course, saut), ni fatigue sur 6 mois", "Talon : lame arrière calculée mais flèche inadaptée"] }
        ] },

      /* ---------------------------------------------------------- 04 */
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
          { type: "texte-figure", titre: "Protocole — ISO 178 simplifiée", html: "<p>Éprouvettes 80 × 10 × 4 mm (b = 15 mm pour h = 8 mm), portée L = 64 mm, rayons du poinçon et des appuis de 5 mm. Vitesse de traverse de 5 mm/min, enregistrement continu de F = f(s) jusqu'à la rupture. Au moins 5 éprouvettes par configuration, à 20 °C.</p><p>Les courbes brutes sont transformées en σf = 3FL / 2bh² et εf = 6sh / L².</p>", src: "assets/img/mat-flexion-instron.jpg", legende: "Éprouvette en flexion 3 points sur Instron", inverse: true },
          { type: "galerie", titre: "Trois sens d'impression testés", items: [{ src: "assets/img/mat-orientation-XY.jpg", legende: "XY — à plat : couches empilées dans l'épaisseur, filaments dans la longueur" }, { src: "assets/img/mat-orientation-YZ.jpg", legende: "YZ — sur la tranche : couches empilées dans la largeur, filaments dans la longueur" }, { src: "assets/img/mat-orientation-XZ.jpg", legende: "XZ — debout : couches empilées dans la longueur, la flexion tend à les séparer" }] },
          { type: "galerie", titre: "En salle d'essai", items: [{ src: "assets/img/mat-eprouvettes-plateau.jpg", legende: "Éprouvettes pleines et creuses (10 %) sur le plateau" }, { src: "assets/img/mat-eprouvette-imprimee.jpg", legende: "Éprouvette avant essai" }, { src: "assets/img/mat-eprouvette-rompue.jpg", legende: "Éprouvette rompue" }] },
          { type: "barres", titre: "Résistance en flexion par orientation", unite: "MPa", ref: { val: 103, label: "Fiche Ultimaker PLA : 103 MPa" }, items: [{ label: "XY — à plat", val: 83.2 }, { label: "YZ — sur la tranche", val: 93.5 }, { label: "XZ — debout", val: 69.4, alerte: true }] },
          { type: "tableau", titre: "Résultats vs fiche fournisseur (Ultimaker PLA)", entetes: ["", "XY (à plat)", "YZ (tranche)", "XZ (debout)", "Référence"], lignes: [
            ["σmax (MPa)", "83,2 <span class='mut'>(−19,2 %)</span>", "93,5 <span class='mut'>(−9,2 %)</span>", "69,4 <span class='mut'>(−32,6 %)</span>", "103"],
            ["εfB (%)", "5,1 <span class='mut'>(−1,9 %)</span>", "6,2 <span class='mut'>(+19,2 %)</span>", "3,2 <span class='mut'>(−38,5 %)</span>", "5,2"],
            ["Ef (MPa)", "2 875 <span class='mut'>(−8,7 %)</span>", "2 970 <span class='mut'>(−5,7 %)</span>", "2 570 <span class='mut'>(−18,4 %)</span>", "3 150"]] },
          { type: "citation", html: "Le PLA imprimé est nettement anisotrope : le sens XZ (debout) perd un tiers de sa résistance. → Imprimer le pied à plat (couches dans le plan de flexion) et concentrer la matière en périphérie." },
          { type: "texte-figure", fond: "sombre", titre: "Pleine ou creuse ?", html: "<p>Éprouvettes creuses : remplissage Grid 10 %, 5 parois (≈ 2 mm), peaux de 2,4 mm (16 couches). Rigidité et résistance baissent <b>beaucoup moins que la masse</b> : à masse égale, la poutre creuse est plus performante. En contrepartie, elle est nettement moins ductile.</p><p>Les peaux reprennent la traction et la compression, les parois le cisaillement, et le remplissage maintient l'écartement des peaux. Toute la charge passe par une coque mince : la peau comprimée, mal soutenue, peut être poinçonnée sous l'appui central.</p>", src: "assets/img/mat-eprouvette-creuse.jpg", legende: "Éprouvette creuse dans Cura (10 %, couches de 0,15 mm)" },
          { type: "texte", titre: "Éprouvettes creuses (10 %) : courbes brutes", html: "<svg viewBox=\"0 0 640 300\" style=\"width:100%;height:auto;font:11px var(--mono);fill:var(--mut)\" role=\"img\" aria-label=\"Courbes effort-déplacement : éprouvettes pleines XY et creuse 10 %\"><line x1=\"46\" x2=\"626\" y1=\"266.0\" y2=\"266.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"40\" y=\"270.0\" text-anchor=\"end\">0</text><line x1=\"46\" x2=\"626\" y1=\"215.6\" y2=\"215.6\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"40\" y=\"219.6\" text-anchor=\"end\">100</text><line x1=\"46\" x2=\"626\" y1=\"165.2\" y2=\"165.2\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"40\" y=\"169.2\" text-anchor=\"end\">200</text><line x1=\"46\" x2=\"626\" y1=\"114.8\" y2=\"114.8\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"40\" y=\"118.8\" text-anchor=\"end\">300</text><line x1=\"46\" x2=\"626\" y1=\"64.4\" y2=\"64.4\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"40\" y=\"68.4\" text-anchor=\"end\">400</text><line x1=\"46\" x2=\"626\" y1=\"14.0\" y2=\"14.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"40\" y=\"18.0\" text-anchor=\"end\">500</text><text x=\"46.0\" y=\"282\" text-anchor=\"middle\">0</text><text x=\"191.0\" y=\"282\" text-anchor=\"middle\">5</text><text x=\"336.0\" y=\"282\" text-anchor=\"middle\">10</text><text x=\"481.0\" y=\"282\" text-anchor=\"middle\">15</text><text x=\"626.0\" y=\"282\" text-anchor=\"middle\">20</text><text x=\"626\" y=\"296\" text-anchor=\"end\">Déplacement du poinçon (mm)</text><text x=\"54\" y=\"24\">F (N)</text><path d=\"M46.0,265.5 L49.9,264.6 L53.7,262.5 L57.6,260.3 L61.5,258.4 L65.3,255.3 L69.2,252.2 L73.1,249.1 L76.9,246.0 L80.8,242.8 L84.7,239.7 L88.5,236.6 L92.4,233.4 L96.3,230.2 L100.1,227.1 L104.0,223.9 L107.9,220.8 L111.7,217.6 L115.6,214.4 L119.5,211.3 L123.3,208.1 L127.2,205.0 L131.1,201.8 L134.9,198.7 L138.8,195.5 L142.7,192.4 L146.5,189.3 L150.4,186.1 L154.3,183.0 L158.1,179.8 L162.0,176.7 L165.9,173.6 L169.7,170.4 L173.6,167.3 L177.5,164.2 L181.3,161.1 L185.2,158.1 L189.1,155.0 L192.9,152.0 L196.8,148.9 L200.7,145.9 L204.5,142.9 L208.4,139.9 L212.3,137.0 L216.1,134.1 L220.0,131.1 L223.9,128.2 L227.7,125.3 L231.6,122.4 L235.5,119.6 L239.3,116.7 L243.2,113.9 L247.1,111.1 L250.9,108.3 L254.8,105.5 L258.7,102.8 L262.5,100.1 L266.4,97.4 L270.3,94.9 L274.1,92.5 L278.0,90.0 L281.9,87.6 L285.7,85.3 L289.6,83.0 L293.5,80.8 L297.3,78.7 L301.2,76.5 L305.1,74.5 L308.9,72.5 L312.8,70.6 L316.7,68.8 L320.5,67.0 L324.4,65.3 L328.3,63.7 L332.1,62.1 L336.0,60.5 L339.9,59.1 L343.7,57.7 L347.6,56.4 L351.5,55.1 L355.3,53.9 L359.2,52.8 L363.1,51.7 L366.9,50.7 L370.8,49.7 L374.7,48.9 L378.5,48.0 L382.4,47.3 L386.3,46.6 L390.1,45.9 L394.0,45.3 L397.9,44.8 L401.7,44.3 L405.6,43.9 L409.5,43.5 L413.3,43.2 L417.2,42.9 L421.1,42.7 L424.9,42.5 L428.8,42.4 L432.7,42.4 L436.5,42.5 L440.4,42.8 L444.3,43.1 L448.1,43.7 L452.0,44.4 L455.9,45.4 L459.7,46.9 L463.6,49.0 L467.5,53.5 L470.3,264.5 L474.2,265.8 L478.1,265.9 L481.9,265.9 L485.8,265.9 L489.7,265.9 L493.5,265.9 L497.4,265.9 L501.3,265.9 L501.5,265.9\" fill=\"none\" style=\"stroke:#9a9a9a\" stroke-width=\"1.6\"/><path d=\"M46.0,265.5 L49.9,263.1 L53.7,260.4 L57.6,257.5 L61.5,254.6 L65.3,251.6 L69.2,248.7 L73.1,245.9 L76.9,242.9 L80.8,239.9 L84.7,236.8 L88.5,233.7 L92.4,230.6 L96.3,227.5 L100.1,224.5 L104.0,221.4 L107.9,218.3 L111.7,215.2 L115.6,212.1 L119.5,209.0 L123.3,205.9 L127.2,202.8 L131.1,199.7 L134.9,196.7 L138.8,193.6 L142.7,190.5 L146.5,187.4 L150.4,184.3 L154.3,181.2 L158.1,178.1 L162.0,175.0 L165.9,171.9 L169.7,168.7 L173.6,165.6 L177.5,162.5 L181.3,159.4 L185.2,156.3 L189.1,153.3 L192.9,150.2 L196.8,147.2 L200.7,144.2 L204.5,141.2 L208.4,138.2 L212.3,135.3 L216.1,132.4 L220.0,129.5 L223.9,126.7 L227.7,123.8 L231.6,121.0 L235.5,118.1 L239.3,115.3 L243.2,112.6 L247.1,109.8 L250.9,107.0 L254.8,104.3 L258.7,101.6 L262.5,99.0 L266.4,96.5 L270.3,94.0 L274.1,91.5 L278.0,89.1 L281.9,86.8 L285.7,84.4 L289.6,82.2 L293.5,80.0 L297.3,77.9 L301.2,75.8 L305.1,73.8 L308.9,71.9 L312.8,70.1 L316.7,68.3 L320.5,66.5 L324.4,64.8 L328.3,63.2 L332.1,61.6 L336.0,60.3 L339.9,58.8 L343.7,57.5 L347.6,56.2 L351.5,55.1 L355.3,53.9 L359.2,52.9 L363.1,51.8 L366.9,50.9 L370.8,50.0 L374.7,49.2 L378.5,48.4 L382.4,47.7 L386.3,47.1 L390.1,46.5 L394.0,46.0 L397.9,45.5 L401.7,45.1 L405.6,44.7 L409.5,44.4 L413.3,44.1 L417.2,43.8 L421.1,43.7 L424.9,43.6 L428.8,43.4 L432.7,43.4 L436.5,43.5 L440.4,43.4 L444.3,43.6 L448.1,43.8 L452.0,43.9 L455.9,44.1 L459.7,44.5 L463.6,44.9 L467.5,45.0 L471.3,45.4 L475.2,46.1 L479.1,46.6 L482.9,47.0 L486.8,47.7 L490.7,48.6 L494.5,49.7 L498.4,50.4 L502.3,52.3 L506.1,55.1 L510.0,59.9 L512.9,266.0 L516.8,265.8 L520.7,265.8 L524.5,265.9 L528.4,265.9 L531.8,265.9\" fill=\"none\" style=\"stroke:#9a9a9a\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><path d=\"M46.0,265.5 L48.9,263.9 L51.8,262.1 L54.7,261.2 L57.6,260.1 L60.5,260.3 L63.4,259.7 L66.3,258.3 L69.2,256.8 L72.1,255.0 L75.0,253.2 L77.9,251.6 L80.8,249.9 L83.7,248.1 L86.6,246.1 L89.5,244.1 L92.4,242.1 L95.3,240.1 L98.2,238.1 L101.1,236.1 L104.0,234.1 L106.9,232.1 L109.8,230.1 L112.7,228.1 L115.6,226.1 L118.5,224.1 L121.4,222.1 L124.3,220.1 L127.2,218.2 L130.1,216.2 L133.0,214.2 L135.9,212.2 L138.8,210.2 L141.7,208.2 L144.6,206.2 L147.5,204.2 L150.4,202.2 L153.3,200.3 L156.2,198.3 L159.1,196.3 L162.0,194.3 L164.9,192.3 L167.8,190.4 L170.7,188.4 L173.6,186.5 L176.5,184.5 L179.4,182.6 L182.3,180.6 L185.2,178.7 L188.1,176.7 L191.0,174.8 L193.9,172.9 L196.8,171.0 L199.7,169.2 L202.6,167.3 L205.5,165.5 L208.4,163.6 L211.3,161.8 L214.2,160.0 L217.1,158.2 L220.0,156.3 L222.9,154.5 L225.8,152.8 L228.7,150.9 L231.6,149.2 L234.5,147.4 L237.4,145.7 L240.3,143.9 L243.2,142.2 L246.1,140.5 L249.0,138.8 L251.9,137.2 L254.8,135.5 L257.7,133.9 L260.6,132.3 L263.5,130.7 L266.4,129.1 L269.3,127.6 L272.2,126.0 L275.1,124.5 L278.0,123.1 L280.9,121.6 L283.8,120.2 L286.7,118.8 L289.6,117.4 L292.5,116.1 L295.4,114.8 L298.3,113.5 L301.2,112.2 L304.1,110.9 L307.0,109.6 L309.9,108.7 L312.8,107.5 L315.7,106.5 L318.6,105.4 L321.5,104.5 L324.4,103.5 L327.3,102.7 L330.2,101.8 L333.1,101.0 L335.5,100.5\" fill=\"none\" style=\"stroke:var(--c)\" stroke-width=\"2.4\"/><circle cx=\"335.4\" cy=\"100.4\" r=\"4\" style=\"fill:var(--c)\"/><text x=\"343.4\" y=\"116.4\" style=\"fill:var(--c)\">fin des données lues (328 N)</text></svg><p class=\"mono mut\" style=\"font-size:.75rem;margin:8px 0 0\"><span style=\"color:#9a9a9a\">━</span> Pleine XY n°1 · <span style=\"color:#9a9a9a\">┅</span> Pleine XY n°2 · <span style=\"color:var(--c)\">━</span> Creuse 10 % XY</p><p class='mut' style='font-size:.85rem;margin-top:10px'>Raideur calculée sur la partie linéaire (20 à 50 % de l'effort max.) des courbes brutes de l'Excel du TP. La lecture de l'essai creux s'arrête à 10 mm de flèche, avant la rupture : l'effort maximal de l'éprouvette creuse reste à compléter.</p>" },
          { type: "barres", titre: "Raideur en flexion (pente de la courbe effort – déplacement)", unite: "N/mm", items: [{ label: "Pleine XY (à plat)", val: 46.4 }, { label: "Pleine YZ (tranche)", val: 49.8 }, { label: "Pleine XZ (debout)", val: 43.9 }, { label: "Creuse 10 % XY", val: 39.4, alerte: true }] },
          { type: "tableau", titre: "Pleine ou creuse : même sens d'impression (XY)", entetes: ["", "Pleine XY", "Creuse 10 % XY", "Écart"], lignes: [
            ["Raideur K (N/mm)", "46,4 <span class='mut'>(moy. de 2)</span>", "39,4", "<b>−15 %</b>"],
            ["Module équivalent Ef (MPa)", "2 875", "≈ 2 440 <span class='mut'>(même section extérieure)</span>", "−15 %"],
            ["Effort atteint (N)", "443", "≥ 328 <span class='mut'>(données coupées à 10 mm)</span>", "—"],
            ["Remplissage", "100 %", "10 % Grid · 5 parois (≈ 2 mm) · peaux 2,4 mm", ""]] },
          { type: "citation", html: "Avec 10 % de remplissage, la raideur ne baisse que de 15 % : la matière retirée au cœur, près de la fibre neutre, travaillait peu." },
          { type: "texte", fond: "couleur", titre: "Quel module pour la simulation Abaqus ?", html: "<p>Les modules Ef sont mesurés sur des éprouvettes <b>pleines</b>. Or le pied est imprimé creux : parois périphériques et remplissage partiel. Nous avons estimé à <b>10 %</b> l'écart de raideur entre une éprouvette pleine et une éprouvette remplie à 10 %, et nous appliquons cet abattement au module de chaque sens d'impression.</p><p>Pour Abaqus, nous retenons <b>2 670 MPa</b> : le module du sens <b>YZ (sur la tranche)</b>, 2 970 MPa, diminué de 10 %.</p>" },
          { type: "equation", titre: "Module équivalent d'une pièce creuse", formule: "E_eq = 0,9 × Ef (éprouvette pleine)", legende: "écart plein / creux estimé à 10 %" },
          { type: "tableau", titre: "Module équivalent par sens d'impression", entetes: ["Sens d'impression", "Ef mesuré, plein (MPa)", "E_eq, creux (MPa)"], lignes: [
            ["XY — à plat", "2 875", "≈ 2 590"],
            ["<b>YZ — sur la tranche</b>", "<b>2 970</b>", "<b>≈ 2 670</b> <span class='mut'>(retenu pour Abaqus)</span>"],
            ["XZ — debout", "2 570", "≈ 2 310"]] },
          { type: "texte", fond: "teinte", titre: "Vers un modèle de dimensionnement", html: "<p>Nous proposons un moment quadratique équivalent pour la section creuse, fonction de la largeur b, de la hauteur h, de l'épaisseur des parois e, du taux de remplissage ρ et de l'efficacité du motif k (≈ 0,3 pour un Grid à ±45°). Appliqué à notre éprouvette (L = 128, e = 2,4, b = 15, h = 8, k = 0,3, ρ = 0,1), ce <b>modèle I_eq</b> sera réutilisé pour dimensionner le pied. [Équation à ajouter]</p>" },
          { type: "docs", items: [{ nom: "TP flexion 3 points", lien: "assets/docs/tp-flexion-3-points.pdf" }, { nom: "TP1 CES — lame & emboîture", lien: "assets/docs/tp1-ces-lame-emboiture.pdf" }, { nom: "TP2 CES — choix des matériaux", lien: "assets/docs/tp-ces-choix-materiaux.pdf" }] }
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
          { type: "texte-figure", fond: "sombre", titre: "Préparation de l'impression", html: "<p>Le pied est tranché dans Cura, imprimé à plat (XY) pour garder les couches dans le plan de flexion (cf. essai ISO 178). La matière est concentrée en périphérie : parois de 4 mm et remplissage de 20 %.</p><p>[À compléter : imprimante, durée d'impression]</p>", src: "assets/img/cao-cura.jpg", legende: "Tranchage dans Cura" },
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
          { type: "texte-figure", titre: "Montage", html: "<p>Le pied, équipé de son adaptateur pyramidal, est monté tête en bas sur la machine d'essai Instron : le pylône est fixé sur un support incliné et le plateau de la traverse vient appuyer sur l'avant-pied. L'effort reproduit ainsi le chargement incliné du cahier des charges. Le pied subit des <b>cycles de charge – décharge jusqu'à 270 N</b>, à environ 50 mm/min (vitesse déduite de l'enregistrement).</p>", src: "assets/img/essai1-montage.jpg", legende: "Pied n°1 sur la machine Instron" },
          { type: "videos", titre: "L'essai en vidéo", items: [{ src: "assets/video/essai1-chaussure.mp4", poster: "assets/img/essai1-chaussure-poster.jpg", legende: "Le pied n°1 dans une chaussure pointure 37,5, chargé avec 2 disques de 15 kg, soit 30 kg, un peu plus que les 27 kg de l'enfant (il n'entre pas dans une 35)" }, { src: "assets/video/essai1-rupture.mp4", poster: "assets/img/essai1-rupture-poster.jpg", legende: "Sur l'Instron : l'effort monte jusqu'à 270,4 N à 29,46 mm, puis chute à environ 127 N à la rupture" }] },
          { type: "widget", nom: "courbe" },
          { type: "chiffres", items: [{ val: "28,2 mm", label: "Flèche à 270 N (cible 23)" }, { val: "≈ 10 N/mm", label: "Raideur (pente entre 5 et 25 mm)" }, { val: "86 %", label: "Énergie restituée au 1er cycle (3,4 J sur 3,9 J)" }, { val: "270,4 N", label: "Effort à rupture (cible 1080)" }] },
          { type: "tableau", titre: "Trois cycles enregistrés", entetes: ["", "Effort max", "Flèche max", "Retour à ≈ 5 N", "Énergie restituée"], lignes: [["Cycle 1", "270 N", "28,2 mm", "1,7 mm", "86 %"], ["Cycle 2", "270 N", "28,8 mm", "2,0 mm", "92 %"], ["Cycle 3", "174 N", "19,0 mm", "— <span class='mut'>(fin de l'enregistrement)</span>", "—"]] },
          { type: "texte", fond: "teinte", titre: "Ce que dit la courbe", html: "<p>La réponse est presque <b>linéaire</b> : environ 10 N/mm, sans palier ni chute d'effort. Les deux premiers cycles montent à 270 N et reviennent presque à zéro : le pied <b>restitue 86 à 92 % de l'énergie</b> emmagasinée, ce qui est le rôle attendu de la lame.</p><p>Mais il est <b>trop souple</b> : 28,2 mm de flèche à 270 N contre 23 mm visés (FC5), soit environ 23 % de plus. Il garde aussi environ 2 mm de déplacement après décharge, qui augmente légèrement d'un cycle à l'autre.</p><p>Le pied a finalement rompu à <b>270,4 N</b>, pour 29,46 mm de flèche : la charge du cahier des charges sans coefficient de sécurité, soit <b>4 fois moins</b> que les 1 080 N visés (FP1).</p>" },
          { type: "texte-figure", fond: "couleur", titre: "Pourquoi le pied a cassé", html: "<p>Le pied a rompu <b>au coude</b>, au raccordement entre le bras incliné et la lame, là où la géométrie change brutalement de direction.</p><p>Rupture à <b>270,4 N</b> par <b>décollement des couches</b>, à l'interface entre la peau et le remplissage à 20 %. La cassure met à nu la structure interne : parois périphériques pleines et remplissage en grille, avec un faciès en escalier qui suit les couches d'impression.</p><p>Au coude, la peau est sollicitée <b>comme dans le sens XZ</b>, celui des éprouvettes imprimées debout du TP de flexion 3 points : c'était l'orientation la plus faible (69,4 MPa, −33 % par rapport à la fiche fournisseur), avec une rupture entre couches.</p>", src: "assets/img/essai1-rupture.jpg", legende: "Pied n°1 rompu au coude", inverse: true },
          { type: "texte", fond: "sombre", titre: "Pourquoi l'essai s'écarte du calcul", html: "<p>Le calcul RDM annonçait 23 mm de flèche et une contrainte max. de 19,9 MPa, sous le seuil Rpe/4. L'essai donne <b>28,2 mm</b> et une <b>rupture à 270,4 N</b>, au coude : la charge de calcul, sans aucune marge. Les écarts viennent des hypothèses du modèle poutre, que la pièce imprimée ne respecte pas.</p>" },
          { type: "tableau", titre: "Hypothèses du calcul face à l'essai", entetes: ["Hypothèse du calcul", "Ce que montre l'essai", "Conséquence"], lignes: [
            ["<b>Section pleine</b> (I = b·h³/12)", "Pied imprimé creux : parois de 4 mm et remplissage à 20 %, sans moment quadratique équivalent I_eq pour 20 %", "I réel plus faible → flèche sous-estimée"],
            ["<b>E = 2 894 MPa</b>, matériau plein et isotrope", "Ef mesuré entre 2 570 (XZ, debout) et 2 970 MPa (YZ) ; ≈ 2 440 MPa équivalent pour l'éprouvette creuse à 10 %", "Pièce plus souple que prévu"],
            ["<b>Contrainte max. hors du coude</b> (coude : 18,8 MPa, la valeur la plus faible)", "Rupture au coude", "Le changement de direction à 135° crée une concentration de contrainte que le modèle poutre ne voit pas. Elle n'est pas chiffrable à la main : il n'existe pas d'abaque de coefficient de concentration pour une poutre en L"],
            ["<b>Rpe = 101 MPa</b> dans toutes les directions", "Au coude, la peau travaille comme dans le sens XZ (debout) : 69,4 MPa en flexion, rupture entre couches", "Les couches se décollent à l'interface peau / remplissage, bien avant la résistance supposée"],
            ["<b>Petits déplacements</b> (Euler-Bernoulli linéaire)", "28,2 mm de flèche pour une lame de 150 mm ; l'inclinaison de l'effort change pendant l'essai", "Le pied sort du domaine de validité du modèle"]] },
          { type: "citation", html: "Ordre de grandeur : la flèche varie en 1/E. Avec le module équivalent de l'éprouvette creuse (≈ 2 440 MPa) au lieu de 2 894 MPa, les 23 mm calculés deviennent environ 27 mm, proches des 28,2 mm mesurés. L'éprouvette n'est remplie qu'à 10 % : c'est une estimation, pas un recalage." },
          { type: "liste", titre: "Ce qu'il faut changer pour le pied n°2", items: ["Calculer avec un moment quadratique équivalent I_eq pour 20 % de remplissage et le module mesuré", "Évaluer la concentration de contrainte au coude par éléments finis, faute d'abaque pour une poutre en L, et adoucir le raccordement", "Dimensionner avec la résistance du sens XZ (debout) là où les couches sont sollicitées, ou changer l'orientation d'impression", "Passer à un modèle éléments finis, recalé sur cet essai, pour les grands déplacements"] },
          { type: "bilan", reussites: ["Deux cycles complets à 270 N avant la rupture", "Comportement quasi linéaire et réversible : 86 à 92 % de l'énergie restituée"], difficultes: ["Flèche de 28,2 mm à 270 N : la cible de 23 mm (FC5) n'est pas respectée", "Environ 2 mm de déplacement résiduel après décharge", "Rupture au coude à 270,4 N, 4 fois sous les 1 080 N visés (FP1)", "Décollement des couches à l'interface peau / remplissage 20 % : la peau y travaille comme dans le sens XZ (debout), le plus faible (cf. TP flexion 3 points)"] }
        ] },

      /* ---------------------------------------------------------- 08 */
      { id: "mef", court: "MEF & butée", titre: "Dimensionnement MEF Abaqus & butée", statut: "fait",
        intro: "Un modèle éléments finis plus fin, recalé sur l'essai n°1, pour optimiser la géométrie et intégrer une butée de cheville.",
        blocs: [
          { type: "etapes", titre: "Mise en données", items: [
            { titre: "Géométrie & matériau", texte: "Import CAO ; E = 2 670 MPa : module du sens YZ (sur la tranche) mesuré en flexion 3 points, diminué de 10 % pour le remplissage." },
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
      { id: "ecobilan", court: "Écobilan", titre: "Écobilan — impact environnemental du pied", statut: "a-venir",
        intro: "Évaluer l'impact environnemental du pied sur tout son cycle de vie, de la matière première à la fin de vie, et repérer les leviers pour le réduire.",
        blocs: [
          { type: "texte", fond: "teinte", titre: "Pourquoi un écobilan ?", html: "<p>Un enfant qui grandit change de prothèse souvent : un pied conçu pour <b>6 mois</b> sera produit plusieurs fois. Son impact environnemental compte donc autant que son coût. Le cahier des charges prévoit déjà un <b>matériau recyclable</b> en fin de vie.</p>" },
          { type: "etapes", titre: "Les phases du cycle de vie étudiées", items: [
            { titre: "Matière", texte: "Production du filament PLA. [à compléter]" },
            { titre: "Fabrication", texte: "Impression FDM : énergie consommée, rebuts et supports. [à compléter]" },
            { titre: "Transport", texte: "[à compléter]" },
            { titre: "Utilisation", texte: "Durée de vie visée de 6 mois, renouvellement avec la croissance. [à compléter]" },
            { titre: "Fin de vie", texte: "Matériau recyclable (cf. cahier des charges). [à compléter]" }] },
          { type: "tableau", titre: "Bilan par phase", entetes: ["Phase", "Énergie (MJ)", "CO₂ (kg éq.)", "Part du total"], lignes: [
            ["Matière", "[…]", "[…]", "[…]"], ["Fabrication", "[…]", "[…]", "[…]"], ["Transport", "[…]", "[…]", "[…]"], ["Utilisation", "[…]", "[…]", "[…]"], ["Fin de vie", "[…]", "[…]", "[…]"]] },
          { type: "texte", fond: "sombre", titre: "Leviers d'amélioration", html: "<p>[À VENIR] Ex. : remplissage et masse, durée d'impression, choix du filament, recyclage des pieds devenus trop petits.</p>" },
          { type: "docs", items: [{ nom: "Écobilan", lien: "" }] }
        ] },

      /* ---------------------------------------------------------- 10 */
      { id: "pied2", court: "Pied n°2 & conclusion", titre: "Pied n°2 : métrologie, essai & conclusion", statut: "en-cours",
        intro: "Contrôler le pied optimisé, le tester, comparer aux simulations et conclure le projet.",
        blocs: [
          { type: "galerie", titre: "Contrôle dimensionnel", items: [{ src: "assets/img/pied2-metrologie-1.jpg", legende: "Pied bridé sur la machine à mesurer tridimensionnelle (palpeur Renishaw)" }, { src: "assets/img/pied2-metrologie-2.jpg", legende: "Palpage du bras et de la plaque" }] },
          { type: "tableau", titre: "Métrologie", entetes: ["Cote", "CAO (mm)", "Mesurée (mm)", "Écart"], lignes: [["[…]", "[…]", "[…]", "[…]"]] },
          { type: "figure", titre: "Essai du pied n°2", src: "", legende: "Courbe force – déplacement" },
          { type: "tableau", titre: "Comparaison", entetes: ["", "Exigence", "MEF", "Pied n°1", "Pied n°2"], lignes: [["Flèche à 270 N", "23 mm", "[…]", "28,2 mm", "[…]"], ["Effort max", "1080 N", "[…]", "270,4 N <span class='mut'>(rupture)</span>", "[…]"]] },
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
const ESSAI1 = { exemple: false, titre: "Courbe force – déplacement — essai du pied n°1",
  legende: ["Cycle 1", "Cycle 2", "Cycle 3 (enregistrement interrompu)"],
  mesure: { d: 28.2, F: 270 },
  note: "Données brutes de la machine (MARET_BEAUGENDRE_1.csv), sous-échantillonnées tous les 0,6 mm. Ce fichier s'arrête pendant la 3e montée : la rupture (270,4 N à 29,46 mm, puis chute à 126,9 N) est relevée sur l'écran de la machine dans la vidéo de l'essai.",
  cycles: [[[0.0,4.4],[0.61,11.1],[1.23,16.7],[1.83,21.9],[2.44,27.3],[3.06,32.3],[3.66,37.4],[4.27,42.4],[4.88,47.4],[5.49,52.2],[6.09,56.9],[6.71,61.8],[7.31,66.6],[7.91,71.6],[8.52,78.2],[9.12,85.9],[9.74,94.9],[10.36,103.8],[10.96,111.0],[11.57,117.4],[12.18,123.6],[12.79,129.8],[13.39,136.2],[14.01,142.7],[14.62,149.1],[15.22,155.1],[15.84,161.2],[16.44,167.1],[17.06,173.1],[17.66,178.7],[18.27,184.7],[18.87,190.5],[19.47,196.1],[20.09,202.1],[20.69,208.0],[21.31,214.2],[21.91,220.1],[22.52,225.9],[23.13,231.2],[23.73,236.4],[24.34,241.4],[24.94,246.1],[25.56,250.6],[26.16,255.1],[26.76,259.6],[27.37,264.2],[27.97,268.7],[27.36,257.7],[26.74,250.7],[26.14,244.2],[25.54,237.5],[24.93,231.1],[24.33,224.9],[23.73,218.7],[23.11,212.3],[22.49,205.7],[21.89,199.3],[21.29,192.8],[20.68,186.2],[20.06,179.8],[19.46,173.6],[18.84,167.4],[18.24,161.6],[17.63,155.4],[17.01,149.1],[16.41,143.2],[15.79,136.9],[15.19,130.8],[14.58,124.4],[13.98,118.2],[13.36,111.7],[12.76,105.6],[12.14,99.4],[11.54,93.3],[10.93,86.6],[10.31,79.1],[9.69,70.1],[9.08,62.7],[8.48,56.4],[7.86,51.4],[7.26,46.7],[6.64,42.2],[6.04,37.5],[5.43,32.9],[4.83,28.3],[4.23,23.8],[3.63,19.2],[3.01,14.3],[2.41,10.0],[1.79,5.6],[1.69,5.0]],[[1.69,5.0],[2.3,11.8],[2.9,17.2],[3.51,22.7],[4.11,27.8],[4.71,32.9],[5.33,38.0],[5.93,42.9],[6.55,48.0],[7.15,52.8],[7.75,57.8],[8.36,63.1],[8.96,69.9],[9.58,77.8],[10.2,87.0],[10.81,94.7],[11.43,101.5],[12.03,107.8],[12.65,113.9],[13.26,120.3],[13.86,126.6],[14.48,133.0],[15.08,139.2],[15.7,145.4],[16.3,151.4],[16.91,157.3],[17.51,163.2],[18.13,169.2],[18.75,175.1],[19.35,180.8],[19.96,186.8],[20.56,192.8],[21.18,199.1],[21.78,205.3],[22.4,211.4],[23.0,217.3],[23.61,223.3],[24.21,228.9],[24.83,234.4],[25.45,239.9],[26.05,245.4],[26.66,250.9],[27.26,256.4],[27.88,261.9],[28.48,267.5],[27.87,257.3],[27.26,250.6],[26.65,244.2],[26.04,237.8],[25.42,231.4],[24.82,225.4],[24.21,219.1],[23.6,212.9],[22.99,206.5],[22.39,200.3],[21.77,193.6],[21.17,187.1],[20.56,180.6],[19.94,174.3],[19.34,168.3],[18.72,162.1],[18.12,156.1],[17.51,150.1],[16.89,143.9],[16.29,138.0],[15.67,131.8],[15.06,125.6],[14.44,119.2],[13.84,113.1],[13.22,106.6],[12.6,100.4],[11.99,94.2],[11.39,88.1],[10.77,81.3],[10.17,73.5],[9.56,65.2],[8.94,57.9],[8.32,52.3],[7.71,47.5],[7.1,42.9],[6.49,38.3],[5.89,33.8],[5.27,29.1],[4.67,24.6],[4.06,19.9],[3.46,15.5],[2.84,10.7],[2.22,6.2],[2.02,5.1]],[[2.02,5.1],[2.63,12.0],[3.23,17.4],[3.84,22.6],[4.46,28.0],[5.08,33.1],[5.69,38.3],[6.29,43.2],[6.91,48.3],[7.51,53.1],[8.13,58.2],[8.73,64.0],[9.34,71.8],[9.94,80.0],[10.56,88.6],[11.16,95.5],[11.78,102.0],[12.38,108.0],[12.99,114.3],[13.61,120.6],[14.21,126.9],[14.83,133.3],[15.43,139.4],[16.04,145.4],[16.64,151.3],[17.26,157.4],[17.86,163.2],[18.46,168.9],[18.97,173.8]]],
  rupture: { d: 29.46, F: 270.4, apres: { d: 29.75, F: 126.9 }, label: "✕ rupture 270,4 N à 29,46 mm (écran machine, vidéo)" } };
const ITERATIONS = [
  { v: "V0", desc: "Géométrie du pied n°1 (recalage)", fleche: 30.5, vm: 62, ok: false },
  { v: "V1", desc: "Épaississement zone de rupture", fleche: 25.1, vm: 44, ok: false },
  { v: "V2", desc: "Rayon de raccordement augmenté", fleche: 23.4, vm: 35, ok: true },
  { v: "V3", desc: "V2 + butée (contact)", fleche: 23.0, vm: 31, ok: true }
];
