/* =========================================================
   DONNÉES DU PORTFOLIO — c'est le seul fichier à modifier
   pour mettre à jour le contenu (texte, statut, chiffres).
   statut : "fait" | "en-cours" | "a-venir"
   Les textes marqués [EXEMPLE] sont à remplacer.
   ========================================================= */

const EQUIPE = [
  { nom: "Prénom NOM", role: "Membre 1 — à compléter", initiales: "P1", focus: "RDM, MEF Abaqus, essais" },
  { nom: "Prénom NOM", role: "Membre 2 — à compléter", initiales: "P2", focus: "CAO, impression, analyse de marche" }
];

const SEMESTRES = [
  { id: "S1", titre: "Pied prothétique pédiatrique en PLA", periode: "Sept. → Déc. 2026", actif: true },
  { id: "S2", titre: "Projet du semestre 2", periode: "Janv. → Juin 2027", actif: false }
];

/* Exigences clés affichées dans le bandeau */
const SPECS = [
  { val: "20°", label: "Inclinaison de la charge (avant-pied)" },
  { val: "270 N", label: "Charge de confort (marche)" },
  { val: "23 mm", label: "Flèche visée à 270 N" },
  { val: "1080 N", label: "Charge de sécurité (course, sauts)" }
];

const ETAPES = [
  {
    id: "cdc", num: "01", titre: "Cahier des charges", phase: "Définir", statut: "fait",
    resume: "Besoin, utilisateur cible (enfant), fonctions et critères chiffrés.",
    objectifs: ["Identifier l'utilisateur (âge, masse, activité)", "Traduire le besoin en fonctions (bête à cornes, pieuvre)", "Fixer les critères : charges, flèche, masse, coût"],
    contenu: "[EXEMPLE] Le pied s'adresse à un enfant de X ans pour une masse de Y kg. Les fonctions principales sont : supporter la charge, restituer l'énergie lors de la marche, assurer le confort…",
    livrables: ["Cahier des charges (PDF)", "Diagramme pieuvre"],
    widget: "cdc"
  },
  {
    id: "eda", num: "02", titre: "État de l'art", phase: "Définir", statut: "fait",
    resume: "Cartographie des pieds prothétiques existants : technologies, matériaux, prix.",
    objectifs: ["Recenser les solutions commerciales et open-source", "Les classer par technologie et niveau d'activité", "Identifier le positionnement de notre pied"],
    contenu: "[EXEMPLE] Les solutions vont du pied SACH, simple et peu coûteux, aux lames en carbone à restitution d'énergie. Peu de solutions imprimées en 3D ciblent l'enfant…",
    livrables: ["Tableau comparatif", "Sources bibliographiques"],
    widget: "map"
  },
  {
    id: "mat", num: "03", titre: "Choix matériaux & procédés", phase: "Définir", statut: "fait",
    resume: "Pourquoi le PLA et l'impression FDM : critères, comparaison, compromis.",
    objectifs: ["Comparer les matériaux imprimables", "Justifier le procédé (FDM)", "Lister les paramètres d'impression"],
    contenu: "[EXEMPLE] Le PLA a été retenu pour sa rigidité, son faible coût et sa facilité d'impression. Sa fragilité est la contrepartie principale…",
    livrables: ["Matrice de décision"],
    widget: "matrice"
  },
  {
    id: "rdm", num: "04", titre: "Dimensionnement RDM (poutre)", phase: "Dimensionner", statut: "fait",
    resume: "Premier dimensionnement à la main : modèle poutre en flexion.",
    objectifs: ["Modéliser la lame comme une poutre encastrée", "Calculer flèche et contrainte max", "Déduire les épaisseurs"],
    contenu: "[EXEMPLE] Poutre encastrée de longueur L, chargée à son extrémité par F·cos(20°). Flèche : f = F·L³ / (3·E·I), contrainte : σ = M·v / I…",
    livrables: ["Note de calcul manuscrite (scan)"],
    widget: "rdm"
  },
  {
    id: "cao", num: "05", titre: "Conception CAO", phase: "Concevoir", statut: "fait",
    resume: "Modélisation 3D du premier pied à partir des dimensions RDM.",
    objectifs: ["Traduire le dimensionnement en géométrie", "Prévoir l'interface avec l'emboîture", "Préparer l'impression"],
    contenu: "[EXEMPLE] Modèle réalisé sous [logiciel]. Points d'attention : rayons de raccordement, orientation des couches…",
    livrables: ["Captures CAO", "Mise en plan"]
  },
  {
    id: "imp", num: "06", titre: "Impression 3D", phase: "Fabriquer", statut: "fait",
    resume: "Fabrication FDM en PLA : paramètres et orientation.",
    objectifs: ["Choisir orientation, remplissage, nb de parois", "Imprimer pied et éprouvettes"],
    contenu: "[EXEMPLE] Remplissage X %, Y parois, hauteur de couche Z mm, durée d'impression…",
    livrables: ["Photos d'impression", "Fiche paramètres"]
  },
  {
    id: "flex", num: "07", titre: "Flexion 3 points — éprouvettes", phase: "Caractériser", statut: "fait",
    resume: "Caractérisation du PLA imprimé : module et contrainte à rupture.",
    objectifs: ["Mesurer E et σ_rupture réels du PLA imprimé", "Évaluer l'effet de l'orientation des couches"],
    contenu: "[EXEMPLE] N éprouvettes testées. Module moyen E = … GPa, contrainte à rupture σ = … MPa. Ces valeurs remplacent celles de la fiche matière dans les calculs.",
    livrables: ["Courbes d'essai", "Tableau des résultats"]
  },
  {
    id: "marche", num: "08", titre: "Analyse de marche (MATLAB)", phase: "Caractériser", statut: "en-cours",
    resume: "Capture 3D en salle de biomécanique, cinématique et efforts sous MATLAB.",
    objectifs: ["Placer les marqueurs sur les articulations", "Reconstruire la cinématique (angles cheville, genou)", "Estimer les efforts au sol"],
    contenu: "[EN COURS] Les angles de cheville doivent justifier la position de la butée ajoutée en étape 11.",
    livrables: ["Script MATLAB", "Courbes angles / efforts"]
  },
  {
    id: "essai1", num: "09", titre: "Essai pied n°1 — banc", phase: "Valider", statut: "fait",
    resume: "Charge imposée sur l'avant-pied à 20°. Analyse force–déplacement et rupture.",
    objectifs: ["Vérifier la flèche de 23 mm à 270 N", "Tenir 1080 N (coef. de sécurité)", "Comprendre le mode de rupture"],
    contenu: "[EXEMPLE] Le pied a cassé à … N pour une flèche de … mm. La rupture s'est amorcée au niveau de … (délaminage entre couches / concentration de contraintes).",
    livrables: ["Courbe F–d", "Photos du faciès de rupture"],
    widget: "courbe"
  },
  {
    id: "mef", num: "10", titre: "Dimensionnement MEF (Abaqus)", phase: "Dimensionner", statut: "fait",
    resume: "Modèle éléments finis plus fin : itérations de géométrie, contraintes, flèche.",
    objectifs: ["Recaler le modèle sur l'essai n°1", "Itérer sur la géométrie", "Localiser les zones critiques"],
    contenu: "[EXEMPLE] Maillage C3D10, conditions aux limites…, recalage : écart de X % avec l'essai. Itérations présentées ci-dessous.",
    livrables: ["Cartes de Von Mises", "Tableau des itérations"],
    widget: "iterations"
  },
  {
    id: "butee", num: "11", titre: "Ajout d'une butée", phase: "Concevoir", statut: "fait",
    resume: "Limiter la dorsiflexion pour reproduire le fonctionnement naturel de la cheville.",
    objectifs: ["Définir l'angle de butée", "Faire le lien avec l'analyse de marche (étape 08)"],
    contenu: "[EXEMPLE] La butée entre en contact à partir d'une flèche de … mm, ce qui correspond à un angle de … °, cohérent avec la dorsiflexion maximale observée en marche.",
    livrables: ["CAO avec butée", "Résultat MEF avec contact"]
  },
  {
    id: "metro", num: "12", titre: "Métrologie", phase: "Fabriquer", statut: "en-cours",
    resume: "Écart entre pied imprimé et modèle CAO.",
    objectifs: ["Mesurer les cotes critiques", "Quantifier les écarts de fabrication"],
    contenu: "[À COMPLÉTER] Moyens de mesure, cotes contrôlées, écarts.",
    livrables: ["Rapport de mesure"]
  },
  {
    id: "essai2", num: "13", titre: "Essai pied n°2 & conclusion", phase: "Valider", statut: "a-venir",
    resume: "Validation du pied optimisé, comparaison avec le pied n°1, conclusion.",
    objectifs: ["Comparer essai / MEF / exigences", "Conclure et proposer des pistes"],
    contenu: "[À VENIR] Résultats après l'essai.",
    livrables: ["Courbes F–d pied n°2", "Présentation finale"]
  }
];

