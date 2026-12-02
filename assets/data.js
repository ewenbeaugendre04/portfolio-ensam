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
   { type:"tableau",  titre, entetes:[...], lignes:[[...]] }
   { type:"equation", titre, formule, legende }
   { type:"citation", html }                                   (point clé mis en avant)
   { type:"widget",   nom:"map"|"matrice"|"rdm"|"courbe"|"iterations" }
   { type:"docs",     items:[{nom, lien}] }
   { type:"bilan",    reussites:[...], difficultes:[...] }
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
  {"n": 29, "titre": "Method for design and manufacture of compliant prosthetic foot", "num": "US12090067B2", "date": "17/09/2029", "lien": "https://worldwide.espacenet.com/patent/search?q=pn%3DUS12090067B2", "dep": "Massachusetts Institute of Technology", "x": 3, "y": 2}
];

const PROJETS = {
  pied: {
    titre: "Pied prothétique pédiatrique",
    sousTitre: "Lame imprimée en PLA pour enfant, du cahier des charges à l'essai sur banc",
    binome: ["Benoît Maret", "Ewen Beaugendre"],
    encadrants: "N. Maranzana (tuteur)",
    resume: "Concevoir, dimensionner et valider un pied prothétique pour enfant fabriqué en impression 3D PLA. Il doit avoir une flèche de 23 mm sous 270 N appliqués à 20° sur l'avant-pied, et résister à 1080 N.",
    specs: [
      { val: "20°", label: "Angle de chargement" },
      { val: "270 N", label: "Charge de confort" },
      { val: "23 mm", label: "Flèche visée" },
      { val: "1080 N", label: "Charge de sécurité" }
    ],
    phases: [
      /* ---------------------------------------------------------- 01 */
      { id: "cdc", court: "Cahier des charges", titre: "Cahier des charges", statut: "fait",
        intro: "Définir précisément le besoin : pour qui, pour quoi faire, et avec quels critères mesurables.",
        blocs: [
          { type: "chiffres", items: [{ val: "[X] ans", label: "Âge de l'utilisateur" }, { val: "[Y] kg", label: "Masse de l'enfant" }, { val: "270 N", label: "Charge de marche" }, { val: "×4", label: "Coefficient de sécurité" }] },
          { type: "texte-figure", fond: "teinte", titre: "Analyse du besoin", html: "<p>[EXEMPLE] Bête à cornes : le pied rend service à l'enfant amputé en agissant sur le sol pour lui permettre de marcher, courir et sauter.</p>", src: "", legende: "Bête à cornes" },
          { type: "texte-figure", titre: "Diagramme pieuvre", html: "<p>[EXEMPLE] Fonctions principales et contraintes : supporter la charge, restituer l'énergie, s'adapter à l'emboîture, être imprimable…</p>", src: "", legende: "Diagramme pieuvre", inverse: true },
          { type: "tableau", titre: "Critères chiffrés", entetes: ["Fonction", "Critère", "Niveau", "Flexibilité"], lignes: [
            ["Supporter l'enfant en marche", "Charge à 20° sur l'avant-pied", "270 N", "F0"],
            ["Assurer le confort", "Flèche sous 270 N", "23 mm", "F1"],
            ["Résister aux activités dynamiques", "Charge sans rupture", "1080 N", "F0"],
            ["Reproduire la cheville", "Limitation de dorsiflexion", "[à définir] °", "F2"],
            ["Être accessible", "Coût matière", "[à définir] €", "F2"]] },
          { type: "docs", items: [{ nom: "Cahier des charges (PDF)", lien: "" }] },
          { type: "bilan", reussites: ["[À compléter]"], difficultes: ["[À compléter]"] }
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
      { id: "mat", court: "Matériaux", titre: "Matériaux, procédé & caractérisation", statut: "fait",
        intro: "Sélection méthodique des matériaux et des procédés avec CES EduPack (méthode d'Ashby), puis caractérisation du PLA imprimé par flexion 3 points.",
        blocs: [
          { type: "texte", fond: "teinte", titre: "Démarche CES EduPack", html: "<p>Le choix suit la méthode d'Ashby : on traduit le cahier des charges en <b>indices de performance</b>, puis on filtre les matériaux sur des cartes de propriétés. Pour les critères 1 à 4, nous avons d'abord imposé une température de service minimale. L'axe des ordonnées porte l'indice de performance en résistance, avec une droite de pente 0,2. L'axe des abscisses traduit le comportement vibratoire : on maximise la première fréquence propre.</p><p class='mut' style='font-size:.9rem'>TP2 CES du 15/11/2026 — tutrice : Marquez Costa.</p>" },
          { type: "etapes", titre: "Étapes de sélection", items: [
            { titre: "Résistance / masse", texte: "Indice de résistance en traction, puis en compression, rapporté à la masse volumique. La traction est le cas le plus défavorable : 4 matériaux sur 100 passent." },
            { titre: "Comportement vibratoire", texte: "Abscisse : (E/ρ)^½, pour maximiser la première fréquence propre." },
            { titre: "Ténacité", texte: "Critère de ténacité : il ne réduit pas la liste dans notre cas." },
            { titre: "Classement E/ρ", texte: "Les matériaux restants sont classés par rigidité spécifique. On garde les deux meilleurs." }] },
          { type: "galerie", titre: "Cartes d'Ashby", items: [{ src: "assets/img/mat-ashby-traction.jpg", legende: "Résistance en traction / ρ vs (E/ρ)^½ — 4 matériaux retenus" }, { src: "assets/img/mat-ashby-compression.jpg", legende: "Résistance en compression / ρ — 14 matériaux retenus" }] },
          { type: "chiffres", items: [{ val: "CFRP", label: "Composite carbone / époxy — retenu" }, { val: "Mg", label: "Alliage de magnésium — 2e candidat" }, { val: "VARTM", label: "Procédé primaire retenu" }] },
          { type: "tableau", titre: "Choix du procédé pour le pied", entetes: ["Critère", "Résultat", "Procédé adapté"], lignes: [["Coût d'outillage", "Prototypage → faible", "VARTM"], ["Taille de série", "Prototypage → petite", "VARTM"], ["Type de forme", "Feuilles pliées / bombées", "VARTM / RTM"], ["Matériau", "Composite renforcé fibre de carbone", "VARTM / RTM"]] },
          { type: "tableau", titre: "RTM vs infusion (VARTM)", entetes: ["", "RTM", "Infusion (VARTM)"], lignes: [["Procédé", "Moule fermé en plusieurs parties, injection de résine et durcissant par pompe, durcissement à température ambiante", "Un seul moule, injection de la résine par le vide, puis polymérisation selon la matrice"], ["Coût d'outillage", "Haut", "Faible"], ["Formes", "Feuilles, 3D, 3D creuses, prismes…", "Feuilles, tôles bombées"], ["Taille de série", "10³ à 10⁶", "10 à 500"]] },
          { type: "citation", html: "Protocole issu de CES : composite fibre de carbone / matrice époxy, mis en forme par VARTM, puis usinage des trous de fixation." },
          { type: "texte", fond: "sombre", titre: "Du choix « idéal » au PLA", html: "<p>[À COMPLÉTER] CES désigne le composite carbone comme la solution la plus performante, mais le projet retient une lame <b>imprimée en PLA</b>, dans la logique « mer bleue » de l'état de l'art : coût réduit, fabrication additive accessible, itérations rapides et pied facile à refaire au fil de la croissance de l'enfant. Contrepartie : le PLA est moins rigide, fragile et anisotrope, d'où la caractérisation ci-dessous.</p>" },
          { type: "etapes", titre: "Essai de flexion 3 points", items: [
            { titre: "Éprouvettes", texte: "[N] éprouvettes imprimées avec les paramètres du pied, orientations [à compléter]." },
            { titre: "Protocole", texte: "Entraxe [L] mm, vitesse [v] mm/min, machine [à compléter]." },
            { titre: "Dépouillement", texte: "E = L³·k / (4·b·h³) et σ = 3·F·L / (2·b·h²)." }] },
          { type: "figure", titre: "Courbes des éprouvettes", src: "", legende: "Force – flèche des éprouvettes" },
          { type: "chiffres", items: [{ val: "[…] GPa", label: "Module E mesuré" }, { val: "[…] MPa", label: "Contrainte à rupture" }, { val: "[…] %", label: "Dispersion" }] },
          { type: "docs", items: [{ nom: "TP2 CES — choix des matériaux", lien: "assets/docs/tp-ces-choix-materiaux.pdf" }] }
        ] },

      /* ---------------------------------------------------------- 04 */
      { id: "rdm", court: "RDM", titre: "Dimensionnement RDM — modèle poutre", statut: "fait",
        intro: "Premier dimensionnement à la main : la lame est modélisée comme une poutre encastrée.",
        blocs: [
          { type: "texte-figure", titre: "Modélisation", html: "<p>[EXEMPLE] Poutre encastrée côté cheville, effort F à l'avant-pied incliné de 20°. Hypothèses : petites déformations, matériau élastique linéaire isotrope.</p>", src: "", legende: "Schéma du modèle poutre" },
          { type: "equation", titre: "Flèche en bout de poutre", formule: "f = F·cos(20°)·L³ / (3·E·I)", legende: "avec I = b·h³ / 12" },
          { type: "equation", titre: "Contrainte maximale", formule: "σmax = 6·F·cos(20°)·L / (b·h²)", legende: "à l'encastrement" },
          { type: "widget", nom: "rdm" },
          { type: "figure", titre: "Note de calcul", src: "", legende: "Scan de la note de calcul manuscrite" },
          { type: "bilan", reussites: ["[…]"], difficultes: ["Limites du modèle poutre : géométrie courbe, matériau anisotrope…"] }
        ] },

      /* ---------------------------------------------------------- 05 */
      { id: "cao", court: "CAO & impression", titre: "Conception CAO & impression 3D", statut: "fait",
        intro: "Traduire le dimensionnement en géométrie, puis fabriquer le pied n°1.",
        blocs: [
          { type: "texte-figure", fond: "teinte", titre: "Modèle CAO", html: "<p>[EXEMPLE] Réalisé sous [logiciel]. Points d'attention : rayons de raccordement, interface avec l'emboîture, orientation d'impression.</p>", src: "", legende: "Vue CAO du pied n°1" },
          { type: "tableau", titre: "Paramètres d'impression", entetes: ["Paramètre", "Valeur"], lignes: [["Imprimante", "[…]"], ["Hauteur de couche", "[…] mm"], ["Remplissage", "[…] %"], ["Parois", "[…]"], ["Orientation", "[…]"], ["Durée", "[…] h"], ["Masse", "[…] g"]] },
          { type: "galerie", titre: "Fabrication", items: [{ src: "", legende: "Tranchage" }, { src: "", legende: "Impression" }, { src: "", legende: "Pied n°1" }] },
          { type: "docs", items: [{ nom: "Mise en plan", lien: "" }, { nom: "Fichier STL", lien: "" }] }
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
          { type: "texte-figure", titre: "Montage", html: "<p>[EXEMPLE] Pied encastré, effort appliqué à l'avant-pied avec une inclinaison de 20°. Vitesse [à compléter].</p>", src: "", legende: "Banc d'essai" },
          { type: "widget", nom: "courbe" },
          { type: "chiffres", items: [{ val: "[…] mm", label: "Flèche à 270 N (cible 23)" }, { val: "[…] N", label: "Effort à rupture (cible 1080)" }, { val: "[…] N/mm", label: "Raideur" }] },
          { type: "texte-figure", fond: "couleur", titre: "Pourquoi le pied a cassé", html: "<p>[EXEMPLE] Amorçage au niveau de […], délaminage entre couches et concentration de contraintes au raccordement.</p>", src: "", legende: "Faciès de rupture", inverse: true },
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
          { type: "figure", titre: "Recalage sur l'essai n°1", src: "", legende: "Courbe essai vs simulation" },
          { type: "widget", nom: "iterations" },
          { type: "galerie", titre: "Cartes de contraintes", items: [{ src: "", legende: "V0 — Von Mises" }, { src: "", legende: "V2 — Von Mises" }, { src: "", legende: "V3 — avec butée" }] },
          { type: "texte-figure", fond: "teinte", titre: "La butée", html: "<p>[EXEMPLE] Ajoutée pour limiter la dorsiflexion comme une cheville naturelle. Contact à partir de […] mm de flèche, soit […]°. Le lien avec l'analyse de marche sera fait dès que les résultats MATLAB seront disponibles.</p>", src: "", legende: "Pied avec butée" },
          { type: "bilan", reussites: ["[…]"], difficultes: ["[…]"] }
        ] },

      /* ---------------------------------------------------------- 09 */
      { id: "pied2", court: "Pied n°2 & conclusion", titre: "Pied n°2 : métrologie, essai & conclusion", statut: "a-venir",
        intro: "Contrôler le pied optimisé, le tester, comparer aux simulations et conclure le projet.",
        blocs: [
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
