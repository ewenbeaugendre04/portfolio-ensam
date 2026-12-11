# -*- coding: mbcs -*-
#
# Script Abaqus/CAE - Essai pied PLA sur planche acier
#
# FONCTIONNEMENT EN 2 LANCEMENTS (comme les groupes de Code_Aster) :
#
#   1er lancement : importe le pied (VERSION) dans Model-1 et s'arrete.
#   -> Dans le module Part, sur la piece 'Pied', creer a la main les sets
#      voulus (Tools > Set > Create..., type Geometry) :
#         FIN           faces a mailler a MESH_SIZE_FIN (reste a MESH_SIZE_PIED)
#         BUTEE         faces de la butee ET de la surface qu'elle touche
#                       -> auto-contact limite a ces faces
#         ENCASTREMENT  faces encastrees (si absent : selection automatique)
#      Les deux sets sont facultatifs.
#   2e lancement : construit le modele 'Calcul' (planche, contacts, maillage
#      du pied en tetraedres de MESH_SIZE_PIED), positionne la planche en contact ponctuel,
#      lance le calcul et s'arrete a la fin du job.
#      On peut le relancer autant de fois que voulu (Calcul est recree).
#
#   Nouvelle version du pied : File > New Model Database, changer VERSION,
#   et relancer. Les sets de la version precedente sont recrees tout seuls
#   (faces/aretes les plus proches des points memorises dans REF_FILE) :
#   il suffit de les verifier/corriger, puis de relancer pour calculer.
#
# Modele :
#   - planche (via RP + MPC BEAM) bloquee dans toutes les directions en Initial,
#     liberee en U3 dans Step-1 ; effort FORCE selon +Z sur le RP
#   - Int-1 : contact planche / pied  -> IntProp-1 (penalite, mu = 0.15)
#   - Int-2 : auto-contact pied / pied -> IntProp-2 (penalite, mu = 0.45)
#
from abaqus import *
from abaqusConstants import *
from caeModules import *
from driverUtils import executeOnCaeStartup
import os
import json
import time

executeOnCaeStartup()

# ---------------------------------------------------------------------------
# PARAMETRES
# ---------------------------------------------------------------------------
VERSION   = 'v43_c'
IGES_FILE = 'C:/Users/exenb/Downloads/Pied_final_%s.igs' % VERSION
CAE_FILE  = 'C:/Users/exenb/Downloads/%s' % VERSION      # sans extension
JOB_NAME  = 'Job-%s' % VERSION.replace('.', '_')

FORCE     = 1080.0     # N, selon +Z (cf3)
# Pilotage du chargement en Step-1 :
#   'force'       : effort FORCE sur le RP, U3 libre (consigne d'origine)
#   'deplacement' : U3 impose = U3_MAX sur le RP ; la force est lue en RF3.
#                   Beaucoup plus robuste si le pied flechit fort ou si la
#                   butee entre en contact ; on lit la courbe jusqu'a FORCE.
PILOTAGE  = 'deplacement'
U3_MAX    = 34.0       # mm, utilise seulement en pilotage 'deplacement'
AUTO_CONTACT = True    # False : pas de contact pied/pied (diagnostic)
E_PLA     = 2670.0     # MPa, module d'Young du PLA
MU_PLANCHE_PIED = 0.15 # IntProp-1
MU_PIED_PIED    = 0.30 # IntProp-2

# Deplacement supplementaire du pied dans l'assemblage (mm, repere global)
DEPL_PIED = (0.0, -100.0, 10.0)   # -100 en Y, +10 en Z

# Mise en contact automatique de la planche sur le pied
JEU_INITIAL = 0.0      # mm : 0 = contact ponctuel exact
ADJ_TOL     = 0.05     # mm : noeuds a moins de ADJ_TOL ramenes au contact

# Encastrement automatique (utilise seulement si pas de set ENCASTREMENT) :
# faces a l'extremite du pied selon un axe (coordonnees IGES)
ENC_AXIS  = 2          # 0 = X, 1 = Y, 2 = Z
ENC_SIDE  = 'max'      # 'max' ou 'min'
ENC_TOL   = 0.5        # mm

# Maillage
MESH_SIZE_PLANCHE = 7.0   # hexa C3D8, integration complete
MESH_SIZE_PIED    = 7.0   # tetra quadratiques C3D10 : taille hors set FIN
MESH_SIZE_FIN     = 3.5   # faces du set FIN

