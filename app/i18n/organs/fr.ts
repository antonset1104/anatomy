import type { OrganContentDictionary } from "../types";

export const organs: OrganContentDictionary = {
  heart: {
    name: "Cœur",
    system: "Cardiovasculaire",
    description: "Organe musculaire qui propulse le sang dans tout le corps et livre oxygène et nutriments à chaque cellule.",
    poetic: "La pompe infatigable",
    size: "À peu près la taille de votre poing",
    weight: "250–350 g",
    location: "Derrière le sternum, légèrement à gauche",
    function: "Fait circuler le sang oxygéné",
    dailyFact: "Bat environ 100 000 fois",
    medical: "Son rythme électrique coordonne chaque battement.",
    bloodSupply: "Artères coronaires droite et gauche",
    funFact: "Il bat environ 2,5 milliards de fois au cours d'une vie et commence avant la naissance.",
    tissue: "Tissu musculaire cardiaque",
    comparison: "Cœur et cerveau",
    conditions: ["Maladie coronarienne", "Arythmie", "Valvulopathies", "Insuffisance cardiaque", "Cardiomyopathie", "Myocardite", "Fibrillation atriale", "Cardiopathies congénitales"],
    hotspots: {
      "pulmonary-trunk": {"label": "Tronc pulmonaire", "detail": "Transporte le sang vers les poumons"},
      "superior-vena-cava": {"label": "Veine cave supérieure", "detail": "Ramène le sang de la partie supérieure du corps"},
      "apex": {"label": "Apex cardiaque", "detail": "Pointe orientée vers la gauche"},
      "coronary-artery": {"label": "Artère coronaire gauche", "detail": "Irrigue le muscle cardiaque"},
      aorta: { label: "Aorte", detail: "Artère principale" },
      "left-atrium": { label: "Oreillette gauche", detail: "Reçoit le sang oxygéné" },
      "right-atrium": { label: "Oreillette droite", detail: "Reçoit le sang veineux" },
      "left-ventricle": { label: "Ventricule gauche", detail: "Propulse vers le corps" },
      "right-ventricle": { label: "Ventricule droit", detail: "Propulse vers les poumons" },
      mitral: { label: "Valve mitrale", detail: "Empêche le reflux" },
    },
  },
  brain: {
    name: "Cerveau",
    system: "Système nerveux",
    description: "Le centre de commande du corps : il intègre la sensation, la mémoire, l'émotion et le mouvement fin.",
    poetic: "L'univers intérieur",
    size: "Environ deux poings fermés",
    weight: "1,3–1,4 kg",
    location: "Protégé dans la boîte crânienne",
    function: "Traite et coordonne les signaux",
    dailyFact: "Consomme environ 20 % de l'énergie du corps",
    medical: "Des milliards de neurones communiquent par signaux électriques et chimiques.",
    bloodSupply: "Artères carotides internes et vertébrales",
    funFact: "Il ne possède pas de récepteurs de la douleur : le mal de tête se ressent dans les tissus qui l'entourent.",
    tissue: "Cortex cérébral",
    comparison: "Cerveau et œil",
    conditions: ["Migraine", "AVC", "Maladie neurodégénérative", "Épilepsie", "Traumatisme crânien", "Méningite", "Sclérose en plaques", "Anévrisme cérébral"],
    hotspots: {
      "occipital": {"label": "Lobe occipital", "detail": "Traitement de l’information visuelle"},
      "brainstem": {"label": "Tronc cérébral", "detail": "Régulation de la respiration et du rythme cardiaque"},
      "central-sulcus": {"label": "Sillon central", "detail": "Sépare les régions du cortex moteur et somatosensoriel"},
      frontal: { label: "Lobe frontal", detail: "Planification et mouvement" },
      parietal: { label: "Lobe pariétal", detail: "Intégration sensorielle" },
      temporal: { label: "Lobe temporal", detail: "Mémoire et audition" },
      cerebellum: { label: "Cervelet", detail: "Équilibre et coordination" },
    },
  },
  lungs: {
    name: "Poumons",
    system: "Système respiratoire",
    description: "Organes pairs qui aspirent l'air et échangent l'oxygène contre le dioxyde de carbone sur une surface immense et délicate.",
    poetic: "Le souffle de la vie",
    size: "Environ 25 cm de hauteur chacun",
    weight: "Environ 1 kg pour la paire",
    location: "De part et d'autre du cœur, dans la cage thoracique",
    function: "Échange l'oxygène contre le dioxyde de carbone",
    dailyFact: "Brasse environ 11 000 L d'air",
    medical: "Les alvéoles replient dans le thorax une surface d'échange de la taille d'un court de tennis.",
    bloodSupply: "Artères pulmonaires et bronchiques",
    funFact: "Le poumon droit compte trois lobes et le gauche seulement deux, pour laisser place au cœur.",
    tissue: "Tissu alvéolaire",
    comparison: "Poumons et cœur",
    conditions: ["Asthme", "BPCO", "Pneumonie", "Embolie pulmonaire", "Fibrose pulmonaire", "Bronchite", "Mucoviscidose", "Cancer du poumon"],
    hotspots: {
      "apex": {"label": "Apex pulmonaire", "detail": "Sommet du poumon au-dessus de la première côte"},
      "hilum": {"label": "Hile pulmonaire", "detail": "Passage des vaisseaux et bronches"},
      "lobe-fissure": {"label": "Scissure oblique", "detail": "Sillon séparant les lobes"},
      trachea: { label: "Trachée", detail: "Conduit l'air aux poumons" },
      "right-lung": { label: "Poumon droit", detail: "Trois lobes" },
      "left-lung": { label: "Poumon gauche", detail: "Deux lobes, place pour le cœur" },
      bronchus: { label: "Bronche", detail: "Voie aérienne ramifiée" },
      base: { label: "Base pulmonaire", detail: "Repose sur le diaphragme" },
    },
  },
  liver: {
    name: "Foie",
    system: "Système digestif",
    description: "Un remarquable organe métabolique qui filtre le sang, transforme les nutriments et produit la bile.",
    poetic: "L'alchimiste silencieux",
    size: "À peu près la taille d'un ballon de rugby",
    weight: "1,4–1,6 kg",
    location: "Quadrant supérieur droit de l'abdomen",
    function: "Métabolisme, détoxification et bile",
    dailyFact: "Assure plus de 500 fonctions",
    medical: "Il peut régénérer une part importante du tissu perdu.",
    bloodSupply: "Artère hépatique et veine porte",
    funFact: "C'est le seul organe humain capable de retrouver sa taille entière à partir d'une fraction de lui-même.",
    tissue: "Lobules hépatiques",
    comparison: "Foie et intestin",
    conditions: ["Stéatose hépatique", "Hépatite", "Cirrhose", "Calculs biliaires", "Hémochromatose", "Cancer du foie", "Hépatite auto-immune", "Hypertension portale"],
    hotspots: {
      "gallbladder-bed": {"label": "Fosse de la vésicule biliaire", "detail": "Loge de la vésicule qui stocke la bile"},
      "hepatic-artery": {"label": "Artère hépatique", "detail": "Apporte du sang oxygéné"},
      "falciform": {"label": "Ligament falciforme", "detail": "Relie le foie à la paroi abdominale"},
      "right-lobe": { label: "Lobe droit", detail: "Le plus grand lobe hépatique" },
      "left-lobe": { label: "Lobe gauche", detail: "Franchit la ligne médiane" },
      portal: { label: "Veine porte", detail: "Afflux riche en nutriments" },
    },
  },
  kidneys: {
    name: "Reins",
    system: "Système urinaire",
    description: "Organes filtrants pairs qui équilibrent les liquides, les électrolytes, la pression artérielle et l'élimination des déchets.",
    poetic: "Les grands filtres",
    size: "Chacun comme une souris d'ordinateur",
    weight: "120–170 g chacun",
    location: "De part et d'autre de la colonne, sous les côtes",
    function: "Filtre le sang et forme l'urine",
    dailyFact: "Filtre environ 180 L de liquide",
    medical: "Les néphrons ajustent finement la chimie du sang.",
    bloodSupply: "Artères rénales",
    funFact: "Ils récupèrent presque tout ce qu'ils filtrent : seuls 1 à 2 L sortent sous forme d'urine.",
    tissue: "Cortex rénal",
    comparison: "Reins et foie",
    conditions: ["Calculs rénaux", "Maladie rénale chronique", "Infection urinaire", "Glomérulonéphrite", "Polykystose rénale", "Hypertension rénovasculaire", "Insuffisance rénale aiguë", "Syndrome néphrotique"],
    hotspots: {
      "pelvis": {"label": "Pelvis rénal (bassinet)", "detail": "Recueille l’urine vers l’uretère"},
      "renal-artery": {"label": "Artère rénale", "detail": "Apporte le sang à filtrer"},
      "hilum": {"label": "Hile rénal", "detail": "Passage des vaisseaux et de l’uretère"},
      cortex: { label: "Cortex rénal", detail: "Couche filtrante externe" },
      medulla: { label: "Médulla rénale", detail: "Concentre l'urine" },
      ureter: { label: "Uretère", detail: "Achemine l'urine" },
    },
  },
  eyeball: {
    name: "Œil",
    system: "Système sensoriel",
    description: "Organe sensoriel de précision qui convertit la lumière focalisée en signaux nerveux interprétés comme la vision.",
    poetic: "Une fenêtre faite de lumière",
    size: "Environ 24 mm de diamètre",
    weight: "Environ 7,5 g",
    location: "Dans l'orbite osseuse",
    function: "Capte et focalise la lumière",
    dailyFact: "Effectue des milliers de micromouvements",
    medical: "La rétine est un prolongement du système nerveux central.",
    bloodSupply: "Artère ophtalmique",
    funFact: "La cornée ne contient aucun vaisseau sanguin : elle prend son oxygène directement dans l'air.",
    tissue: "Couches rétiniennes",
    comparison: "Œil et cerveau",
    conditions: ["Myopie", "Cataracte", "Glaucome", "Dégénérescence maculaire", "Décollement de rétine", "Sécheresse oculaire", "Astigmatisme", "Conjonctivite"],
    hotspots: {
      "sclera": {"label": "Sclère", "detail": "Enveloppe externe blanche résistante"},
      "lens": {"label": "Cristallin", "detail": "Focalise la lumière sur la rétine"},
      "retina": {"label": "Rétine", "detail": "Transforme la lumière en signaux nerveux"},
      cornea: { label: "Cornée", detail: "Surface transparente de focalisation" },
      iris: { label: "Iris", detail: "Règle l'entrée de la lumière" },
      optic: { label: "Nerf optique", detail: "Transporte les signaux visuels" },
    },
  },
  intestine: {
    name: "Intestin",
    system: "Système digestif",
    description: "Un conduit digestif replié où les nutriments sont absorbés et où le microbiote soutient la santé de tout le corps.",
    poetic: "Le jardin intérieur",
    size: "Environ 6–7 m une fois déroulé",
    weight: "Variable selon le contenu",
    location: "Abdomen central et inférieur",
    function: "Digestion et absorption des nutriments",
    dailyFact: "Abrite des milliers de milliards de micro-organismes",
    medical: "Sa surface est démultipliée par les plis, les villosités et les microvillosités.",
    bloodSupply: "Artères mésentériques supérieure et inférieure",
    funFact: "Sa muqueuse se renouvelle tous les quelques jours : le renouvellement le plus rapide du corps.",
    tissue: "Villosités intestinales",
    comparison: "Intestin et foie",
    conditions: ["Syndrome de l'intestin irritable", "Maladie inflammatoire chronique de l'intestin", "Maladie cœliaque", "Diverticulite", "Occlusion intestinale", "Polypes colorectaux", "Maladie de Crohn", "Intolérance au lactose"],
    hotspots: {
      "ileum": {"label": "Iléon", "detail": "Dernière partie de l’absorption intestinale"},
      "caecum": {"label": "Cæcum", "detail": "Début du gros intestin"},
      "rectum": {"label": "Rectum", "detail": "Retient les selles avant leur évacuation"},
      "mesentery": {"label": "Mésentère", "detail": "Suspend l’intestin et contient ses vaisseaux"},
      duodenum: { label: "Duodénum", detail: "Premier segment de l'intestin grêle" },
      jejunum: { label: "Jéjunum", detail: "Principale zone d'absorption" },
      colon: { label: "Côlon", detail: "Récupère l'eau" },
    },
  },
  pancreas: {
    name: "Pancréas",
    system: "Système endocrinien",
    description: "Glande à double fonction qui libère des enzymes digestives dans l'intestin et les hormones qui stabilisent la glycémie.",
    poetic: "Le régulateur silencieux",
    size: "Environ 15 cm de long",
    weight: "70–100 g",
    location: "Derrière l'estomac, en travers de l'abdomen supérieur",
    function: "Enzymes digestives et insuline",
    dailyFact: "Produit environ 1,5 L de suc riche en enzymes",
    medical: "Les îlots de Langerhans libèrent insuline et glucagon pour équilibrer la glycémie.",
    bloodSupply: "Artères splénique et pancréaticoduodénales",
    funFact: "Environ 2 % seulement fabrique des hormones ; tout le reste est consacré aux enzymes digestives.",
    tissue: "Acini pancréatiques",
    comparison: "Pancréas et foie",
    conditions: ["Pancréatite", "Diabète de type 1", "Cancer du pancréas", "Diabète de type 2", "Insuffisance exocrine", "Kystes pancréatiques", "Pancréatite biliaire", "Insulinome"],
    hotspots: {
      "neck": {"label": "Col du pancréas", "detail": "Jonction étroite entre la tête et le corps"},
      "islets": {"label": "Îlots de Langerhans", "detail": "Sécrètent insuline et glucagon"},
      head: { label: "Tête", detail: "Enserrée par le duodénum" },
      body: { label: "Corps", detail: "Traverse la colonne" },
      tail: { label: "Queue", detail: "Atteint la rate" },
      duct: { label: "Canal pancréatique", detail: "Draine les enzymes vers l'intestin" },
    },
  },
  skin: {
    name: "Peau",
    system: "Système tégumentaire",
    description: "Le plus grand organe du corps — une barrière vivante qui perçoit le toucher, retient l'eau et régule la température.",
    poetic: "La frontière vivante",
    size: "Environ 2 m² une fois étalée",
    weight: "3,5–5 kg",
    location: "Recouvre tout le corps",
    function: "Protège, perçoit et refroidit",
    dailyFact: "Perd environ 500 millions de cellules",
    medical: "Trois couches — épiderme, derme et hypoderme — chacune avec sa fonction.",
    bloodSupply: "Plexus vasculaire dermique",
    funFact: "Un seul centimètre carré peut contenir des centaines de glandes sudoripares et des mètres de vaisseaux.",
    tissue: "Couches de l'épiderme",
    comparison: "Peau et intestin",
    conditions: ["Eczéma", "Psoriasis", "Mélanome", "Acné", "Cellulite infectieuse", "Dermatite de contact", "Rosacée", "Vitiligo"],
    hotspots: {
      "sweat-gland": {"label": "Glande sudoripare", "detail": "Contribue au refroidissement par évaporation"},
      "nerve-ending": {"label": "Corpuscule tactile", "detail": "Détecte le toucher léger"},
      epidermis: { label: "Épiderme", detail: "Couche protectrice externe" },
      dermis: { label: "Derme", detail: "Nerfs, vaisseaux et glandes" },
      hypodermis: { label: "Hypoderme", detail: "Graisse et isolation" },
      follicle: { label: "Follicule pileux", detail: "Ancre chaque poil" },
    },
  },
  skull: {
    "name": "Crâne",
    "system": "Système squelettique",
    "description": "Ensemble de 22 os protégeant l’encéphale, formant le visage et abritant les organes sensoriels.",
    "poetic": "Architecture de la pensée",
    "size": "Environ 21 cm d’avant en arrière",
    "weight": "Environ 1,1–1,3 kg (crâne sec)",
    "location": "Extrémité supérieure du squelette axial, sur l’atlas",
    "function": "Protège l’encéphale et abrite les cavités sensorielles",
    "dailyFact": "Absorbe les forces de la mastication quotidienne",
    "medical": "Les sutures fibreuses unissent les os crâniens tandis que la mandibule s’articule librement.",
    "bloodSupply": "Branches des carotides externe et interne, artère méningée moyenne",
    "funFact": "La mandibule est le seul os du crâne adulte à se mouvoir librement dans une articulation synoviale.",
    "tissue": "Os compact et diploé spongieux",
    "comparison": "Crâne et colonne vertébrale",
    "conditions": [
      "Fracture du crâne",
      "Sinusite",
      "Trouble de l’articulation temporo-mandibulaire",
      "Craniosténose",
      "Mastoïdite",
      "Luxation mandibulaire",
      "Maladie osseuse de Paget",
      "Névralgie du trijumeau"
    ],
    "hotspots": {
      "frontal": {
        "label": "Os frontal",
        "detail": "Forme le front et le toit des orbites"
      },
      "parietal": {
        "label": "Os pariétal",
        "detail": "Os pairs formant la voûte crânienne"
      },
      "temporal": {
        "label": "Os temporal",
        "detail": "Abrite l’oreille moyenne et interne"
      },
      "occipital": {
        "label": "Os occipital",
        "detail": "Forme la base postérieure du crâne"
      },
      "zygomatic": {
        "label": "Os zygomatique",
        "detail": "Forme le relief de la pommette"
      },
      "maxilla": {
        "label": "Maxillaire",
        "detail": "Soutient les dents supérieures"
      },
      "mandible": {
        "label": "Mandibule",
        "detail": "Mâchoire inférieure articulée à l’ATM"
      },
      "foramen-magnum": {
        "label": "Foramen magnum",
        "detail": "Large orifice de passage vers la moelle épinière"
      }
    }
  },
  spine: {
    "name": "Colonne vertébrale",
    "system": "Système squelettique",
    "description": "Axe flexible de 33 vertèbres et de disques amortisseurs qui soutient la posture et protège la moelle épinière.",
    "poetic": "L’axe central",
    "size": "Environ 70–75 cm",
    "weight": "Environ 2,5–3 kg avec les ligaments",
    "location": "Ligne médiane postérieure, du crâne au bassin",
    "function": "Soutient le poids et protège la moelle épinière",
    "dailyFact": "Se tasse de 1–2 cm au cours d’une journée debout",
    "medical": "Les disques amortissent les charges ; les foramens intervertébraux laissent passer les nerfs spinaux.",
    "bloodSupply": "Branches spinales des artères vertébrales, intercostales et lombaires",
    "funFact": "Les quatre courbures contribuent à la répartition des charges.",
    "tissue": "Os cortical et fibrocartilage",
    "comparison": "Colonne vertébrale et cage thoracique",
    "conditions": [
      "Hernie discale",
      "Scoliose",
      "Sténose du canal vertébral",
      "Sciatique",
      "Spondylolisthésis",
      "Fracture ostéoporotique",
      "Spondylarthrite ankylosante",
      "Radiculopathie cervicale"
    ],
    "hotspots": {
      "cervical": {
        "label": "Vertèbres cervicales",
        "detail": "Sept segments du cou permettant les mouvements de la tête"
      },
      "thoracic": {
        "label": "Vertèbres thoraciques",
        "detail": "Douze segments articulés avec les côtes"
      },
      "lumbar": {
        "label": "Vertèbres lombaires",
        "detail": "Cinq segments robustes supportant le poids du tronc"
      },
      "sacrum": {
        "label": "Sacrum",
        "detail": "Os soudé reliant la colonne au bassin"
      },
      "intervertebral-disc": {
        "label": "Disque intervertébral",
        "detail": "Coussin de fibrocartilage entre les corps vertébraux"
      },
      "spinous-process": {
        "label": "Processus épineux",
        "detail": "Relief postérieur d’insertion des muscles du dos"
      },
      "coccyx": { "label": "Coccyx", "detail": "Os terminal servant d’ancrage aux ligaments du plancher pelvien" },
      "spinal-cord": {
        "label": "Moelle épinière",
        "detail": "Voie nerveuse centrale dans le canal vertébral"
      }
    }
  },
  ribcage: {
    "name": "Cage thoracique",
    "system": "Système squelettique",
    "description": "Ensemble élastique de côtes, sternum et cartilages costaux qui protège le thorax et s’ouvre à chaque inspiration.",
    "poetic": "Le bouclier respiratoire",
    "size": "Environ 30 cm de largeur dans la partie basse",
    "weight": "Environ 1,2–1,5 kg",
    "location": "Autour de la cavité thoracique, entre cou et diaphragme",
    "function": "Protège cœur et poumons ; participe à la mécanique respiratoire",
    "dailyFact": "Se soulève et s’élargit environ 20 000 fois par jour",
    "medical": "Les cartilages costaux souples permettent le retour élastique de la cage thoracique.",
    "bloodSupply": "Artères intercostales antérieures et postérieures, artère thoracique interne",
    "funFact": "Les côtes 11 et 12 sont flottantes et ne rejoignent pas le sternum.",
    "tissue": "Os trabéculaire et cartilage hyalin",
    "comparison": "Cage thoracique et poumons",
    "conditions": [
      "Fracture costale",
      "Costochondrite",
      "Volet thoracique",
      "Pectus excavatum",
      "Syndrome du défilé thoracobrachial",
      "Fracture sternale",
      "Syndrome de la côte glissante",
      "Ostéomalacie"
    ],
    "hotspots": {
      "manubrium": {
        "label": "Manubrium sternal",
        "detail": "Partie supérieure large au contact des clavicules"
      },
      "sternum": {
        "label": "Corps du sternum",
        "detail": "Ancrage central des cartilages costaux"
      },
      "xiphoid": {
        "label": "Processus xiphoïde",
        "detail": "Pointe inférieure d’insertion musculaire"
      },
      "clavicle": {
        "label": "Clavicule",
        "detail": "Relie l’épaule à la cage thoracique"
      },
      "true-ribs": {
        "label": "Vraies côtes (1–7)",
        "detail": "Rattachées directement au sternum par le cartilage"
      },
      "costal-cartilage": {
        "label": "Cartilage costal",
        "detail": "Donne sa souplesse au thorax"
      },
      "floating-ribs": {
        "label": "Côtes flottantes (11–12)",
        "detail": "Côtes courtes sans attache sternale"
      },
      "thoracic-vertebrae": {
        "label": "Colonne thoracique",
        "detail": "Points d’ancrage postérieurs des douze paires de côtes"
      }
    }
  },
  pelvis: {
    "name": "Ceinture pelvienne",
    "system": "Système squelettique",
    "description": "Anneau osseux constitué des os coxaux et du sacrum, transmettant le poids du tronc aux jambes et protégeant les organes pelviens.",
    "poetic": "L’anneau porteur",
    "size": "Environ 28 cm entre les crêtes iliaques",
    "weight": "Environ 1,4–1,8 kg",
    "location": "Base du tronc, entre la colonne et les fémurs",
    "function": "Transmet le poids, ancre les muscles de hanche et protège les viscères",
    "dailyFact": "Supporte le poids du haut du corps à chaque pas",
    "medical": "Les articulations sacro-iliaques et la symphyse pubienne stabilisent l’anneau pendant la marche.",
    "bloodSupply": "Artères iliaques interne et externe, branches glutéales supérieures",
    "funFact": "Chaque os coxal se développe à partir de trois os qui fusionnent au niveau de l’acétabulum.",
    "tissue": "Os cortical et fibrocartilage",
    "comparison": "Bassin et colonne vertébrale",
    "conditions": [
      "Fracture du bassin",
      "Dysfonction sacro-iliaque",
      "Ostéite pubienne",
      "Dysplasie de hanche",
      "Fracture par arrachement",
      "Faiblesse du plancher pelvien",
      "Compression du nerf sciatique",
      "Diastasis de la symphyse pubienne"
    ],
    "hotspots": {
      "iliac-crest": {
        "label": "Crête iliaque",
        "detail": "Bord supérieur palpable où s’insèrent les muscles du tronc"
      },
      "ilium": {
        "label": "Ilion",
        "detail": "Large aile supérieure de l’os coxal"
      },
      "sacrum": {
        "label": "Sacrum",
        "detail": "Clé osseuse reliant la colonne au bassin"
      },
      "acetabulum": {
        "label": "Acétabulum",
        "detail": "Cavité profonde recevant la tête fémorale"
      },
      "pubic-symphysis": {
        "label": "Symphyse pubienne",
        "detail": "Union fibrocartilagineuse médiane des pubis"
      },
      "ischium": {
        "label": "Ischion",
        "detail": "Partie inférieure postérieure supportant le poids en position assise"
      },
      "pelvic-inlet": {
        "label": "Détroit supérieur",
        "detail": "Bord osseux séparant grand et petit bassin"
      }
    }
  },
  knee: {
    "name": "Articulation du genou",
    "system": "Système articulaire",
    "description": "Grande articulation synoviale unissant le fémur, le tibia et la patella, avec des ménisques amortisseurs et des ligaments croisés stabilisateurs.",
    "poetic": "La charnière vivante",
    "size": "Environ 15 cm au niveau de la capsule",
    "weight": "Variable selon la densité osseuse",
    "location": "Entre la cuisse et la jambe",
    "function": "Permet flexion, extension et appui en extension",
    "dailyFact": "Supporte des charges jusqu’à 3–4 fois le poids corporel dans les escaliers",
    "medical": "Les ménisques répartissent les forces ; les ligaments croisés limitent les déplacements antéropostérieurs du tibia.",
    "bloodSupply": "Anastomoses des artères géniculées autour de la capsule",
    "funFact": "La patella est le plus grand os sésamoïde et améliore le bras de levier du quadriceps.",
    "tissue": "Cartilage hyalin et collagène dense",
    "comparison": "Genou et biceps",
    "conditions": [
      "Rupture du LCA",
      "Lésion méniscale",
      "Gonarthrose",
      "Tendinopathie patellaire",
      "Entorse du ligament collatéral médial",
      "Bursite",
      "Douleur fémoro-patellaire",
      "Goutte"
    ],
    "hotspots": {
      "femur": {
        "label": "Fémur distal",
        "detail": "Deux condyles glissant sur le plateau tibial"
      },
      "patella": {
        "label": "Patella (rotule)",
        "detail": "Os sésamoïde améliorant le levier du quadriceps"
      },
      "patellar-ligament": {
        "label": "Ligament patellaire",
        "detail": "Transmet la force du quadriceps au tibia"
      },
      "meniscus": {
        "label": "Ménisque médial",
        "detail": "Amortisseur de fibrocartilage en forme de C"
      },
      "acl": {
        "label": "Ligament croisé antérieur",
        "detail": "Limite la translation antérieure du tibia"
      },
      "mcl": {
        "label": "Ligament collatéral médial",
        "detail": "Résiste aux contraintes en valgus"
      },
      "tibia": {
        "label": "Tibia proximal",
        "detail": "Principal os porteur de la jambe"
      },
      "fibula": {
        "label": "Tête de la fibula",
        "detail": "Insertion latérale de ligaments et de muscles"
      }
    }
  },
  biceps: {
    "name": "Biceps brachial",
    "system": "Système musculaire",
    "description": "Muscle à deux chefs de la loge antérieure du bras, qui supine l’avant-bras et fléchit le coude.",
    "poetic": "Le moteur à deux chefs",
    "size": "Environ 30 cm de l’origine à l’insertion",
    "weight": "Environ 250–350 g",
    "location": "Loge antérieure du bras",
    "function": "Supine l’avant-bras et fléchit le coude",
    "dailyFact": "Se contracte lors de nombreux mouvements quotidiens",
    "medical": "Traverse l’épaule et le coude ; son tendon distal et son aponévrose se trouvent près de l’artère brachiale.",
    "bloodSupply": "Branches musculaires de l’artère brachiale",
    "funFact": "Ce muscle joue un rôle important dans la supination, par exemple pour tourner la paume vers le haut.",
    "tissue": "Muscle strié squelettique et tendon",
    "comparison": "Biceps et genou",
    "conditions": [
      "Tendinopathie du biceps",
      "Rupture du tendon distal du biceps",
      "Lésion du chef long",
      "Élongation musculaire",
      "Lésion SLAP",
      "Bursite bicipitale",
      "Syndrome des loges",
      "Crampe"
    ],
    "hotspots": {
      "long-head": {
        "label": "Ventre du chef long",
        "detail": "Partie latérale provenant de la région supraglénoïdienne"
      },
      "short-head": {
        "label": "Ventre du chef court",
        "detail": "Partie médiale provenant du processus coracoïde"
      },
      "proximal-tendon": {
        "label": "Tendon du chef long",
        "detail": "Chemine dans le sillon intertuberculaire de l’humérus"
      },
      "coracoid-origin": {
        "label": "Processus coracoïde",
        "detail": "Relief de la scapula où s’insère le chef court"
      },
      "distal-tendon": {
        "label": "Tendon distal du biceps",
        "detail": "S’insère sur la tubérosité radiale"
      },
      "brachialis": {
        "label": "Muscle brachial",
        "detail": "Fléchisseur profond du coude sous le biceps"
      },
      "humerus": {
        "label": "Humérus",
        "detail": "Os du bras qui sert de levier"
      }
    }
  },
  ear: {
    "name": "Oreille",
    "system": "Système sensoriel",
    "description": "Organe mécanorécepteur qui transforme les ondes acoustiques en signaux nerveux et détecte les mouvements de la tête pour l’équilibre.",
    "poetic": "La géométrie du son",
    "size": "Environ 6,5 cm du pavillon au conduit interne",
    "weight": "Osselets pesant ensemble moins de 0,1 g",
    "location": "Dans la partie pétreuse de l’os temporal",
    "function": "Transforme les sons et détecte les mouvements",
    "dailyFact": "Traite continuellement les signaux sonores et vestibulaires",
    "medical": "Trois petits osselets transmettent les vibrations de l’oreille moyenne vers les liquides cochléaires.",
    "bloodSupply": "Artères auriculaire postérieure, maxillaire et labyrinthique",
    "funFact": "L’étrier, haut d’environ 3 mm, est le plus petit os du corps humain.",
    "tissue": "Cellules ciliées sensorielles et labyrinthe membraneux",
    "comparison": "Oreille et œil",
    "conditions": [
      "Otite moyenne",
      "Surdité neurosensorielle",
      "Acouphènes",
      "Vertige positionnel paroxystique bénin",
      "Maladie de Ménière",
      "Perforation tympanique",
      "Otospongiose",
      "Schwannome vestibulaire"
    ],
    "hotspots": {
      "auricle": {
        "label": "Pavillon auriculaire",
        "detail": "Entonnoir cartilagineux aidant à localiser le son"
      },
      "ear-canal": {
        "label": "Méat acoustique externe",
        "detail": "Conduit les ondes vers le tympan"
      },
      "tympanic-membrane": {
        "label": "Membrane tympanique",
        "detail": "Membrane mince vibrant sous l’effet du son"
      },
      "ossicles": {
        "label": "Osselets auditifs",
        "detail": "Marteau, enclume et étrier transmettant les vibrations"
      },
      "eustachian-tube": {
        "label": "Trompe auditive (d’Eustache)",
        "detail": "Équilibre la pression de l’oreille moyenne avec le pharynx"
      },
      "cochlea": {
        "label": "Cochlée",
        "detail": "Organe spiralé qui distingue les fréquences sonores"
      },
      "semicircular-canals": {
        "label": "Canaux semi-circulaires",
        "detail": "Trois boucles détectant les rotations de la tête"
      },
      "cochlear-nerve": {
        "label": "Nerf vestibulocochléaire",
        "detail": "Transmet au cerveau les informations auditives et vestibulaires"
      }
    }
  },
  stomach: {
    "name": "Estomac",
    "system": "Système digestif",
    "description": "Réservoir musculaire en J qui brasse les aliments, sécrète acide chlorhydrique et pepsine, puis régule le transfert du chyme dans l’intestin grêle.",
    "poetic": "Le creuset acide",
    "size": "Environ 25 cm le long de la grande courbure",
    "weight": "Environ 150 g à vide",
    "location": "Partie supérieure gauche de l’abdomen, sous le diaphragme",
    "function": "Brassage mécanique et digestion acide enzymatique",
    "dailyFact": "Produit environ 2 L de suc gastrique",
    "medical": "Le mucus riche en bicarbonates protège la muqueuse contre l’autodigestion.",
    "bloodSupply": "Tronc cœliaque via les arcades gastriques et gastro-omentales",
    "funFact": "Les plis de la muqueuse s’aplatissent lors de la distension après un repas.",
    "tissue": "Trois couches de muscle lisse et muqueuse",
    "comparison": "Estomac et intestin",
    "conditions": [
      "Gastrite",
      "Ulcère gastroduodénal",
      "Reflux gastro-œsophagien",
      "Gastroparésie",
      "Hernie hiatale",
      "Polypes gastriques",
      "Infection à Helicobacter pylori",
      "Cancer gastrique"
    ],
    "hotspots": {
      "esophagus": {
        "label": "Œsophage distal",
        "detail": "Tube musculaire acheminant les aliments avalés"
      },
      "cardia": {
        "label": "Cardia",
        "detail": "Zone d’entrée autour du sphincter œsophagien"
      },
      "fundus": {
        "label": "Fundus gastrique",
        "detail": "Dôme supérieur contenant l’air avalé et les aliments"
      },
      "body": {
        "label": "Corps gastrique",
        "detail": "Cavité centrale riche en glandes sécrétrices"
      },
      "greater-curvature": {
        "label": "Grande courbure",
        "detail": "Long bord convexe gauche d’insertion de l’omentum"
      },
      "lesser-curvature": {
        "label": "Petite courbure",
        "detail": "Bord médial concave guidant les liquides"
      },
      "pylorus": {
        "label": "Sphincter pylorique",
        "detail": "Valve musculaire réglant la vidange gastrique"
      },
      "duodenum": {
        "label": "Bulbe duodénal",
        "detail": "Premier segment intestinal recevant le chyme"
      }
    }
  },
  spleen: {
    "name": "Rate",
    "system": "Système lymphatique et immunitaire",
    "description": "Plus grand organe lymphoïde secondaire, qui filtre les globules rouges vieillissants et participe à la réponse immunitaire.",
    "poetic": "Le filtre pourpre",
    "size": "Environ 12 × 7 × 4 cm",
    "weight": "110–200 g",
    "location": "Partie supérieure gauche de l’abdomen, sous les côtes 9–11",
    "function": "Filtre le sang, recycle le fer et abrite des cellules immunitaires",
    "dailyFact": "Filtre environ 300 mL de sang par minute",
    "medical": "La pulpe blanche participe à l’immunité adaptative ; la pulpe rouge élimine des cellules sanguines vieillissantes.",
    "bloodSupply": "Artère et veine spléniques",
    "funFact": "Une part des plaquettes de l’organisme est stockée dans la rate.",
    "tissue": "Pulpe splénique rouge et blanche",
    "comparison": "Rate et foie",
    "conditions": [
      "Splénomégalie",
      "Rupture splénique",
      "Hypersplénisme",
      "Mononucléose infectieuse",
      "Infarctus splénique",
      "Séquestration splénique drépanocytaire",
      "Lymphome",
      "Hypertension portale"
    ],
    "hotspots": {
      "diaphragmatic-surface": {
        "label": "Face diaphragmatique",
        "detail": "Face convexe lisse contre les côtes 9–11"
      },
      "superior-border": {
        "label": "Bord supérieur crénelé",
        "detail": "Bord présentant des incisures"
      },
      "superior-extremity": {
        "label": "Extrémité postérieure",
        "detail": "Pôle supérieur orienté vers la colonne thoracique"
      },
      "inferior-extremity": {
        "label": "Extrémité antérieure",
        "detail": "Pôle inférieur au voisinage du ligament phrénicocolique"
      },
      "hilum": {
        "label": "Hile splénique",
        "detail": "Passage des vaisseaux sanguins et lymphatiques"
      },
      "splenic-artery": {
        "label": "Artère splénique",
        "detail": "Branche tortueuse du tronc cœliaque"
      },
      "splenic-vein": {
        "label": "Veine splénique",
        "detail": "Participe à la formation de la veine porte"
      },
      "lymph-nodes": {
        "label": "Nœuds lymphatiques spléniques",
        "detail": "Filtrent la lymphe le long du pédicule vasculaire"
      }
    }
  },
  thyroid: {
    "name": "Glande thyroïde",
    "system": "Système endocrinien",
    "description": "Glande cervicale en papillon entourant la trachée et régulant le métabolisme par la thyroxine et la triiodothyronine.",
    "poetic": "Le métronome métabolique",
    "size": "Chaque lobe mesure environ 5 cm",
    "weight": "15–25 g",
    "location": "Face antérieure du cou, sous le cartilage thyroïde",
    "function": "Participe à la régulation du métabolisme, de la croissance et du calcium",
    "dailyFact": "Reçoit un débit sanguin élevé par gramme",
    "medical": "Les cellules folliculaires synthétisent T3 et T4 à partir d’iode ; les cellules parafolliculaires sécrètent la calcitonine.",
    "bloodSupply": "Artères thyroïdiennes supérieures et inférieures",
    "funFact": "Les parathyroïdes, habituellement au nombre de quatre, sont situées derrière la thyroïde et régulent la calcémie.",
    "tissue": "Follicules thyroïdiens et colloïde",
    "comparison": "Thyroïde et pancréas",
    "conditions": [
      "Hypothyroïdie",
      "Hyperthyroïdie",
      "Goitre",
      "Nodules thyroïdiens",
      "Thyroïdite de Hashimoto",
      "Maladie de Basedow",
      "Cancer thyroïdien",
      "Adénome parathyroïdien"
    ],
    "hotspots": {
      "right-lobe": {
        "label": "Lobe droit",
        "detail": "Aile latérale au voisinage des premiers anneaux trachéaux"
      },
      "left-lobe": {
        "label": "Lobe gauche",
        "detail": "Aile symétrique riche en follicules"
      },
      "isthmus": {
        "label": "Isthme thyroïdien",
        "detail": "Pont central au niveau des anneaux trachéaux 2–3"
      },
      "pyramidal-lobe": {
        "label": "Lobe pyramidal",
        "detail": "Prolongement supérieur variable d’origine embryonnaire"
      },
      "thyroid-cartilage": {
        "label": "Cartilage thyroïde",
        "detail": "Bouclier laryngé situé au-dessus de la glande"
      },
      "trachea": {
        "label": "Trachée",
        "detail": "Conduit aérien à anneaux cartilagineux entouré par la glande"
      },
      "parathyroids": {
        "label": "Glandes parathyroïdes",
        "detail": "Petites glandes postérieures régulant le calcium"
      },
      "thyroid-artery": {
        "label": "Artère thyroïdienne supérieure",
        "detail": "Branche vascularisant le pôle supérieur"
      }
    }
  },
  uterus: {
    "name": "Utérus et ovaires",
    "system": "Système reproducteur",
    "description": "Organe pelvien musculaire en forme de poire, associé aux trompes et ovaires, participant à la reproduction, à l’implantation et à la gestation.",
    "poetic": "Le berceau du renouvellement",
    "size": "Environ 7,5 cm hors grossesse",
    "weight": "40–70 g",
    "location": "Centre du petit bassin, entre vessie et rectum",
    "function": "Soutient l’embryon ; les ovaires produisent ovocytes et hormones",
    "dailyFact": "L’endomètre se remodèle au cours du cycle menstruel",
    "medical": "Le myomètre peut se distendre fortement ; les follicules ovariens sécrètent des hormones sexuelles.",
    "bloodSupply": "Artères utérines et ovariennes",
    "funFact": "Le volume utérin augmente considérablement pendant la grossesse.",
    "tissue": "Myomètre et endomètre cyclique",
    "comparison": "Utérus et bassin",
    "conditions": [
      "Fibromes utérins",
      "Endométriose",
      "Syndrome des ovaires polykystiques",
      "Kystes ovariens",
      "Infection génitale haute",
      "Cervicite",
      "Adénomyose",
      "Grossesse extra-utérine"
    ],
    "hotspots": {
      "fundus": {
        "label": "Fundus utérin",
        "detail": "Dôme situé au-dessus des orifices tubaires"
      },
      "body": {
        "label": "Corps utérin",
        "detail": "Cavité musculaire tapissée d’endomètre"
      },
      "cervix": {
        "label": "Col de l’utérus",
        "detail": "Partie étroite s’ouvrant dans le vagin"
      },
      "vaginal-canal": {
        "label": "Voûte vaginale",
        "detail": "Partie fibromusculaire entourant le col"
      },
      "fallopian-tube": {
        "label": "Trompe utérine",
        "detail": "Conduit cilié acheminant l’ovocyte vers l’utérus"
      },
      "fimbriae": {
        "label": "Franges tubaires",
        "detail": "Franges proches de l’ovaire captant l’ovocyte"
      },
      "ovary": {
        "label": "Ovaire",
        "detail": "Gonade produisant ovocytes et hormones"
      },
      "ovarian-ligament": {
        "label": "Ligament propre de l’ovaire",
        "detail": "Cordon fibreux reliant l’ovaire à l’utérus"
      }
    }
  },
};