/* ---- État de l'art : valeurs INDICATIVES à vérifier/compléter ----
   x = coût (1 faible → 5 élevé), y = restitution d'énergie (1 → 5) */
const ETAT_ART = [
  { nom: "Pied SACH", techno: "Mousse / bois", x: 1.2, y: 1.2, public: "Adulte & enfant", note: "Talon amortissant, sans articulation. Référence low-cost." },
  { nom: "Pied articulé uniaxial", techno: "Mécanique", x: 2.0, y: 1.8, public: "Adulte", note: "Flexion plantaire par articulation et butées." },
  { nom: "Niagara Foot", techno: "Polymère injecté", x: 1.6, y: 3.0, public: "Adulte", note: "Pied monobloc à lame en polymère pour pays à faibles ressources." },
  { nom: "Lame carbone (type Flex-Foot)", techno: "Composite carbone", x: 4.6, y: 4.7, public: "Adulte, sportif", note: "Forte restitution d'énergie, coût élevé." },
  { nom: "Pied carbone pédiatrique", techno: "Composite carbone", x: 4.2, y: 4.0, public: "Enfant", note: "Gammes enfant des grands fabricants, à renouveler avec la croissance." },
  { nom: "Pieds imprimés 3D open-source", techno: "Impression FDM", x: 1.4, y: 2.4, public: "Variable", note: "Projets académiques et associatifs, peu validés en essais." },
  { nom: "Notre pied (S1)", techno: "Impression FDM", x: 1.3, y: 3.2, public: "Enfant", note: "Objectif : lame PLA dimensionnée + butée, coût minimal et adaptable à la croissance.", nous: true }
];