# Post-traitement automatique
F_RESULTATS = 1080.0      # N : deformee + contraintes max a cet effort
F_DEPL      = 270.0       # N : deplacement du RP (M_SET-1) a cet effort

# Calcul
SUBMIT      = True     # lancer le calcul (le script s'arrete a la fin du job)
INC_INITIAL = 0.02     # premier increment (fraction de l'effort)
NCPU        = 4        # coeurs (remettre 1 si erreur de licence)
SUPPRIMER_LCK = True   # supprimer un .lck restant d'un calcul precedent
                       # (s'assurer qu'aucun autre calcul ne tourne)

# Memorisation des sets d'une version a l'autre
# Au 2e lancement, un point de chaque face/arete des sets est enregistre dans
# REF_FILE. Au 1er lancement d'une nouvelle version, les sets sont recrees en
# prenant les faces/aretes les plus proches de ces points (a REF_TOL pres).
REF_FILE   = 'C:/Users/exenb/Downloads/sets_pied_reference.json'
REF_TOL    = 3.0       # mm : distance max pour reconnaitre une face/arete
UTILISER_REF = True    # recreer les sets depuis REF_FILE a l'import
SAUVER_REF   = True    # mettre a jour REF_FILE au 2e lancement
ENCHAINER    = False   # True : apres import + sets auto, calculer directement
SETS_MEMORISES = ('FIN', 'BUTEE', 'ENCASTREMENT')

MODELE_IMPORT = 'Model-1'
MODELE_CALCUL = 'Calcul'


# ---------------------------------------------------------------------------
# OUTILS
# ---------------------------------------------------------------------------
def seq_par_indices(tableau, indices):
    """Construit une sequence (faces, aretes...) a partir d'indices."""
    seq = None
    for i in indices:
        el = tableau[i:i + 1]
        seq = el if seq is None else seq + el
    return seq

def essayer(description, fonction):
    """Execute fonction() ; en cas d'erreur, affiche le message sans arreter."""
    try:
        fonction()
        print('OK : %s' % description)
        return True
    except Exception as e:
        print('ECHEC : %s -> %s' % (description, e))
        return False


def sauver_reference(p):
    """Enregistre un point sur chaque face/arete des sets memorises."""
    data = {}
    for nom in SETS_MEMORISES:
        if nom not in p.sets.keys():
            continue
        st = p.sets[nom]
        data[nom] = {'faces': [list(f.pointOn[0]) for f in st.faces],
                     'edges': [list(e.pointOn[0]) for e in st.edges]}
    if not data:
        return
    with open(REF_FILE, 'w') as fic:
        json.dump(data, fic, indent=1)
    print('Reference des sets enregistree : %s (%s)'
          % (REF_FILE, ', '.join(sorted(data.keys()))))

def plus_proches(tableau, points):
    """Indices des entites les plus proches de chaque point (a REF_TOL pres)."""
    idx = set()
    if not points:
        return idx
    try:
        res = tableau.getClosest(coordinates=tuple(tuple(c) for c in points),
                                 searchTolerance=REF_TOL)
        for val in res.values():
            idx.add(val[0].index)
    except Exception:
        for c in points:          # repli : recherche point par point
            try:
                idx.add(tableau.findAt((tuple(c), )).index)
            except Exception:
                pass
    return idx

def appliquer_reference(p):
    """Recree les sets sur la piece p a partir de REF_FILE."""
    with open(REF_FILE) as fic:
        data = json.load(fic)
    for nom in SETS_MEMORISES:
        if nom not in data:
            continue
        d = data[nom]
        kw, bilan = {}, []
        for typ, tableau in (('faces', p.faces), ('edges', p.edges)):
            pts = d.get(typ, [])
            if not pts:
                continue
            idx = plus_proches(tableau, pts)
            bilan.append('%d/%d %s' % (len(idx), len(pts),
                                       'faces' if typ == 'faces' else 'aretes'))
            if idx:
                kw[typ] = seq_par_indices(tableau, sorted(idx))
        if kw:
            p.Set(name=nom, **kw)
        print('Set %-12s recree : %s' % (nom, ', '.join(bilan)))


