import type { OrganContentDictionary } from "../types";

export const organs: OrganContentDictionary = {
  heart: {
    name: "Corazón",
    system: "Cardiovascular",
    description: "Órgano muscular que bombea la sangre por todo el cuerpo y lleva oxígeno y nutrientes a cada célula.",
    poetic: "La bomba incansable",
    size: "Del tamaño de tu puño",
    weight: "250–350 g",
    location: "Detrás del esternón, ligeramente a la izquierda",
    function: "Hace circular la sangre oxigenada",
    dailyFact: "Late unas 100 000 veces",
    medical: "Su ritmo eléctrico coordina cada latido.",
    bloodSupply: "Arterias coronarias derecha e izquierda",
    funFact: "Late unos 2500 millones de veces a lo largo de una vida y empieza a hacerlo antes de nacer.",
    tissue: "Tejido muscular cardíaco",
    comparison: "Corazón y cerebro",
    conditions: ["Enfermedad coronaria", "Arritmia", "Valvulopatías", "Insuficiencia cardíaca", "Miocardiopatía", "Miocarditis", "Fibrilación auricular", "Cardiopatías congénitas"],
    hotspots: {
      "pulmonary-trunk": {"label": "Tronco pulmonar", "detail": "Lleva la sangre hacia los pulmones"},
      "superior-vena-cava": {"label": "Vena cava superior", "detail": "Devuelve la sangre desde la parte superior del cuerpo"},
      "apex": {"label": "Ápice cardíaco", "detail": "Punta orientada hacia la izquierda"},
      "coronary-artery": {"label": "Arteria coronaria izquierda", "detail": "Irriga el músculo cardíaco"},
      aorta: { label: "Aorta", detail: "Arteria principal" },
      "left-atrium": { label: "Aurícula izquierda", detail: "Recibe sangre oxigenada" },
      "right-atrium": { label: "Aurícula derecha", detail: "Recibe sangre venosa" },
      "left-ventricle": { label: "Ventrículo izquierdo", detail: "Bombea hacia el cuerpo" },
      "right-ventricle": { label: "Ventrículo derecho", detail: "Bombea hacia los pulmones" },
      mitral: { label: "Válvula mitral", detail: "Impide el reflujo" },
    },
  },
  brain: {
    name: "Cerebro",
    system: "Sistema nervioso",
    description: "El centro de mando del cuerpo: integra la sensación, la memoria, la emoción y el movimiento preciso.",
    poetic: "El universo interior",
    size: "Aproximadamente dos puños cerrados",
    weight: "1,3–1,4 kg",
    location: "Protegido dentro del cráneo",
    function: "Procesa y coordina las señales",
    dailyFact: "Consume cerca del 20 % de la energía del cuerpo",
    medical: "Miles de millones de neuronas se comunican mediante señales eléctricas y químicas.",
    bloodSupply: "Arterias carótidas internas y vertebrales",
    funFact: "No tiene receptores del dolor propios: el dolor de cabeza se siente en los tejidos que lo rodean.",
    tissue: "Corteza cerebral",
    comparison: "Cerebro y ojo",
    conditions: ["Migraña", "Ictus", "Enfermedad neurodegenerativa", "Epilepsia", "Traumatismo craneoencefálico", "Meningitis", "Esclerosis múltiple", "Aneurisma cerebral"],
    hotspots: {
      "occipital": {"label": "Lóbulo occipital", "detail": "Procesamiento de la información visual"},
      "brainstem": {"label": "Tronco encefálico", "detail": "Regulación de la respiración y la frecuencia cardíaca"},
      "central-sulcus": {"label": "Surco central", "detail": "Separa las regiones de la corteza motora y somatosensorial"},
      frontal: { label: "Lóbulo frontal", detail: "Planificación y movimiento" },
      parietal: { label: "Lóbulo parietal", detail: "Integración sensorial" },
      temporal: { label: "Lóbulo temporal", detail: "Memoria y audición" },
      cerebellum: { label: "Cerebelo", detail: "Equilibrio y coordinación" },
    },
  },
  lungs: {
    name: "Pulmones",
    system: "Sistema respiratorio",
    description: "Órganos pares que captan el aire e intercambian oxígeno por dióxido de carbono en una superficie inmensa y delicada.",
    poetic: "El aliento de la vida",
    size: "Unos 25 cm de altura cada uno",
    weight: "Alrededor de 1 kg el par",
    location: "A ambos lados del corazón, dentro de la caja torácica",
    function: "Intercambia oxígeno por dióxido de carbono",
    dailyFact: "Moviliza unos 11 000 L de aire",
    medical: "Los alvéolos pliegan en el tórax una superficie de intercambio del tamaño de una pista de tenis.",
    bloodSupply: "Arterias pulmonares y bronquiales",
    funFact: "El pulmón derecho tiene tres lóbulos y el izquierdo solo dos, dejando un hueco para el corazón.",
    tissue: "Tejido alveolar",
    comparison: "Pulmones y corazón",
    conditions: ["Asma", "EPOC", "Neumonía", "Embolia pulmonar", "Fibrosis pulmonar", "Bronquitis", "Fibrosis quística", "Cáncer de pulmón"],
    hotspots: {
      "apex": {"label": "Ápice pulmonar", "detail": "Extremo superior por encima de la primera costilla"},
      "hilum": {"label": "Hilio pulmonar", "detail": "Paso de vasos y bronquios"},
      "lobe-fissure": {"label": "Fisura oblicua", "detail": "Surco que separa los lóbulos"},
      trachea: { label: "Tráquea", detail: "Lleva el aire a los pulmones" },
      "right-lung": { label: "Pulmón derecho", detail: "Tres lóbulos" },
      "left-lung": { label: "Pulmón izquierdo", detail: "Dos lóbulos, con sitio para el corazón" },
      bronchus: { label: "Bronquio", detail: "Vía aérea ramificada" },
      base: { label: "Base pulmonar", detail: "Se apoya en el diafragma" },
    },
  },
  liver: {
    name: "Hígado",
    system: "Sistema digestivo",
    description: "Un órgano metabólico extraordinario que filtra la sangre, procesa los nutrientes y produce bilis.",
    poetic: "El alquimista silencioso",
    size: "Del tamaño de un balón de fútbol americano",
    weight: "1,4–1,6 kg",
    location: "Cuadrante superior derecho del abdomen",
    function: "Metabolismo, detoxificación y bilis",
    dailyFact: "Realiza más de 500 funciones",
    medical: "Puede regenerar una parte considerable del tejido perdido.",
    bloodSupply: "Arteria hepática y vena porta",
    funFact: "Es el único órgano humano capaz de recuperar su tamaño completo a partir de una fracción de sí mismo.",
    tissue: "Lobulillos hepáticos",
    comparison: "Hígado e intestino",
    conditions: ["Hígado graso", "Hepatitis", "Cirrosis", "Cálculos biliares", "Hemocromatosis", "Cáncer de hígado", "Hepatitis autoinmune", "Hipertensión portal"],
    hotspots: {
      "gallbladder-bed": {"label": "Fosa de la vesícula biliar", "detail": "Lecho de la vesícula donde se almacena la bilis"},
      "hepatic-artery": {"label": "Arteria hepática", "detail": "Aporta sangre oxigenada"},
      "falciform": {"label": "Ligamento falciforme", "detail": "Une el hígado a la pared abdominal"},
      "right-lobe": { label: "Lóbulo derecho", detail: "El lóbulo hepático mayor" },
      "left-lobe": { label: "Lóbulo izquierdo", detail: "Cruza la línea media" },
      portal: { label: "Vena porta", detail: "Entrada rica en nutrientes" },
    },
  },
  kidneys: {
    name: "Riñones",
    system: "Sistema urinario",
    description: "Órganos filtrantes pares que equilibran los líquidos, los electrolitos, la presión arterial y la eliminación de desechos.",
    poetic: "Los grandes filtros",
    size: "Cada uno como un ratón de ordenador",
    weight: "120–170 g cada uno",
    location: "A ambos lados de la columna, bajo las costillas",
    function: "Filtra la sangre y forma la orina",
    dailyFact: "Filtra unos 180 L de líquido",
    medical: "Las nefronas ajustan con precisión la química del torrente sanguíneo.",
    bloodSupply: "Arterias renales",
    funFact: "Recuperan casi todo lo que filtran: solo 1–2 L salen del cuerpo como orina.",
    tissue: "Corteza renal",
    comparison: "Riñones e hígado",
    conditions: ["Cálculos renales", "Enfermedad renal crónica", "Infección urinaria", "Glomerulonefritis", "Poliquistosis renal", "Hipertensión renovascular", "Lesión renal aguda", "Síndrome nefrótico"],
    hotspots: {
      "pelvis": {"label": "Pelvis renal", "detail": "Recoge la orina hacia el uréter"},
      "renal-artery": {"label": "Arteria renal", "detail": "Lleva la sangre que se filtra"},
      "hilum": {"label": "Hilio renal", "detail": "Paso de vasos y uréter"},
      cortex: { label: "Corteza renal", detail: "Capa filtrante externa" },
      medulla: { label: "Médula renal", detail: "Concentra la orina" },
      ureter: { label: "Uréter", detail: "Transporta la orina" },
    },
  },
  eyeball: {
    name: "Ojo",
    system: "Sistema sensorial",
    description: "Órgano sensorial de precisión que convierte la luz enfocada en señales nerviosas interpretadas como visión.",
    poetic: "Una ventana hecha de luz",
    size: "Unos 24 mm de diámetro",
    weight: "Alrededor de 7,5 g",
    location: "Dentro de la órbita ósea",
    function: "Capta y enfoca la luz",
    dailyFact: "Realiza miles de micromovimientos",
    medical: "La retina es una prolongación del sistema nervioso central.",
    bloodSupply: "Arteria oftálmica",
    funFact: "La córnea no tiene vasos sanguíneos: toma el oxígeno directamente del aire.",
    tissue: "Capas de la retina",
    comparison: "Ojo y cerebro",
    conditions: ["Miopía", "Catarata", "Glaucoma", "Degeneración macular", "Desprendimiento de retina", "Ojo seco", "Astigmatismo", "Conjuntivitis"],
    hotspots: {
      "sclera": {"label": "Esclerótica", "detail": "Cubierta externa blanca y resistente"},
      "lens": {"label": "Cristalino", "detail": "Enfoca la luz sobre la retina"},
      "retina": {"label": "Retina", "detail": "Convierte la luz en señales nerviosas"},
      cornea: { label: "Córnea", detail: "Superficie transparente de enfoque" },
      iris: { label: "Iris", detail: "Regula la entrada de luz" },
      optic: { label: "Nervio óptico", detail: "Transporta las señales visuales" },
    },
  },
  intestine: {
    name: "Intestino",
    system: "Sistema digestivo",
    description: "Conducto digestivo plegado donde se absorben los nutrientes y el microbioma sostiene la salud de todo el cuerpo.",
    poetic: "El jardín interior",
    size: "Unos 6–7 m extendido",
    weight: "Variable según el contenido",
    location: "Abdomen central e inferior",
    function: "Digestión y absorción de nutrientes",
    dailyFact: "Alberga billones de microorganismos",
    medical: "Su superficie se amplifica mediante pliegues, vellosidades y microvellosidades.",
    bloodSupply: "Arterias mesentéricas superior e inferior",
    funFact: "Su revestimiento se renueva cada pocos días: la renovación más rápida del cuerpo.",
    tissue: "Vellosidades intestinales",
    comparison: "Intestino e hígado",
    conditions: ["Síndrome del intestino irritable", "Enfermedad inflamatoria intestinal", "Celiaquía", "Diverticulitis", "Obstrucción intestinal", "Pólipos colorrectales", "Enfermedad de Crohn", "Intolerancia a la lactosa"],
    hotspots: {
      "ileum": {"label": "Íleon", "detail": "Tramo final de la absorción intestinal"},
      "caecum": {"label": "Ciego", "detail": "Inicio del intestino grueso"},
      "rectum": {"label": "Recto", "detail": "Retiene las heces antes de su expulsión"},
      "mesentery": {"label": "Mesenterio", "detail": "Suspende el intestino y contiene sus vasos"},
      duodenum: { label: "Duodeno", detail: "Primer segmento del intestino delgado" },
      jejunum: { label: "Yeyuno", detail: "Principal zona de absorción" },
      colon: { label: "Colon", detail: "Recupera el agua" },
    },
  },
  pancreas: {
    name: "Páncreas",
    system: "Sistema endocrino",
    description: "Glándula de doble función que libera enzimas digestivas al intestino y las hormonas que estabilizan la glucemia.",
    poetic: "El regulador silencioso",
    size: "Unos 15 cm de largo",
    weight: "70–100 g",
    location: "Detrás del estómago, cruzando el abdomen superior",
    function: "Enzimas digestivas e insulina",
    dailyFact: "Produce cerca de 1,5 L de jugo rico en enzimas",
    medical: "Los islotes de Langerhans liberan insulina y glucagón para equilibrar la glucemia.",
    bloodSupply: "Arterias esplénica y pancreatoduodenales",
    funFact: "Apenas el 2 % produce hormonas; el resto se dedica a las enzimas digestivas.",
    tissue: "Acinos pancreáticos",
    comparison: "Páncreas e hígado",
    conditions: ["Pancreatitis", "Diabetes tipo 1", "Cáncer de páncreas", "Diabetes tipo 2", "Insuficiencia exocrina", "Quistes pancreáticos", "Pancreatitis biliar", "Insulinoma"],
    hotspots: {
      "neck": {"label": "Cuello del páncreas", "detail": "Unión estrecha entre la cabeza y el cuerpo"},
      "islets": {"label": "Islotes de Langerhans", "detail": "Secretan insulina y glucagón"},
      head: { label: "Cabeza", detail: "Rodeada por el duodeno" },
      body: { label: "Cuerpo", detail: "Cruza la columna" },
      tail: { label: "Cola", detail: "Alcanza el bazo" },
      duct: { label: "Conducto pancreático", detail: "Vierte las enzimas al intestino" },
    },
  },
  skin: {
    name: "Piel",
    system: "Sistema tegumentario",
    description: "El órgano más extenso del cuerpo: una barrera viva que percibe el tacto, retiene el agua y regula la temperatura.",
    poetic: "La frontera viva",
    size: "Unos 2 m² extendida",
    weight: "3,5–5 kg",
    location: "Recubre todo el cuerpo",
    function: "Protege, percibe y refrigera",
    dailyFact: "Descama unos 500 millones de células",
    medical: "Tres capas —epidermis, dermis e hipodermis— con funciones distintas.",
    bloodSupply: "Plexo vascular dérmico",
    funFact: "Un solo centímetro cuadrado alberga cientos de glándulas sudoríparas y metros de vasos sanguíneos.",
    tissue: "Capas epidérmicas",
    comparison: "Piel e intestino",
    conditions: ["Eccema", "Psoriasis", "Melanoma", "Acné", "Celulitis infecciosa", "Dermatitis de contacto", "Rosácea", "Vitíligo"],
    hotspots: {
      "sweat-gland": {"label": "Glándula sudorípara", "detail": "Contribuye al enfriamiento por evaporación"},
      "nerve-ending": {"label": "Corpúsculo táctil", "detail": "Detecta el tacto ligero"},
      epidermis: { label: "Epidermis", detail: "Capa protectora externa" },
      dermis: { label: "Dermis", detail: "Nervios, vasos y glándulas" },
      hypodermis: { label: "Hipodermis", detail: "Grasa y aislamiento" },
      follicle: { label: "Folículo piloso", detail: "Ancla cada pelo" },
    },
  },
  skull: {
    "name": "Cráneo",
    "system": "Sistema esquelético",
    "description": "Conjunto protector de 22 huesos que alberga el encéfalo, da forma al rostro y sostiene los órganos sensoriales y la mandíbula.",
    "poetic": "Arquitectura del pensamiento",
    "size": "Unos 21 cm de delante hacia atrás",
    "weight": "Aproximadamente 1,1–1,3 kg (cráneo seco)",
    "location": "Extremo superior del esqueleto axial, sobre el atlas",
    "function": "Protege el encéfalo y alberga las cavidades sensoriales",
    "dailyFact": "Absorbe las fuerzas de la masticación diaria",
    "medical": "Las suturas fibrosas unen los huesos del cráneo, mientras la mandíbula se articula libremente.",
    "bloodSupply": "Ramas de las carótidas externa e interna y arteria meníngea media",
    "funFact": "La mandíbula es el único hueso del cráneo adulto que se mueve libremente en una articulación sinovial.",
    "tissue": "Hueso compacto y diploe esponjoso",
    "comparison": "Cráneo y columna vertebral",
    "conditions": [
      "Fractura craneal",
      "Sinusitis",
      "Trastorno temporomandibular",
      "Craneosinostosis",
      "Mastoiditis",
      "Luxación mandibular",
      "Enfermedad ósea de Paget",
      "Neuralgia del trigémino"
    ],
    "hotspots": {
      "frontal": {
        "label": "Hueso frontal",
        "detail": "Forma la frente y los techos orbitarios"
      },
      "parietal": {
        "label": "Hueso parietal",
        "detail": "Huesos pares que forman la bóveda craneal"
      },
      "temporal": {
        "label": "Hueso temporal",
        "detail": "Alberga el oído medio e interno"
      },
      "occipital": {
        "label": "Hueso occipital",
        "detail": "Forma la base posterior del cráneo"
      },
      "zygomatic": {
        "label": "Hueso cigomático",
        "detail": "Forma el relieve del pómulo"
      },
      "maxilla": {
        "label": "Maxilar",
        "detail": "Sostiene los dientes superiores"
      },
      "mandible": {
        "label": "Mandíbula",
        "detail": "Hueso inferior articulado en la ATM"
      },
      "foramen-magnum": {
        "label": "Foramen magno",
        "detail": "Gran orificio de paso hacia la médula espinal"
      }
    }
  },
  spine: {
    "name": "Columna vertebral",
    "system": "Sistema esquelético",
    "description": "Eje flexible de 33 vértebras y discos amortiguadores que sostiene la postura y protege la médula espinal.",
    "poetic": "El eje central",
    "size": "Unos 70–75 cm",
    "weight": "Unos 2,5–3 kg con ligamentos",
    "location": "Línea media posterior del tronco, del cráneo a la pelvis",
    "function": "Soporta el peso en posición erguida y protege la médula espinal",
    "dailyFact": "Se comprime entre 1 y 2 cm durante una jornada de pie",
    "medical": "Los discos intervertebrales amortiguan cargas; los agujeros intervertebrales permiten el paso de los nervios espinales.",
    "bloodSupply": "Ramas espinales de las arterias vertebrales, intercostales y lumbares",
    "funFact": "Las cuatro curvaturas ayudan a distribuir las cargas.",
    "tissue": "Hueso cortical y fibrocartílago",
    "comparison": "Columna vertebral y caja torácica",
    "conditions": [
      "Hernia discal",
      "Escoliosis",
      "Estenosis espinal",
      "Ciática",
      "Espondilolistesis",
      "Fractura osteoporótica",
      "Espondilitis anquilosante",
      "Radiculopatía cervical"
    ],
    "hotspots": {
      "cervical": {
        "label": "Vértebras cervicales",
        "detail": "Siete segmentos del cuello que permiten movimientos de la cabeza"
      },
      "thoracic": {
        "label": "Vértebras torácicas",
        "detail": "Doce segmentos articulados con las costillas"
      },
      "lumbar": {
        "label": "Vértebras lumbares",
        "detail": "Cinco segmentos robustos que soportan la carga del tronco"
      },
      "sacrum": {
        "label": "Sacro",
        "detail": "Hueso fusionado que une la columna con la pelvis"
      },
      "coccyx": {
        "label": "Cóccix",
        "detail": "Hueso terminal de anclaje de ligamentos del suelo pélvico"
      },
      "intervertebral-disc": {
        "label": "Disco intervertebral",
        "detail": "Amortiguador de fibrocartílago entre cuerpos vertebrales"
      },
      "spinous-process": {
        "label": "Apófisis espinosa",
        "detail": "Relieve posterior de inserción de los músculos de la espalda"
      },
      "spinal-cord": {
        "label": "Médula espinal",
        "detail": "Vía nerviosa central dentro del canal vertebral"
      }
    }
  },
  ribcage: {
    "name": "Caja torácica",
    "system": "Sistema esquelético",
    "description": "Estructura elástica de costillas, esternón y cartílagos costales que protege el tórax y se expande al respirar.",
    "poetic": "El escudo respiratorio",
    "size": "Unos 30 cm de ancho en la parte inferior del tórax",
    "weight": "Unos 1,2–1,5 kg",
    "location": "Alrededor de la cavidad torácica, entre cuello y diafragma",
    "function": "Protege corazón y pulmones y participa en la mecánica respiratoria",
    "dailyFact": "Se eleva y expande unas 20 000 veces al día",
    "medical": "Los cartílagos costales flexibles facilitan el retroceso elástico durante la respiración.",
    "bloodSupply": "Arterias intercostales anteriores y posteriores y arteria torácica interna",
    "funFact": "Las costillas 11 y 12 son flotantes y no llegan al esternón.",
    "tissue": "Hueso trabecular y cartílago hialino",
    "comparison": "Caja torácica y pulmones",
    "conditions": [
      "Fractura costal",
      "Costocondritis",
      "Tórax inestable",
      "Pectus excavatum",
      "Síndrome del desfiladero torácico",
      "Fractura esternal",
      "Síndrome de la costilla deslizante",
      "Osteomalacia"
    ],
    "hotspots": {
      "manubrium": {
        "label": "Manubrio esternal",
        "detail": "Parte superior ancha que se une a las clavículas"
      },
      "sternum": {
        "label": "Cuerpo del esternón",
        "detail": "Hueso central de anclaje de cartílagos costales"
      },
      "xiphoid": {
        "label": "Apófisis xifoides",
        "detail": "Punta inferior de inserción muscular"
      },
      "clavicle": {
        "label": "Clavícula",
        "detail": "Conecta el hombro con el tórax"
      },
      "true-ribs": {
        "label": "Costillas verdaderas (1–7)",
        "detail": "Se unen directamente al esternón mediante cartílago"
      },
      "costal-cartilage": {
        "label": "Cartílago costal",
        "detail": "Barras elásticas que aportan flexibilidad"
      },
      "floating-ribs": {
        "label": "Costillas flotantes (11–12)",
        "detail": "Costillas cortas sin unión esternal"
      },
      "thoracic-vertebrae": {
        "label": "Columna torácica",
        "detail": "Anclajes posteriores de los doce pares de costillas"
      }
    }
  },
  pelvis: {
    "name": "Cintura pélvica",
    "system": "Sistema esquelético",
    "description": "Anillo óseo formado por los huesos coxales y el sacro que transmite el peso del tronco a las piernas y protege las vísceras pélvicas.",
    "poetic": "El anillo de soporte",
    "size": "Unos 28 cm entre las crestas ilíacas",
    "weight": "Unos 1,4–1,8 kg",
    "location": "Base del tronco, entre la columna y los fémures",
    "function": "Transfiere el peso, ancla músculos de la cadera y protege las vísceras",
    "dailyFact": "Soporta el peso del tronco en cada paso",
    "medical": "Las articulaciones sacroilíacas y la sínfisis púbica estabilizan el anillo al caminar.",
    "bloodSupply": "Arterias ilíacas interna y externa, ramas glúteas superiores",
    "funFact": "Cada hueso coxal se desarrolla a partir de tres huesos que se fusionan en el acetábulo.",
    "tissue": "Hueso cortical y fibrocartílago",
    "comparison": "Pelvis y columna vertebral",
    "conditions": [
      "Fractura de pelvis",
      "Disfunción sacroilíaca",
      "Osteítis púbica",
      "Displasia de cadera",
      "Fractura por avulsión",
      "Debilidad del suelo pélvico",
      "Compresión del nervio ciático",
      "Diástasis de la sínfisis púbica"
    ],
    "hotspots": {
      "iliac-crest": {
        "label": "Cresta ilíaca",
        "detail": "Borde superior palpable de anclaje de músculos del tronco"
      },
      "ilium": {
        "label": "Ilion",
        "detail": "Ala superior ancha del hueso coxal"
      },
      "sacrum": {
        "label": "Sacro",
        "detail": "Hueso clave que une la columna con la pelvis"
      },
      "acetabulum": {
        "label": "Acetábulo",
        "detail": "Cavidad profunda que recibe la cabeza del fémur"
      },
      "pubic-symphysis": {
        "label": "Sínfisis púbica",
        "detail": "Unión fibrocartilaginosa media de los pubis"
      },
      "ischium": {
        "label": "Isquion",
        "detail": "Hueso inferior posterior que soporta el peso al sentarse"
      },
      "pelvic-inlet": {
        "label": "Estrecho superior de la pelvis",
        "detail": "Borde óseo que divide la pelvis mayor y menor"
      }
    }
  },
  knee: {
    "name": "Articulación de la rodilla",
    "system": "Sistema articular",
    "description": "Gran articulación sinovial que une fémur, tibia y rótula con meniscos amortiguadores y ligamentos cruzados estabilizadores.",
    "poetic": "La bisagra viva",
    "size": "Unos 15 cm en la cápsula",
    "weight": "Varía con la densidad ósea",
    "location": "Entre el muslo y la pierna",
    "function": "Permite flexión, extensión y apoyo en extensión",
    "dailyFact": "Soporta cargas de hasta 3–4 veces el peso corporal al subir o bajar escaleras",
    "medical": "Los meniscos distribuyen las fuerzas y los ligamentos cruzados limitan el desplazamiento anteroposterior de la tibia.",
    "bloodSupply": "Anastomosis de arterias geniculares alrededor de la cápsula",
    "funFact": "La rótula es el hueso sesamoideo más grande y mejora la palanca del cuádriceps.",
    "tissue": "Cartílago hialino y colágeno denso",
    "comparison": "Rodilla y bíceps",
    "conditions": [
      "Rotura del LCA",
      "Rotura de menisco",
      "Artrosis de rodilla",
      "Tendinopatía rotuliana",
      "Esguince del ligamento colateral medial",
      "Bursitis",
      "Dolor femoropatelar",
      "Gota"
    ],
    "hotspots": {
      "femur": {
        "label": "Fémur distal",
        "detail": "Dos cóndilos que se deslizan sobre la meseta tibial"
      },
      "patella": {
        "label": "Rótula",
        "detail": "Hueso sesamoideo que mejora la palanca del cuádriceps"
      },
      "patellar-ligament": {
        "label": "Ligamento rotuliano",
        "detail": "Transmite la fuerza del cuádriceps a la tibia"
      },
      "meniscus": {
        "label": "Menisco medial",
        "detail": "Amortiguador de fibrocartílago en forma de C"
      },
      "acl": {
        "label": "Ligamento cruzado anterior",
        "detail": "Limita el desplazamiento anterior de la tibia"
      },
      "mcl": {
        "label": "Ligamento colateral medial",
        "detail": "Resiste las fuerzas en valgo"
      },
      "tibia": {
        "label": "Tibia proximal",
        "detail": "Principal hueso de carga de la pierna"
      },
      "fibula": {
        "label": "Cabeza del peroné",
        "detail": "Anclaje lateral de ligamentos y músculos"
      }
    }
  },
  biceps: {
    "name": "Bíceps braquial",
    "system": "Sistema muscular",
    "description": "Músculo de dos cabezas de la parte anterior del brazo que supina el antebrazo y flexiona el codo.",
    "poetic": "El motor de dos cabezas",
    "size": "Unos 30 cm del origen a la inserción",
    "weight": "Unos 250–350 g",
    "location": "Compartimento anterior del brazo",
    "function": "Supina el antebrazo y flexiona el codo",
    "dailyFact": "Se contrae durante numerosos movimientos cotidianos",
    "medical": "Cruza hombro y codo; su tendón distal y aponeurosis se sitúan cerca de la arteria braquial.",
    "bloodSupply": "Ramas musculares de la arteria braquial",
    "funFact": "Participa en la supinación, como al girar la palma hacia arriba.",
    "tissue": "Músculo estriado esquelético y tendón",
    "comparison": "Bíceps y rodilla",
    "conditions": [
      "Tendinopatía del bíceps",
      "Rotura del tendón distal del bíceps",
      "Lesión de la cabeza larga",
      "Distensión muscular",
      "Lesión SLAP",
      "Bursitis bicipital",
      "Síndrome compartimental",
      "Calambre"
    ],
    "hotspots": {
      "long-head": {
        "label": "Vientre de la cabeza larga",
        "detail": "Parte lateral originada por encima de la glenoides"
      },
      "short-head": {
        "label": "Vientre de la cabeza corta",
        "detail": "Parte medial originada en la coracoides"
      },
      "proximal-tendon": {
        "label": "Tendón de la cabeza larga",
        "detail": "Se desliza por el surco intertubercular del húmero"
      },
      "coracoid-origin": {
        "label": "Apófisis coracoides",
        "detail": "Relieve de la escápula donde se ancla la cabeza corta"
      },
      "distal-tendon": {
        "label": "Tendón distal del bíceps",
        "detail": "Se inserta en la tuberosidad del radio"
      },
      "brachialis": {
        "label": "Músculo braquial",
        "detail": "Flexor profundo del codo debajo del bíceps"
      },
      "humerus": {
        "label": "Húmero",
        "detail": "Hueso del brazo que actúa como palanca"
      }
    }
  },
  ear: {
    "name": "Oído",
    "system": "Sistema sensorial",
    "description": "Órgano mecanosensorial que transforma ondas sonoras en señales nerviosas y detecta los movimientos de la cabeza para el equilibrio.",
    "poetic": "Geometría del sonido",
    "size": "Unos 6,5 cm desde el pabellón hasta el conducto interno",
    "weight": "Los huesecillos pesan en conjunto menos de 0,1 g",
    "location": "En la porción petrosa del hueso temporal",
    "function": "Transforma el sonido y detecta movimientos",
    "dailyFact": "Procesa señales acústicas y vestibulares de forma continua",
    "medical": "Tres huesecillos transmiten vibraciones desde el oído medio al líquido coclear.",
    "bloodSupply": "Arterias auricular posterior, maxilar y laberíntica",
    "funFact": "El estribo, de unos 3 mm de altura, es el hueso más pequeño del cuerpo.",
    "tissue": "Células ciliadas sensoriales y laberinto membranoso",
    "comparison": "Oído y ojo",
    "conditions": [
      "Otitis media",
      "Hipoacusia neurosensorial",
      "Acúfenos",
      "Vértigo posicional paroxístico benigno",
      "Enfermedad de Ménière",
      "Perforación timpánica",
      "Otosclerosis",
      "Schwannoma vestibular"
    ],
    "hotspots": {
      "auricle": {
        "label": "Pabellón auricular",
        "detail": "Embudo cartilaginoso que ayuda a localizar el sonido"
      },
      "ear-canal": {
        "label": "Conducto auditivo externo",
        "detail": "Dirige las ondas al tímpano"
      },
      "tympanic-membrane": {
        "label": "Membrana timpánica",
        "detail": "Membrana fina que vibra con el sonido"
      },
      "ossicles": {
        "label": "Huesecillos auditivos",
        "detail": "Martillo, yunque y estribo transmiten vibraciones"
      },
      "eustachian-tube": {
        "label": "Trompa auditiva (de Eustaquio)",
        "detail": "Equilibra la presión del oído medio con la faringe"
      },
      "cochlea": {
        "label": "Cóclea",
        "detail": "Órgano espiral que distingue las frecuencias sonoras"
      },
      "semicircular-canals": {
        "label": "Canales semicirculares",
        "detail": "Tres bucles que detectan las rotaciones de la cabeza"
      },
      "cochlear-nerve": {
        "label": "Nervio vestibulococlear",
        "detail": "Lleva al encéfalo información auditiva y vestibular"
      }
    }
  },
  stomach: {
    "name": "Estómago",
    "system": "Sistema digestivo",
    "description": "Reservorio muscular en forma de J que mezcla alimentos, secreta ácido clorhídrico y pepsina y regula el paso del quimo al intestino delgado.",
    "poetic": "El crisol ácido",
    "size": "Unos 25 cm a lo largo de la curvatura mayor",
    "weight": "Unos 150 g vacío",
    "location": "Cuadrante superior izquierdo debajo del diafragma",
    "function": "Mezcla mecánica y digestión ácida enzimática",
    "dailyFact": "Produce unos 2 L de jugo gástrico",
    "medical": "El moco rico en bicarbonato protege la mucosa gástrica de la autodigestión.",
    "bloodSupply": "Tronco celíaco a través de los arcos gástricos y gastroepiploicos",
    "funFact": "Los pliegues de la mucosa se aplanan cuando el estómago se distiende tras comer.",
    "tissue": "Tres capas de músculo liso y mucosa",
    "comparison": "Estómago e intestino",
    "conditions": [
      "Gastritis",
      "Enfermedad ulcerosa péptica",
      "Reflujo gastroesofágico",
      "Gastroparesia",
      "Hernia de hiato",
      "Pólipos gástricos",
      "Infección por Helicobacter pylori",
      "Cáncer gástrico"
    ],
    "hotspots": {
      "esophagus": {
        "label": "Esófago distal",
        "detail": "Tubo muscular que conduce los alimentos deglutidos"
      },
      "cardia": {
        "label": "Cardias",
        "detail": "Zona de entrada alrededor del esfínter esofágico"
      },
      "fundus": {
        "label": "Fondo gástrico",
        "detail": "Cúpula superior que contiene aire ingerido y alimentos"
      },
      "body": {
        "label": "Cuerpo gástrico",
        "detail": "Cavidad central rica en glándulas secretoras de ácido"
      },
      "greater-curvature": {
        "label": "Curvatura mayor",
        "detail": "Borde convexo izquierdo de anclaje del epiplón"
      },
      "lesser-curvature": {
        "label": "Curvatura menor",
        "detail": "Borde medial cóncavo que guía los líquidos"
      },
      "pylorus": {
        "label": "Esfínter pilórico",
        "detail": "Válvula muscular que regula el vaciamiento gástrico"
      },
      "duodenum": {
        "label": "Bulbo duodenal",
        "detail": "Primer segmento intestinal que recibe el quimo"
      }
    }
  },
  spleen: {
    "name": "Bazo",
    "system": "Sistema linfático e inmunitario",
    "description": "El mayor órgano linfoide secundario, que filtra eritrocitos envejecidos y participa en las respuestas inmunitarias.",
    "poetic": "El filtro carmesí",
    "size": "Unos 12 × 7 × 4 cm",
    "weight": "110–200 g",
    "location": "Parte superior izquierda del abdomen, bajo las costillas 9–11",
    "function": "Filtra sangre, recicla hierro y alberga células inmunitarias",
    "dailyFact": "Filtra unos 300 mL de sangre por minuto",
    "medical": "La pulpa blanca participa en la inmunidad adaptativa y la pulpa roja elimina células sanguíneas envejecidas.",
    "bloodSupply": "Arteria y vena esplénicas",
    "funFact": "Parte de las plaquetas del organismo se almacena en el bazo.",
    "tissue": "Pulpa esplénica roja y blanca",
    "comparison": "Bazo e hígado",
    "conditions": [
      "Esplenomegalia",
      "Rotura esplénica",
      "Hiperesplenismo",
      "Mononucleosis infecciosa",
      "Infarto esplénico",
      "Secuestro esplénico falciforme",
      "Linfoma",
      "Hipertensión portal"
    ],
    "hotspots": {
      "diaphragmatic-surface": {
        "label": "Cara diafragmática",
        "detail": "Superficie convexa lisa junto a las costillas 9–11"
      },
      "superior-border": {
        "label": "Borde superior con escotaduras",
        "detail": "Borde con pequeñas muescas"
      },
      "superior-extremity": {
        "label": "Extremo posterior",
        "detail": "Polo superior hacia la columna torácica"
      },
      "inferior-extremity": {
        "label": "Extremo anterior",
        "detail": "Polo inferior junto al ligamento frenocólico"
      },
      "hilum": {
        "label": "Hilio esplénico",
        "detail": "Paso de vasos sanguíneos y linfáticos"
      },
      "splenic-artery": {
        "label": "Arteria esplénica",
        "detail": "Rama tortuosa del tronco celíaco"
      },
      "splenic-vein": {
        "label": "Vena esplénica",
        "detail": "Participa en la formación de la vena porta"
      },
      "lymph-nodes": {
        "label": "Ganglios linfáticos esplénicos",
        "detail": "Filtran linfa a lo largo del pedículo vascular"
      }
    }
  },
  thyroid: {
    "name": "Glándula tiroides",
    "system": "Sistema endocrino",
    "description": "Glándula cervical en forma de mariposa que rodea la tráquea y regula el metabolismo mediante tiroxina y triyodotironina.",
    "poetic": "El metrónomo metabólico",
    "size": "Cada lóbulo mide unos 5 cm",
    "weight": "15–25 g",
    "location": "Parte anterior del cuello debajo del cartílago tiroides",
    "function": "Participa en la regulación del metabolismo, crecimiento y calcio",
    "dailyFact": "Recibe un flujo sanguíneo elevado por gramo",
    "medical": "Las células foliculares sintetizan T3 y T4 utilizando yodo; las parafoliculares secretan calcitonina.",
    "bloodSupply": "Arterias tiroideas superiores e inferiores",
    "funFact": "Las paratiroides, normalmente cuatro, se encuentran detrás de la tiroides y regulan el calcio sanguíneo.",
    "tissue": "Folículos tiroideos y coloide",
    "comparison": "Tiroides y páncreas",
    "conditions": [
      "Hipotiroidismo",
      "Hipertiroidismo",
      "Bocio",
      "Nódulos tiroideos",
      "Tiroiditis de Hashimoto",
      "Enfermedad de Graves",
      "Cáncer de tiroides",
      "Adenoma paratiroideo"
    ],
    "hotspots": {
      "right-lobe": {
        "label": "Lóbulo derecho",
        "detail": "Ala lateral junto a los primeros anillos traqueales"
      },
      "left-lobe": {
        "label": "Lóbulo izquierdo",
        "detail": "Ala simétrica rica en folículos"
      },
      "isthmus": {
        "label": "Istmo tiroideo",
        "detail": "Puente central sobre los anillos traqueales 2–3"
      },
      "pyramidal-lobe": {
        "label": "Lóbulo piramidal",
        "detail": "Prolongación superior variable de origen embrionario"
      },
      "thyroid-cartilage": {
        "label": "Cartílago tiroides",
        "detail": "Escudo laríngeo situado por encima de la glándula"
      },
      "trachea": {
        "label": "Tráquea",
        "detail": "Vía aérea con anillos cartilaginosos rodeada por la glándula"
      },
      "parathyroids": {
        "label": "Glándulas paratiroides",
        "detail": "Pequeñas glándulas posteriores que regulan el calcio"
      },
      "thyroid-artery": {
        "label": "Arteria tiroidea superior",
        "detail": "Rama que irriga el polo superior"
      }
    }
  },
  uterus: {
    "name": "Útero y ovarios",
    "system": "Sistema reproductor",
    "description": "Órgano pélvico muscular en forma de pera asociado a las trompas uterinas y ovarios, que participa en la reproducción, implantación y gestación.",
    "poetic": "Cuna de la renovación",
    "size": "Unos 7,5 cm fuera del embarazo",
    "weight": "40–70 g",
    "location": "Centro de la pelvis menor, entre vejiga y recto",
    "function": "Sostiene al embrión; los ovarios producen ovocitos y hormonas",
    "dailyFact": "El endometrio se remodela durante el ciclo menstrual",
    "medical": "El miometrio puede distenderse considerablemente y los folículos ováricos secretan hormonas sexuales.",
    "bloodSupply": "Arterias uterinas y ováricas",
    "funFact": "El volumen del útero aumenta de forma considerable durante el embarazo.",
    "tissue": "Miometrio y endometrio cíclico",
    "comparison": "Útero y pelvis",
    "conditions": [
      "Miomas uterinos",
      "Endometriosis",
      "Síndrome de ovario poliquístico",
      "Quistes ováricos",
      "Enfermedad inflamatoria pélvica",
      "Cervicitis",
      "Adenomiosis",
      "Embarazo ectópico"
    ],
    "hotspots": {
      "fundus": {
        "label": "Fondo uterino",
        "detail": "Cúpula superior a las aberturas tubáricas"
      },
      "body": {
        "label": "Cuerpo uterino",
        "detail": "Cavidad muscular revestida de endometrio"
      },
      "cervix": {
        "label": "Cuello uterino",
        "detail": "Parte estrecha que se abre a la vagina"
      },
      "vaginal-canal": {
        "label": "Bóveda vaginal",
        "detail": "Parte fibromuscular que rodea el cuello uterino"
      },
      "fallopian-tube": {
        "label": "Trompa uterina",
        "detail": "Conducto ciliado que lleva el ovocito hacia el útero"
      },
      "fimbriae": {
        "label": "Fimbrias tubáricas",
        "detail": "Prolongaciones próximas al ovario que recogen el ovocito"
      },
      "ovary": {
        "label": "Ovario",
        "detail": "Gónada productora de ovocitos y hormonas"
      },
      "ovarian-ligament": {
        "label": "Ligamento propio del ovario",
        "detail": "Cordón fibroso que une el ovario al útero"
      }
    }
  },
};