/* ---- Matrice de décision matériaux (notes /5, à ajuster) ---- */
const MATRICE = {
  criteres: [ { nom: "Rigidité", poids: 3 }, { nom: "Résistance", poids: 3 }, { nom: "Coût", poids: 2 }, { nom: "Facilité d'impression", poids: 2 }, { nom: "Disponibilité école", poids: 1 } ],
  materiaux: [
    { nom: "PLA", notes: [4, 3, 5, 5, 5] },
    { nom: "PETG", notes: [3, 3, 4, 4, 4] },
    { nom: "Nylon (PA)", notes: [2, 4, 3, 2, 2] },
    { nom: "ABS", notes: [3, 3, 4, 3, 3] }
  ]
};

/* ---- Essai pied n°1 : remplacer par vos mesures (d en mm, F en N) ---- */
const ESSAI1 = {
  exemple: true,
  points: [[0,0],[2,22],[4,46],[6,70],[8,95],[10,120],[12,146],[14,172],[16,197],[18,222],[20,246],[22,268],[24,290],[26,311],[28,330],[30,346],[31,352],[31.5,40]],
  rupture: { d: 31, F: 352 }
};

/* ---- Itérations MEF : à remplacer ---- */
const ITERATIONS = [
  { v: "V0", desc: "Géométrie du pied n°1 (recalage)", fleche: 30.5, vm: 62, ok: false },
  { v: "V1", desc: "Épaississement zone de rupture", fleche: 25.1, vm: 44, ok: false },
  { v: "V2", desc: "Rayon de raccordement augmenté", fleche: 23.4, vm: 35, ok: true },
  { v: "V3", desc: "V2 + butée (contact)", fleche: 23.0, vm: 31, ok: true }
];