# ===========================================================================
# 1er LANCEMENT : IMPORT DU PIED
# ===========================================================================
def etape1_import():
    mI = mdb.models[MODELE_IMPORT]
    iges = mdb.openIges(IGES_FILE, msbo=False, trimCurve=DEFAULT,
                        scaleFromFile=OFF)
    mI.PartFromGeometryFile(name='Pied', geometryFile=iges, combine=False,
        stitchTolerance=1.0, dimensionality=THREE_D, type=DEFORMABLE_BODY,
        convertToAnalytical=1, stitchEdges=1)
    p = mI.parts['Pied']
    if len(p.cells) == 0:
        raise ValueError("Le pied importe n'est pas un solide (0 cellule) : "
                         "verifier l'IGES / la tolerance de couture.")
    refAppliquee = False
    if UTILISER_REF and os.path.exists(REF_FILE):
        appliquer_reference(p)
        refAppliquee = True
    mdb.saveAs(pathName=CAE_FILE)
    session.viewports['Viewport: 1'].setValues(displayedObject=p)
    if refAppliquee and ENCHAINER:
        return True
    print('=' * 70)
    if refAppliquee:
        print('Sets recrees automatiquement depuis %s.' % REF_FILE)
        print('Verifier / corriger les sets sur la piece Pied (Tools > Set >')
        print('Edit), puis relancer ce script pour calculer.')
        print('=' * 70)
        return False
    print('ETAPE 1 TERMINEE : pied %s importe (%d faces, %d aretes).'
          % (VERSION, len(p.faces), len(p.edges)))
    print('Creer maintenant sur la piece Pied (Tools > Set > Create, Geometry)')
    print('les sets voulus (faces) : FIN, BUTEE, ENCASTREMENT.')
    print('Puis relancer ce script pour construire et calculer le modele.')
    print('=' * 70)
    return False


