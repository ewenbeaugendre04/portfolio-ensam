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

const PROJETS = {
  pied: {
    titre: "Pied prothétique pédiatrique",
    sousTitre: "Lame imprimée en PLA pour enfant, du cahier des charges à l'essai sur banc",
    binome: ["Ewen Beaugendre", "Prénom NOM"],
    encadrants: "[Nom des enseignants]",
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
      { id: "eda", court: "État de l'art", titre: "État de l'art", statut: "fait",
        intro: "Recenser les pieds prothétiques existants pour situer notre solution.",
        blocs: [
          { type: "texte", fond: "teinte", titre: "Panorama", html: "<p>[EXEMPLE] Les solutions vont du pied SACH, simple et peu coûteux, aux lames en carbone à restitution d'énergie. Peu de solutions imprimées en 3D ciblent l'enfant.</p>" },
          { type: "widget", nom: "map" },
          { type: "tableau", titre: "Comparatif détaillé", entetes: ["Solution", "Matériau", "Public", "Prix indicatif", "Points forts / faibles"], lignes: [["[…]", "[…]", "[…]", "[…]", "[…]"]] },
          { type: "citation", html: "[EXEMPLE] Positionnement : un pied à bas coût, imprimable localement et remplaçable au fil de la croissance de l'enfant." },
          { type: "docs", items: [{ nom: "Bibliographie", lien: "" }] }
        ] },

      /* ---------------------------------------------------------- 03 */
      { id: "mat", court: "Matériaux", titre: "Matériaux, procédé & caractérisation", statut: "fait",
        intro: "Choisir le matériau et le procédé, puis mesurer les propriétés réelles du PLA imprimé par flexion 3 points.",
        blocs: [
          { type: "widget", nom: "matrice" },
          { type: "texte", fond: "sombre", titre: "Pourquoi le PLA en FDM ?", html: "<p>[EXEMPLE] Rigidité correcte, faible coût, très facile à imprimer. En contrepartie, il est fragile et anisotrope : sa tenue dépend de l'orientation des couches.</p>" },
          { type: "etapes", titre: "Essai de flexion 3 points", items: [
            { titre: "Éprouvettes", texte: "[N] éprouvettes imprimées avec les paramètres du pied, orientations [à compléter]." },
            { titre: "Protocole", texte: "Entraxe [L] mm, vitesse [v] mm/min, machine [à compléter]." },
            { titre: "Dépouillement", texte: "E = L³·k / (4·b·h³) et σ = 3·F·L / (2·b·h²)." }] },
          { type: "figure", titre: "Courbes des éprouvettes", src: "", legende: "Force – flèche des éprouvettes" },
          { type: "chiffres", items: [{ val: "[…] GPa", label: "Module E mesuré" }, { val: "[…] MPa", label: "Contrainte à rupture" }, { val: "[…] %", label: "Dispersion" }] },
          { type: "bilan", reussites: ["[…]"], difficultes: ["[…]"] }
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
/* État de l'art : x = coût (1→5), y = restitution d'énergie (1→5) — INDICATIF */
const ETAT_ART = [
  { nom: "Pied SACH", techno: "Mousse / bois", x: 1.2, y: 1.2, public: "Adulte & enfant", note: "Talon amortissant, sans articulation. Référence à bas coût." },
  { nom: "Pied articulé", techno: "Mécanique", x: 2.0, y: 1.8, public: "Adulte", note: "Flexion plantaire par articulation et butées." },
  { nom: "Niagara Foot", techno: "Polymère injecté", x: 1.6, y: 3.0, public: "Adulte", note: "Pied monobloc en polymère, pensé pour les pays à faibles ressources." },
  { nom: "Lame carbone", techno: "Composite carbone", x: 4.6, y: 4.7, public: "Adulte, sportif", note: "Forte restitution d'énergie, coût élevé." },
  { nom: "Carbone pédiatrique", techno: "Composite carbone", x: 4.2, y: 4.0, public: "Enfant", note: "Gammes enfant des grands fabricants, à renouveler avec la croissance." },
  { nom: "Pieds 3D open-source", techno: "Impression FDM", x: 1.4, y: 2.4, public: "Variable", note: "Projets académiques et associatifs, peu validés en essais." },
  { nom: "Notre pied", techno: "Impression FDM", x: 1.3, y: 3.3, public: "Enfant", note: "Lame PLA dimensionnée + butée, coût minimal, adaptable à la croissance.", nous: true }
];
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