# ===========================================================================
# 2e LANCEMENT : MODELE COMPLET + CALCUL
# ===========================================================================
def etape2_calcul():
    pSource = mdb.models[MODELE_IMPORT].parts['Pied']
    if SAUVER_REF:
        sauver_reference(pSource)

    # --- Modele de calcul recree a chaque lancement -----------------------
    if JOB_NAME in mdb.jobs.keys():
        del mdb.jobs[JOB_NAME]
    if MODELE_CALCUL in mdb.models.keys():
        del mdb.models[MODELE_CALCUL]
    m = mdb.Model(name=MODELE_CALCUL, modelType=STANDARD_EXPLICIT)

    pPied = m.Part(name='Pied', objectToCopy=pSource)
    # Recopie des sets manuels s'ils n'ont pas suivi la copie
    for nom in pSource.sets.keys():
        if nom in pPied.sets.keys():
            continue
        st = pSource.sets[nom]
        kw = {}
        if len(st.faces):
            kw['faces'] = seq_par_indices(pPied.faces, [f.index for f in st.faces])
        if len(st.edges):
            kw['edges'] = seq_par_indices(pPied.edges, [e.index for e in st.edges])
        if len(st.cells):
            kw['cells'] = seq_par_indices(pPied.cells, [c.index for c in st.cells])
        if kw:
            pPied.Set(name=nom, **kw)
    setsPied = pPied.sets.keys()
    print('Sets trouves sur le pied : %s' % (', '.join(setsPied) or 'aucun'))

    # --- Planche (Part-2), 200 x 50 x 5 mm --------------------------------
    s = m.ConstrainedSketch(name='__profile__', sheetSize=200.0)
    s.rectangle(point1=(-96.25, 40.0), point2=(96.25, -28.75))
    pPlaque = m.Part(name='Part-2', dimensionality=THREE_D,
                     type=DEFORMABLE_BODY)
    pPlaque.BaseSolidExtrude(sketch=s, depth=5.0)
    del m.sketches['__profile__']
    s1 = pPlaque.features['Solid extrude-1'].sketch
    m.ConstrainedSketch(name='__edit__', objectToCopy=s1)
    s2 = m.sketches['__edit__']
    v = s2.vertices
    pPlaque.projectReferencesOntoSketch(sketch=s2,
        upToFeature=pPlaque.features['Solid extrude-1'], filter=COPLANAR_EDGES)
    s2.ObliqueDimension(vertex1=v[3], vertex2=v[0],
        textPoint=(-79.9257888793945, 63.2771224975586), value=50.0)
    s2.ObliqueDimension(vertex1=v[0], vertex2=v[1],
        textPoint=(15.4028339385986, 2.4591064453125), value=200.0)
    pPlaque.features['Solid extrude-1'].setValues(sketch=s2)
    del m.sketches['__edit__']
    pPlaque.regenerate()

    # --- Materiaux et sections ---------------------------------------------
    m.Material(name='PLA')
    m.materials['PLA'].Elastic(table=((E_PLA, 0.3), ))
    m.Material(name='Acier')
    m.materials['Acier'].Elastic(table=((200000.0, 0.3), ))
    m.HomogeneousSolidSection(name='Section-plaque', material='Acier',
                              thickness=None)
    m.HomogeneousSolidSection(name='Section-pied', material='PLA',
                              thickness=None)
    pPlaque.SectionAssignment(
        region=pPlaque.Set(cells=pPlaque.cells, name='Set-1'),
        sectionName='Section-plaque', offset=0.0, offsetType=MIDDLE_SURFACE,
        offsetField='', thicknessAssignment=FROM_SECTION)
    pPied.SectionAssignment(
        region=pPied.Set(cells=pPied.cells, name='SET_PIED'),
        sectionName='Section-pied', offset=0.0, offsetType=MIDDLE_SURFACE,
        offsetField='', thicknessAssignment=FROM_SECTION)

    # --- Encastrement : set manuel, sinon selection automatique ------------
    if 'ENCASTREMENT' in setsPied and len(pPied.sets['ENCASTREMENT'].faces):
        facesEnc = pPied.sets['ENCASTREMENT'].faces
        print('Encastrement : set manuel, %d face(s)' % len(facesEnc))
    else:
        bb = pPied.cells.getBoundingBox()
        low, high = list(bb['low']), list(bb['high'])
        bL = [c - 1.0 for c in low]
        bH = [c + 1.0 for c in high]
        if ENC_SIDE == 'max':
            bL[ENC_AXIS] = high[ENC_AXIS] - ENC_TOL
        else:
            bH[ENC_AXIS] = low[ENC_AXIS] + ENC_TOL
        facesEnc = pPied.faces.getByBoundingBox(xMin=bL[0], yMin=bL[1],
            zMin=bL[2], xMax=bH[0], yMax=bH[1], zMax=bH[2])
        if len(facesEnc) == 0:
            raise ValueError("Aucune face d'encastrement : creer un set "
                             "ENCASTREMENT ou revoir ENC_AXIS / ENC_SIDE.")
        pPied.Set(faces=facesEnc, name='ENCASTREMENT')
        print('Encastrement : selection automatique, %d face(s)'
              % len(facesEnc))
    idxEnc = set(f.index for f in facesEnc)

    # --- Maillage de la planche --------------------------------------------
    pPlaque.seedPart(size=MESH_SIZE_PLANCHE, deviationFactor=0.1,
                     minSizeFactor=0.1)
    pPlaque.setMeshControls(regions=pPlaque.cells, elemShape=HEX,
                            technique=STRUCTURED)
    pPlaque.setElementType(regions=(pPlaque.cells, ), elemTypes=(
        mesh.ElemType(elemCode=C3D8, elemLibrary=STANDARD,
                      secondOrderAccuracy=OFF, distortionControl=DEFAULT),
        mesh.ElemType(elemCode=C3D6, elemLibrary=STANDARD),
        mesh.ElemType(elemCode=C3D4, elemLibrary=STANDARD)))
    pPlaque.generateMesh()

    # --- Maillage du pied : tetraedres de MESH_SIZE_PIED partout -----------
    pPied.seedPart(size=MESH_SIZE_PIED, deviationFactor=0.1, minSizeFactor=0.1)
    if 'FIN' in pPied.sets.keys():
        stF = pPied.sets['FIN']
        idxF = set(e.index for e in stF.edges)
        for f in stF.faces:
            idxF.update(f.getEdges())
        if idxF:
            pPied.seedEdgeBySize(edges=seq_par_indices(pPied.edges, sorted(idxF)),
                size=MESH_SIZE_FIN, deviationFactor=0.1, minSizeFactor=0.1,
                constraint=FINER)
            print('Set FIN : %d face(s), %d aretes a %g mm'
                  % (len(stF.faces), len(idxF), MESH_SIZE_FIN))
    else:
        print('Pas de set FIN : tout le pied a %g mm' % MESH_SIZE_PIED)

    pPied.setMeshControls(regions=pPied.cells, elemShape=TET, technique=FREE)
    # Pied : quadratique, integration complete (C3D20 / C3D15 / C3D10)
    pPied.setElementType(regions=(pPied.cells, ), elemTypes=(
        mesh.ElemType(elemCode=C3D20, elemLibrary=STANDARD),
        mesh.ElemType(elemCode=C3D15, elemLibrary=STANDARD),
        mesh.ElemType(elemCode=C3D10, elemLibrary=STANDARD)))
    pPied.generateMesh()
    print('Pied : %d elements' % len(pPied.elements))

    # --- Assemblage (meme positionnement que le replay) --------------------
    a = m.rootAssembly
    a.DatumCsysByDefault(CARTESIAN)
    iPied = a.Instance(name='Pied-1', part=pPied, dependent=ON)
    iPlaque = a.Instance(name='Part-2-1', part=pPlaque, dependent=ON)
    a.rotate(instanceList=('Part-2-1', ), axisPoint=(96.25, 40.0, 5.0),
             axisDirection=(-192.5, 0.0, 0.0), angle=-20.0)
    a.translate(instanceList=('Part-2-1', ),
                vector=(-66.441244, -2.710607, -150.737134))
    a.rotate(instanceList=('Pied-1', 'Part-2-1'),
             axisPoint=(29.808756, -27.314475, -169.251019),
             axisDirection=(-50.0, 0.0, 0.0), angle=20.0)
    a.translate(instanceList=('Part-2-1', ), vector=(0.0, 20.0, 0.0))
    a.translate(instanceList=('Pied-1', ), vector=(5.0, 0.0, 0.0))
    a.translate(instanceList=('Pied-1', ), vector=DEPL_PIED)

    # --- Mise en contact ponctuel automatique planche / pied ---------------
    a.regenerate()
    faceContact = iPlaque.faces.getSequenceFromMask(mask=('[#10 ]', ), )[0]
    nF = faceContact.getNodes()
    xsP = [n.coordinates[0] for n in nF]
    ysP = [n.coordinates[1] for n in nF]
    zsP = [n.coordinates[2] for n in nF]
    zPlanche = sum(zsP) / len(zsP)
    xMin, xMax, yMin, yMax = min(xsP), max(xsP), min(ysP), max(ysP)
    zPied = [n.coordinates[2] for n in iPied.nodes
             if xMin <= n.coordinates[0] <= xMax
             and yMin <= n.coordinates[1] <= yMax]
    if not zPied:
        raise ValueError("Aucun noeud du pied au-dessus de la planche en X/Y : "
                         "revoir DEPL_PIED (le pied est a cote de la planche).")
    if sum(zPied) / len(zPied) > zPlanche:
        dz = min(zPied) - zPlanche - JEU_INITIAL
    else:
        dz = max(zPied) - zPlanche + JEU_INITIAL
        print('ATTENTION : le pied est sous la planche, FORCE devrait etre < 0')
    a.translate(instanceList=('Part-2-1', ), vector=(0.0, 0.0, dz))
    a.regenerate()
    print('Planche translatee de dz = %.3f mm (contact ponctuel)' % dz)

    rp = a.ReferencePoint(point=(4.808756, 100.685525, -200.251019 + dz))
    rpSet = a.Set(referencePoints=(a.referencePoints[rp.id], ),
                  name='m_Set-1')
    sSet = a.Set(faces=iPlaque.faces.getSequenceFromMask(mask=('[#20 ]', ), ),
                 name='s_Set-1')
    m.MultipointConstraint(name='Constraint-1', controlPoint=rpSet,
        surface=sSet, mpcType=BEAM_MPC, userMode=DOF_MODE_MPC, userType=0,
        csys=None)
    surfPlanche = a.Surface(
        side1Faces=iPlaque.faces.getSequenceFromMask(mask=('[#10 ]', ), ),
        name='SURF_PLANCHE')

    # --- Step, chargement, conditions aux limites --------------------------
    m.StaticStep(name='Step-1', previous='Initial', initialInc=INC_INITIAL,
                 maxInc=0.05, maxNumInc=2000, minInc=1e-10, nlgeom=ON)
    # Controles adaptes au contact : plus d'iterations avant de couper
    # l'increment (analyse "discontinue") et 20 tentatives au lieu de 5
    essayer('Controles de convergence pour le contact',
        lambda: m.steps['Step-1'].control.setValues(allowPropagation=OFF,
            resetDefaultValues=OFF, discontinuous=ON,
            timeIncrementation=(8.0, 10.0, 9.0, 16.0, 10.0, 4.0, 12.0, 20.0,
                                6.0, 3.0, 50.0)))
    # Historique du RP a chaque increment
    m.HistoryOutputRequest(name='H-RP', createStepName='Step-1',
                           variables=('U3', 'CF3', 'RF3'), region=rpSet,
                           frequency=1)
    m.EncastreBC(name='BC-1', createStepName='Initial',
                 region=iPied.sets['ENCASTREMENT'], localCsys=None)
    m.DisplacementBC(name='BC-2', createStepName='Initial', region=rpSet,
        u1=SET, u2=SET, u3=SET, ur1=SET, ur2=SET, ur3=SET,
        amplitude=UNSET, distributionType=UNIFORM, fieldName='',
        localCsys=None)
    if PILOTAGE == 'deplacement':
        sens = 1.0 if FORCE >= 0 else -1.0
        m.boundaryConditions['BC-2'].setValuesInStep(stepName='Step-1',
                                                     u3=sens * U3_MAX)
        print('Pilotage en deplacement : U3 = %g mm (lire RF3)'
              % (sens * U3_MAX))
    else:
        m.ConcentratedForce(name='Load-1', createStepName='Step-1',
                            region=rpSet, cf3=FORCE, distributionType=UNIFORM,
                            field='', localCsys=None)
        m.boundaryConditions['BC-2'].setValuesInStep(stepName='Step-1',
                                                     u3=FREED)
        print('Pilotage en force : %g N' % FORCE)

    # --- Proprietes d'interaction ------------------------------------------
    for nom, mu in (('IntProp-1', MU_PLANCHE_PIED), ('IntProp-2', MU_PIED_PIED)):
        m.ContactProperty(nom)
        ip = m.interactionProperties[nom]
        ip.NormalBehavior(pressureOverclosure=HARD, allowSeparation=ON,
            contactStiffness=DEFAULT, contactStiffnessScaleFactor=1.0,
            clearanceAtZeroContactPressure=0.0, stiffnessBehavior=LINEAR,
            constraintEnforcementMethod=PENALTY)
        ip.TangentialBehavior(formulation=PENALTY, directionality=ISOTROPIC,
            slipRateDependency=OFF, pressureDependency=OFF,
            temperatureDependency=OFF, dependencies=0, table=((mu, ), ),
            shearStressLimit=None, maximumElasticSlip=FRACTION,
            fraction=0.005, elasticSlipStiffness=None)

    # --- Interactions --------------------------------------------------------
    surfPied = a.Surface(side1Faces=seq_par_indices(
        iPied.faces, [f.index for f in iPied.faces if f.index not in idxEnc]),
        name='SURF_PIED')

    m.SurfaceToSurfaceContactStd(name='Int-1', createStepName='Initial',
        main=surfPlanche, secondary=surfPied, sliding=FINITE,
        thickness=ON, interactionProperty='IntProp-1', adjustMethod=NONE,
        initialClearance=OMIT, datumAxis=None, clearanceRegion=None)
    print('OK : Int-1 planche/pied creee')
    essayer('Int-1 : ajustement des noeuds a moins de %g mm' % ADJ_TOL,
        lambda: m.interactions['Int-1'].setValues(adjustMethod=TOLERANCE,
                                                  adjustTolerance=ADJ_TOL))
    if essayer('Controle de contact avec stabilisation automatique',
            lambda: m.StdContactControl(name='Stabilisation',
                                        stabilizeChoice=AUTOMATIC)):
        essayer('Int-1 : stabilisation appliquee',
            lambda: m.interactions['Int-1'].setValues(
                contactControls='Stabilisation'))

    surfAuto = surfPied
    if 'BUTEE' in setsPied and len(pPied.sets['BUTEE'].faces):
        idxB = [f.index for f in pPied.sets['BUTEE'].faces
                if f.index not in idxEnc]
        surfAuto = a.Surface(side1Faces=seq_par_indices(iPied.faces, idxB),
                             name='SURF_BUTEE')
        print('Auto-contact limite au set BUTEE : %d face(s)' % len(idxB))
    else:
        print('Pas de set BUTEE (faces) : auto-contact sur tout le pied (lent)')
    if AUTO_CONTACT:
        # Surface a surface impose : le noeud-surface est deconseille en C3D10
        if not essayer('Int-2 auto-contact pied/pied (surface a surface)',
                lambda: m.SelfContactStd(name='Int-2', createStepName='Initial',
                    surface=surfAuto, interactionProperty='IntProp-2',
                    enforcement=SURFACE_TO_SURFACE, thickness=ON)):
            essayer('Int-2 auto-contact pied/pied',
                lambda: m.SelfContactStd(name='Int-2', createStepName='Initial',
                    surface=surfAuto, interactionProperty='IntProp-2',
                    thickness=ON))
        if 'Stabilisation' in m.contactControls.keys():
            essayer('Int-2 : stabilisation appliquee',
                lambda: m.interactions['Int-2'].setValues(
                    contactControls='Stabilisation'))
    else:
        print('AUTO_CONTACT = False : pas de contact pied/pied (diagnostic)')

    manquantes = [n for n in (('Int-1', 'Int-2') if AUTO_CONTACT else ('Int-1', ))
                  if n not in m.interactions.keys()]
    if manquantes:
        raise ValueError('Interaction(s) manquante(s) : %s - calcul non lance. '
                         'Voir les messages ECHEC.' % ', '.join(manquantes))

    # --- Job -----------------------------------------------------------------
    mdb.Job(name=JOB_NAME, model=MODELE_CALCUL,
        description='Pied %s' % VERSION, type=ANALYSIS, atTime=None,
        waitMinutes=0, waitHours=0, queue=None, memory=90,
        memoryUnits=PERCENTAGE, getMemoryFromAnalysis=True,
        explicitPrecision=SINGLE, nodalOutputPrecision=SINGLE, echoPrint=OFF,
        modelPrint=OFF, contactPrint=OFF, historyPrint=OFF, userSubroutine='',
        scratch='', resultsFormat=ODB, numCpus=NCPU, numDomains=NCPU,
        multiprocessingMode=DEFAULT, numGPUs=0)
    mdb.saveAs(pathName=CAE_FILE)
    session.viewports['Viewport: 1'].setValues(displayedObject=a)

    # --- Calcul + courbe U3 / CF3 du RP ------------------------------------
    if not SUBMIT:
        print('Modele pret (SUBMIT = False) : lancer %s depuis le Job Manager'
              % JOB_NAME)
        return
    odbPath = os.path.join(os.getcwd(), JOB_NAME + '.odb')
    # Fermer toute ODB de ce job encore ouverte dans CAE (verrouille le .lck)
    for nomOdb in list(session.odbs.keys()):
        if os.path.basename(nomOdb).lower() == (JOB_NAME + '.odb').lower():
            try:
                session.odbs[nomOdb].close()
                print('ODB fermee : %s' % nomOdb)
            except Exception:
                pass
    lck = os.path.join(os.getcwd(), JOB_NAME + '.lck')
    if os.path.exists(lck):
        if SUPPRIMER_LCK:
            try:
                os.remove(lck)
                print('Fichier de verrouillage supprime : %s' % lck)
            except Exception as e:
                raise ValueError('Impossible de supprimer %s (%s) : un calcul '
                                 'tourne peut-etre encore.' % (lck, e))
        else:
            raise ValueError('%s existe : verifier qu\'aucun calcul ne tourne, '
                             'le supprimer et relancer.' % lck)
    t0 = time.time()
    mdb.jobs[JOB_NAME].submit(consistencyChecking=OFF)
    mdb.jobs[JOB_NAME].waitForCompletion()
    statut = mdb.jobs[JOB_NAME].status
    print('Job %s termine (%s) en %.0f s - resultats : %s'
          % (JOB_NAME, statut, time.time() - t0, odbPath))
    if os.path.exists(odbPath):
        post_traitement(odbPath)


# ===========================================================================
# POST-TRAITEMENT : deformee + contraintes a F_RESULTATS, U3 a F_DEPL
# ===========================================================================
def interpoler(temps, forces, valeurs, cible):
    """(temps, valeur) au premier passage de forces par cible, ou None."""
    for i in range(1, len(forces)):
        f0, f1 = forces[i - 1], forces[i]
        if f0 <= cible <= f1 and f1 > f0:
            r = (cible - f0) / (f1 - f0)
            return (temps[i - 1] + r * (temps[i] - temps[i - 1]),
                    valeurs[i - 1] + r * (valeurs[i] - valeurs[i - 1]))
    return None

def post_traitement(odbPath):
    odb = session.openOdb(name=odbPath)
    step = odb.steps['Step-1']
    hrRP = None
    for hr in step.historyRegions.values():
        if 'U3' in hr.historyOutputs.keys():
            hrRP = hr
            break
    if hrRP is None:
        print("Historique du RP introuvable")
        return
    varF = 'RF3' if PILOTAGE == 'deplacement' else 'CF3'
    temps = [t for t, v in hrRP.historyOutputs['U3'].data]
    u3 = [v for t, v in hrRP.historyOutputs['U3'].data]
    forces = [abs(v) for t, v in hrRP.historyOutputs[varF].data]
    lignes = ['Resultats %s (%s), effort max atteint : %.1f N'
              % (VERSION, JOB_NAME, max(forces))]

    # Deplacement du RP a F_DEPL
    r = interpoler(temps, forces, u3, F_DEPL)
    if r:
        lignes.append('U3 de M_SET-1 a %g N : %.4f mm' % (F_DEPL, r[1]))
    else:
        lignes.append('%g N non atteint' % F_DEPL)

    # Frame la plus proche de F_RESULTATS
    r = interpoler(temps, forces, u3, F_RESULTATS)
    if r is None:
        lignes.append('%g N NON ATTEINT : augmenter U3_MAX' % F_RESULTATS)
        iFr = len(step.frames) - 1
    else:
        tCible = r[0]
        iFr = min(range(len(step.frames)),
                  key=lambda i: abs(step.frames[i].frameValue - tCible))
    fr = step.frames[iFr]
    fAct = forces[min(range(len(temps)),
                      key=lambda i: abs(temps[i] - fr.frameValue))]
    lignes.append('Frame %d (t = %.4f), effort = %.1f N, U3 = %.4f mm'
                  % (iFr, fr.frameValue, fAct,
                     u3[min(range(len(temps)),
                            key=lambda i: abs(temps[i] - fr.frameValue))]))

    # Contraintes dans le pied (repere global, points d'integration)
    S = fr.fieldOutputs['S'].getSubset(
        region=odb.rootAssembly.instances['PIED-1'])
    mises = [v.mises for v in S.values]
    comp = [[v.data[k] for v in S.values] for k in range(3)]
    lignes.append('Von Mises max : %.2f MPa' % max(mises))
    for k, nom in enumerate(('S11', 'S22', 'S33')):
        lignes.append('%s : max (traction) %.2f MPa / min (compression) %.2f MPa'
                      % (nom, max(comp[k]), min(comp[k])))

    fichier = os.path.join(os.getcwd(), 'Resultats_%s.txt' % VERSION)
    with open(fichier, 'w') as fic:
        fic.write('\n'.join(lignes) + '\n')
    print('-' * 70)
    for l in lignes:
        print(l)
    print('(ecrit dans %s)' % fichier)
    print('-' * 70)

    # Affichage : deformee + Von Mises a la frame choisie
    vp = session.viewports['Viewport: 1']
    vp.setValues(displayedObject=odb)
    vp.odbDisplay.setFrame(step=0, frame=iFr)
    vp.odbDisplay.display.setValues(plotState=(CONTOURS_ON_DEF, ))
    vp.odbDisplay.setPrimaryVariable(variableLabel='S',
        outputPosition=INTEGRATION_POINT, refinement=(INVARIANT, 'Mises'))


# ===========================================================================
# AIGUILLAGE
# ===========================================================================
if 'Pied' not in mdb.models[MODELE_IMPORT].parts.keys():
    if etape1_import():
        etape2_calcul()
else:
    etape2_calcul()
