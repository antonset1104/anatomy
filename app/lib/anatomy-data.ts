// STRUCTURE ONLY — no translatable prose lives here.
// Every organ and hotspot is identified by a stable id plus its Terminologia
// Anatomica (TA2) Latin term, which is the canonical key locale files translate
// against. Positions, colours, and model paths are locale-independent.

export type OrganId =
  | "heart"
  | "brain"
  | "lungs"
  | "liver"
  | "kidneys"
  | "eyeball"
  | "intestine"
  | "pancreas"
  | "skin"
  | "skull"
  | "spine"
  | "ribcage"
  | "pelvis"
  | "knee"
  | "biceps"
  | "ear"
  | "stomach"
  | "spleen"
  | "thyroid"
  | "uterus";

export type SystemId =
  | "skeletal"
  | "articular"
  | "muscular"
  | "cardiovascular"
  | "lymphatic"
  | "nervous"
  | "sensory"
  | "respiratory"
  | "digestive"
  | "urinary"
  | "endocrine"
  | "reproductive"
  | "integumentary";

export type RegionId =
  | "head-neck"
  | "thorax"
  | "abdomen"
  | "pelvis"
  | "back"
  | "upper-limb"
  | "lower-limb"
  | "general";

/** Difficulty drives lesson ordering and quiz weighting. */
export type Difficulty = "foundation" | "intermediate" | "advanced";

export type StructureLayer =
  | "surface"
  | "bone"
  | "cartilage"
  | "muscle"
  | "ligament"
  | "chamber"
  | "vessel"
  | "duct"
  | "nerve"
  | "deep";

export type HotspotStructure = {
  id: string;
  /** Terminologia Anatomica term — the canonical identity across all locales. */
  ta: string;
  position: [number, number, number];
  color: string;
  /** Coarse tissue class, used by the layer filter in the viewer. */
  layer: StructureLayer;
  /** Relative teaching weight — the quiz asks about higher numbers first. */
  weight?: number;
};

/**
 * One measurable physiological quantity. Numeric so the inspector can chart it
 * without parsing prose, `unit` and `label` keys resolve through the dictionary.
 */
export type Metric = {
  id: string;
  value: number;
  /** Ceiling used to draw the bar — the largest value that still reads as normal. */
  max: number;
  unit: string;
  /** Optional healthy band, drawn as a shaded region. */
  band?: [number, number];
};

export type OrganStructure = {
  id: OrganId;
  system: SystemId;
  region: RegionId;
  model: string;
  icon: string;
  accent: string;
  /** Second accent used for gradients and charts. */
  accentAlt: string;
  /** Whether `/anatomy/<id>/*.webp` illustrations exist. */
  illustrated: boolean;
  /** Latin binomial — intentionally identical in every locale. */
  scientificName: string;
  difficulty: Difficulty;
  /** Rough triangle budget of the GLB, so the loader can warn on slow links. */
  approxBytes: number;
  /** Longest real-world dimension in millimetres. Models are normalised to a
   *  fixed cube, so this is what turns a measurement back into life size. */
  realSizeMm: number;
  /** Sibling organs worth opening next. */
  related: OrganId[];
  /** Numeric facts, charted rather than written out. */
  metrics: Metric[];
  hotspots: HotspotStructure[];
};

export type SystemStructure = {
  id: SystemId;
  icon: string;
  accent: string;
  organs: OrganId[];
};

export type RegionStructure = {
  id: RegionId;
  icon: string;
  accent: string;
  organs: OrganId[];
};

const CORAL = "#ee7c6a";
const AMBER = "#f2a33b";
const AZURE = "#6393d8";
const MAUVE = "#d89bc4";
const SAGE = "#7fa88a";
const VIOLET = "#9a86d4";
const TEAL = "#6bb0b3";

export const organStructures: OrganStructure[] = [
  {
    id: "heart",
    system: "cardiovascular",
    region: "thorax",
    model: "/models/heart.glb",
    icon: "♥",
    accent: "#ee7c6a",
    accentAlt: "#c9556b",
    illustrated: true,
    scientificName: "Cor",
    difficulty: "foundation",
    approxBytes: 2_900_000,
    realSizeMm: 120,
    related: ["lungs", "ribcage"],
    metrics: [
      { id: "rate", value: 72, max: 200, unit: "bpm", band: [60, 100] },
      { id: "output", value: 5, max: 25, unit: "L/min", band: [4, 8] },
      { id: "ejection", value: 62, max: 100, unit: "%", band: [55, 70] },
      { id: "mass", value: 300, max: 500, unit: "g", band: [250, 350] },
    ],
    hotspots: [
      { id: "aorta", ta: "Aorta", position: [-0.35, 1.65, 0.55], color: CORAL, layer: "vessel", weight: 3 },
      { id: "left-atrium", ta: "Atrium sinistrum", position: [0.82, 0.65, 0.5], color: AMBER, layer: "chamber", weight: 3 },
      { id: "right-atrium", ta: "Atrium dextrum", position: [-0.9, 0.35, 0.55], color: AZURE, layer: "chamber", weight: 3 },
      { id: "left-ventricle", ta: "Ventriculus sinister", position: [0.7, -0.75, 0.65], color: AMBER, layer: "chamber", weight: 3 },
      { id: "right-ventricle", ta: "Ventriculus dexter", position: [-0.65, -0.68, 0.66], color: CORAL, layer: "chamber", weight: 3 },
      { id: "mitral", ta: "Valva atrioventricularis sinistra", position: [0.18, -1.35, 0.48], color: MAUVE, layer: "deep", weight: 2 },
      { id: "pulmonary-trunk", ta: "Truncus pulmonalis", position: [0.55, 1.5, 0.35], color: AZURE, layer: "vessel", weight: 2 },
      { id: "superior-vena-cava", ta: "Vena cava superior", position: [-1.05, 1.2, 0.3], color: TEAL, layer: "vessel", weight: 2 },
      { id: "apex", ta: "Apex cordis", position: [0.35, -1.7, 0.4], color: VIOLET, layer: "surface", weight: 1 },
      { id: "coronary-artery", ta: "Arteria coronaria sinistra", position: [0.95, -0.15, 0.9], color: SAGE, layer: "vessel", weight: 2 },
    ],
  },
  {
    id: "brain",
    system: "nervous",
    region: "head-neck",
    model: "/models/brain.glb",
    icon: "◉",
    accent: "#c58696",
    accentAlt: "#8d6bcc",
    illustrated: true,
    scientificName: "Encephalon",
    difficulty: "intermediate",
    approxBytes: 3_400_000,
    realSizeMm: 167,
    related: ["skull", "eyeball", "ear"],
    metrics: [
      { id: "mass", value: 1350, max: 2000, unit: "g", band: [1250, 1450] },
      { id: "neurons", value: 86, max: 120, unit: "×10⁹" },
      { id: "energy", value: 20, max: 100, unit: "%", band: [18, 22] },
      { id: "flow", value: 750, max: 1200, unit: "mL/min", band: [700, 800] },
    ],
    hotspots: [
      { id: "frontal", ta: "Lobus frontalis", position: [-0.7, 0.65, 0.8], color: CORAL, layer: "surface", weight: 3 },
      { id: "parietal", ta: "Lobus parietalis", position: [0.15, 1.1, 0.65], color: AMBER, layer: "surface", weight: 3 },
      { id: "temporal", ta: "Lobus temporalis", position: [0.75, -0.1, 0.82], color: AZURE, layer: "surface", weight: 3 },
      { id: "cerebellum", ta: "Cerebellum", position: [0.72, -0.9, 0.55], color: MAUVE, layer: "surface", weight: 3 },
      { id: "occipital", ta: "Lobus occipitalis", position: [1.25, 0.35, 0.1], color: SAGE, layer: "surface", weight: 2 },
      { id: "brainstem", ta: "Truncus encephali", position: [0.1, -1.35, 0.3], color: VIOLET, layer: "deep", weight: 2 },
      { id: "central-sulcus", ta: "Sulcus centralis", position: [-0.2, 1.15, 0.85], color: TEAL, layer: "surface", weight: 1 },
    ],
  },
  {
    id: "lungs",
    system: "respiratory",
    region: "thorax",
    model: "/models/lungs.glb",
    icon: "◍",
    accent: "#dd8f8b",
    accentAlt: "#6393d8",
    illustrated: true,
    scientificName: "Pulmones",
    difficulty: "foundation",
    approxBytes: 2_600_000,
    realSizeMm: 250,
    related: ["heart", "ribcage"],
    metrics: [
      { id: "capacity", value: 6, max: 8, unit: "L", band: [4.5, 6] },
      { id: "rate", value: 14, max: 40, unit: "/min", band: [12, 20] },
      { id: "alveoli", value: 480, max: 600, unit: "×10⁶" },
      { id: "surface", value: 70, max: 120, unit: "m²", band: [50, 75] },
    ],
    hotspots: [
      { id: "trachea", ta: "Trachea", position: [0, 1.6, 0.2], color: AZURE, layer: "duct", weight: 3 },
      { id: "right-lung", ta: "Pulmo dexter", position: [-1.2, 0.1, 0.7], color: CORAL, layer: "surface", weight: 3 },
      { id: "left-lung", ta: "Pulmo sinister", position: [1.2, 0.1, 0.7], color: AMBER, layer: "surface", weight: 3 },
      { id: "bronchus", ta: "Bronchus principalis", position: [-0.03, 0.3, 0.35], color: MAUVE, layer: "duct", weight: 3 },
      { id: "base", ta: "Basis pulmonis", position: [-1.14, -1.2, 1], color: SAGE, layer: "surface", weight: 2 },
      { id: "apex", ta: "Apex pulmonis", position: [1.1, 1.25, 0.5], color: VIOLET, layer: "surface", weight: 2 },
      { id: "hilum", ta: "Hilum pulmonis", position: [0.72, 0.2, 0.2], color: TEAL, layer: "deep", weight: 2 },
      { id: "lobe-fissure", ta: "Fissura obliqua", position: [-1.3, -0.45, 0.55], color: "#c58696", layer: "surface", weight: 1 },
    ],
  },
  {
    id: "liver",
    system: "digestive",
    region: "abdomen",
    model: "/models/liver.glb",
    icon: "≈",
    accent: "#b86858",
    accentAlt: "#c69a5e",
    illustrated: true,
    scientificName: "Hepar",
    difficulty: "intermediate",
    approxBytes: 2_400_000,
    realSizeMm: 210,
    related: ["stomach", "pancreas", "intestine"],
    metrics: [
      { id: "mass", value: 1500, max: 2200, unit: "g", band: [1400, 1800] },
      { id: "flow", value: 1400, max: 2000, unit: "mL/min", band: [1200, 1600] },
      { id: "bile", value: 700, max: 1200, unit: "mL/day", band: [600, 1000] },
      { id: "functions", value: 500, max: 600, unit: "roles" },
    ],
    hotspots: [
      { id: "right-lobe", ta: "Lobus hepatis dexter", position: [-0.75, 0.35, 0.75], color: CORAL, layer: "surface", weight: 3 },
      { id: "left-lobe", ta: "Lobus hepatis sinister", position: [0.85, 0.25, 0.75], color: AMBER, layer: "surface", weight: 3 },
      { id: "portal", ta: "Vena portae hepatis", position: [0.1, -0.3, 0.82], color: AZURE, layer: "vessel", weight: 3 },
      { id: "gallbladder-bed", ta: "Fossa vesicae biliaris", position: [-0.2, -0.75, 0.7], color: SAGE, layer: "deep", weight: 2 },
      { id: "hepatic-artery", ta: "Arteria hepatica propria", position: [0.35, -0.15, 0.7], color: MAUVE, layer: "vessel", weight: 2 },
      { id: "falciform", ta: "Ligamentum falciforme", position: [0.3, 0.85, 0.6], color: VIOLET, layer: "surface", weight: 1 },
    ],
  },
  {
    id: "kidneys",
    system: "urinary",
    region: "abdomen",
    model: "/models/kidneys.glb",
    icon: "∞",
    accent: "#c96963",
    accentAlt: "#6bb0b3",
    illustrated: true,
    scientificName: "Renes",
    difficulty: "intermediate",
    approxBytes: 2_100_000,
    realSizeMm: 200,
    related: ["heart", "liver", "spleen"],
    metrics: [
      { id: "filtrate", value: 180, max: 220, unit: "L/day", band: [150, 190] },
      { id: "gfr", value: 100, max: 140, unit: "mL/min", band: [90, 120] },
      { id: "nephrons", value: 1, max: 1.5, unit: "×10⁶" },
      { id: "output", value: 1.5, max: 3, unit: "L/day", band: [0.8, 2] },
    ],
    hotspots: [
      { id: "cortex", ta: "Cortex renalis", position: [-0.9, 0.55, 0.7], color: CORAL, layer: "surface", weight: 3 },
      { id: "medulla", ta: "Medulla renalis", position: [0.85, 0.2, 0.7], color: AMBER, layer: "deep", weight: 3 },
      { id: "ureter", ta: "Ureter", position: [0.4, -1.1, 0.5], color: AZURE, layer: "duct", weight: 3 },
      { id: "pelvis", ta: "Pelvis renalis", position: [-0.35, -0.35, 0.55], color: MAUVE, layer: "duct", weight: 2 },
      { id: "renal-artery", ta: "Arteria renalis", position: [0.15, 0.65, 0.45], color: SAGE, layer: "vessel", weight: 2 },
      { id: "hilum", ta: "Hilum renale", position: [-0.55, 0.1, 0.4], color: TEAL, layer: "deep", weight: 1 },
    ],
  },
  {
    id: "eyeball",
    system: "sensory",
    region: "head-neck",
    model: "/models/eyeball.glb",
    icon: "⊙",
    accent: "#7294b9",
    accentAlt: "#9a86d4",
    illustrated: true,
    scientificName: "Oculus",
    difficulty: "advanced",
    approxBytes: 1_800_000,
    realSizeMm: 24,
    related: ["brain", "ear", "skull"],
    metrics: [
      { id: "diameter", value: 24, max: 30, unit: "mm", band: [23, 25] },
      { id: "photoreceptors", value: 126, max: 150, unit: "×10⁶" },
      { id: "pressure", value: 15, max: 30, unit: "mmHg", band: [10, 21] },
      { id: "blink", value: 15, max: 30, unit: "/min", band: [10, 20] },
    ],
    hotspots: [
      { id: "cornea", ta: "Cornea", position: [-0.94, 0.05, 1.47], color: AZURE, layer: "surface", weight: 3 },
      { id: "iris", ta: "Iris", position: [-1.22, -0.53, 1.15], color: AMBER, layer: "surface", weight: 3 },
      { id: "optic", ta: "Nervus opticus", position: [1.61, -0.18, 0.54], color: MAUVE, layer: "nerve", weight: 3 },
      { id: "sclera", ta: "Sclera", position: [0.15, 1.25, 0.95], color: SAGE, layer: "surface", weight: 2 },
      { id: "lens", ta: "Lens", position: [-1.35, 0.1, 0.75], color: TEAL, layer: "deep", weight: 2 },
      { id: "retina", ta: "Retina", position: [1.15, 0.35, 0.85], color: CORAL, layer: "deep", weight: 3 },
    ],
  },
  {
    id: "intestine",
    system: "digestive",
    region: "abdomen",
    model: "/models/intestine.glb",
    icon: "§",
    accent: "#d78b77",
    accentAlt: "#7fa88a",
    illustrated: true,
    scientificName: "Intestinum",
    difficulty: "foundation",
    approxBytes: 3_100_000,
    realSizeMm: 320,
    related: ["stomach", "liver", "pancreas"],
    metrics: [
      { id: "length", value: 7.5, max: 10, unit: "m", band: [6, 9] },
      { id: "surface", value: 30, max: 40, unit: "m²", band: [25, 32] },
      { id: "transit", value: 30, max: 72, unit: "h", band: [24, 48] },
      { id: "microbes", value: 38, max: 50, unit: "×10¹²" },
    ],
    hotspots: [
      { id: "duodenum", ta: "Duodenum", position: [0.6, 0.8, 0.75], color: AMBER, layer: "surface", weight: 3 },
      { id: "jejunum", ta: "Jejunum", position: [-0.45, 0.1, 0.82], color: CORAL, layer: "surface", weight: 3 },
      { id: "colon", ta: "Colon", position: [0.75, -0.55, 0.72], color: AZURE, layer: "surface", weight: 3 },
      { id: "ileum", ta: "Ileum", position: [-0.7, -0.7, 0.8], color: SAGE, layer: "surface", weight: 2 },
      { id: "caecum", ta: "Caecum", position: [-1.15, -1.05, 0.55], color: MAUVE, layer: "surface", weight: 2 },
      { id: "rectum", ta: "Rectum", position: [0.25, -1.55, 0.5], color: VIOLET, layer: "surface", weight: 2 },
      { id: "mesentery", ta: "Mesenterium", position: [0.05, -0.1, 0.35], color: TEAL, layer: "deep", weight: 1 },
    ],
  },
  {
    id: "pancreas",
    system: "endocrine",
    region: "abdomen",
    model: "/models/pancreas.glb",
    icon: "◈",
    accent: "#c69a5e",
    accentAlt: "#7fa88a",
    illustrated: true,
    scientificName: "Pancreas",
    difficulty: "advanced",
    approxBytes: 1_700_000,
    realSizeMm: 180,
    related: ["stomach", "liver", "thyroid"],
    metrics: [
      { id: "enzymes", value: 1.5, max: 3, unit: "L/day", band: [1, 2] },
      { id: "islets", value: 1, max: 2, unit: "×10⁶" },
      { id: "insulin", value: 40, max: 100, unit: "U/day", band: [30, 50] },
      { id: "length", value: 18, max: 25, unit: "cm", band: [14, 20] },
    ],
    hotspots: [
      { id: "head", ta: "Caput pancreatis", position: [-1.32, -0.36, 0.55], color: CORAL, layer: "surface", weight: 3 },
      { id: "body", ta: "Corpus pancreatis", position: [0.05, 0.25, 0.45], color: AMBER, layer: "surface", weight: 3 },
      { id: "tail", ta: "Cauda pancreatis", position: [1.55, 0.3, 0.35], color: AZURE, layer: "surface", weight: 3 },
      { id: "duct", ta: "Ductus pancreaticus", position: [-0.61, 0.39, 0.5], color: MAUVE, layer: "duct", weight: 3 },
      { id: "neck", ta: "Collum pancreatis", position: [-0.75, -0.05, 0.5], color: SAGE, layer: "surface", weight: 2 },
      { id: "islets", ta: "Insulae pancreaticae", position: [0.85, 0.15, 0.5], color: VIOLET, layer: "deep", weight: 3 },
    ],
  },
  {
    id: "skin",
    system: "integumentary",
    region: "general",
    model: "/models/skin.glb",
    icon: "▦",
    accent: "#c99277",
    accentAlt: "#d89bc4",
    illustrated: true,
    scientificName: "Integumentum commune",
    difficulty: "foundation",
    approxBytes: 2_000_000,
    realSizeMm: 30,
    related: ["brain", "eyeball"],
    metrics: [
      { id: "area", value: 1.8, max: 2.5, unit: "m²", band: [1.5, 2] },
      { id: "mass", value: 4, max: 10, unit: "kg", band: [3.5, 5] },
      { id: "renewal", value: 28, max: 60, unit: "days", band: [25, 45] },
      { id: "receptors", value: 5, max: 10, unit: "×10⁶" },
    ],
    hotspots: [
      { id: "epidermis", ta: "Epidermis", position: [-0.05, 0.88, 1.4], color: CORAL, layer: "surface", weight: 3 },
      { id: "dermis", ta: "Dermis", position: [0.29, 0.05, 1.4], color: AMBER, layer: "deep", weight: 3 },
      { id: "hypodermis", ta: "Tela subcutanea", position: [-0.39, -1.15, 1.4], color: AZURE, layer: "deep", weight: 3 },
      { id: "follicle", ta: "Folliculus pili", position: [0.89, -0.44, 1.4], color: MAUVE, layer: "deep", weight: 3 },
      { id: "sweat-gland", ta: "Glandula sudorifera", position: [-0.95, -0.6, 1.35], color: TEAL, layer: "duct", weight: 2 },
      { id: "nerve-ending", ta: "Corpusculum tactus", position: [0.95, 0.7, 1.35], color: VIOLET, layer: "nerve", weight: 2 },
    ],
  },
  {
    id: "skull",
    system: "skeletal",
    region: "head-neck",
    model: "/models/skull.glb",
    icon: "☤",
    accent: "#b89c74",
    accentAlt: "#7f8fa6",
    illustrated: false,
    scientificName: "Cranium",
    difficulty: "foundation",
    approxBytes: 370_000,
    realSizeMm: 215,
    related: ["brain", "spine", "eyeball"],
    metrics: [
      { id: "bones", value: 22, max: 30, unit: "bones" },
      { id: "capacity", value: 1450, max: 1800, unit: "mL", band: [1300, 1600] },
      { id: "thickness", value: 7, max: 14, unit: "mm", band: [5, 9] },
      { id: "biteForce", value: 700, max: 1100, unit: "N", band: [500, 850] },
    ],
    hotspots: [
      { id: "frontal", ta: "Os frontale", position: [0, 0.8, 1.46], color: CORAL, layer: "bone", weight: 3 },
      { id: "parietal", ta: "Os parietale", position: [0.99, 1.19, -0.07], color: AMBER, layer: "bone", weight: 3 },
      { id: "temporal", ta: "Os temporale", position: [-1.33, -0.17, -0.07], color: AZURE, layer: "bone", weight: 2 },
      { id: "occipital", ta: "Os occipitale", position: [0, 0.12, -1.77], color: SAGE, layer: "bone", weight: 2 },
      { id: "zygomatic", ta: "Os zygomaticum", position: [1.09, -0.51, 1.09], color: MAUVE, layer: "bone", weight: 2 },
      { id: "maxilla", ta: "Maxilla", position: [-0.37, -0.85, 1.46], color: TEAL, layer: "bone", weight: 3 },
      { id: "mandible", ta: "Mandibula", position: [0.09, -1.63, 1.53], color: VIOLET, layer: "bone", weight: 3 },
      { id: "foramen-magnum", ta: "Foramen magnum", position: [0, -1.16, -0.41], color: CORAL, layer: "deep", weight: 2 },
    ],
  },
  {
    id: "spine",
    system: "skeletal",
    region: "back",
    model: "/models/spine.glb",
    icon: "⋮",
    accent: "#b39972",
    accentAlt: "#6b93b8",
    illustrated: false,
    scientificName: "Columna vertebralis",
    difficulty: "intermediate",
    approxBytes: 630_000,
    realSizeMm: 710,
    related: ["skull", "ribcage", "pelvis"],
    metrics: [
      { id: "vertebrae", value: 33, max: 36, unit: "segments" },
      { id: "length", value: 71, max: 90, unit: "cm", band: [65, 75] },
      { id: "discs", value: 23, max: 28, unit: "discs" },
      { id: "nerves", value: 31, max: 36, unit: "pairs" },
    ],
    hotspots: [
      { id: "cervical", ta: "Vertebrae cervicales", position: [0, 1.57, 0.32], color: CORAL, layer: "bone", weight: 3 },
      { id: "thoracic", ta: "Vertebrae thoracicae", position: [0, 0.37, -0.17], color: AMBER, layer: "bone", weight: 3 },
      { id: "lumbar", ta: "Vertebrae lumbales", position: [0, -0.79, 0.36], color: AZURE, layer: "bone", weight: 3 },
      { id: "sacrum", ta: "Os sacrum", position: [0, -1.48, -0.03], color: SAGE, layer: "bone", weight: 2 },
      { id: "coccyx", ta: "Os coccygis", position: [0, -1.78, -0.05], color: MAUVE, layer: "bone", weight: 1 },
      { id: "intervertebral-disc", ta: "Discus intervertebralis", position: [0.15, -0.59, 0.29], color: TEAL, layer: "cartilage", weight: 3 },
      { id: "spinous-process", ta: "Processus spinosus", position: [0, 0.3, -0.49], color: VIOLET, layer: "bone", weight: 2 },
      { id: "spinal-cord", ta: "Medulla spinalis", position: [0.12, 0.85, -0.1], color: AMBER, layer: "nerve", weight: 3 },
    ],
  },
  {
    id: "ribcage",
    system: "skeletal",
    region: "thorax",
    model: "/models/ribcage.glb",
    icon: "⫼",
    accent: "#baa078",
    accentAlt: "#78a3b8",
    illustrated: false,
    scientificName: "Cavea thoracis",
    difficulty: "foundation",
    approxBytes: 650_000,
    realSizeMm: 310,
    related: ["lungs", "heart", "spine"],
    metrics: [
      { id: "ribs", value: 24, max: 28, unit: "ribs" },
      { id: "trueRibs", value: 14, max: 18, unit: "ribs" },
      { id: "expansion", value: 5, max: 10, unit: "cm", band: [4, 7] },
      { id: "sternumLen", value: 17, max: 24, unit: "cm", band: [15, 19] },
    ],
    hotspots: [
      { id: "manubrium", ta: "Manubrium sterni", position: [0, 1.15, 1.29], color: CORAL, layer: "bone", weight: 3 },
      { id: "sternum", ta: "Corpus sterni", position: [0, 0.41, 1.42], color: AMBER, layer: "bone", weight: 3 },
      { id: "xiphoid", ta: "Processus xiphoideus", position: [0, -0.3, 1.37], color: MAUVE, layer: "cartilage", weight: 2 },
      { id: "clavicle", ta: "Clavicula", position: [0.84, 1.41, 1], color: SAGE, layer: "bone", weight: 2 },
      { id: "true-ribs", ta: "Costae verae", position: [-1.3, 0.57, 0.83], color: AZURE, layer: "bone", weight: 3 },
      { id: "costal-cartilage", ta: "Cartilago costalis", position: [0.52, 0.12, 1.32], color: TEAL, layer: "cartilage", weight: 3 },
      { id: "floating-ribs", ta: "Costae fluctuantes", position: [-1.17, -1.32, 0.09], color: VIOLET, layer: "bone", weight: 2 },
      { id: "thoracic-vertebrae", ta: "Vertebrae thoracicae", position: [0, 0.41, -1.03], color: CORAL, layer: "bone", weight: 1 },
    ],
  },
  {
    id: "pelvis",
    system: "skeletal",
    region: "pelvis",
    model: "/models/pelvis.glb",
    icon: "⟐",
    accent: "#bda177",
    accentAlt: "#7aa0b3",
    illustrated: false,
    scientificName: "Pelvis",
    difficulty: "intermediate",
    approxBytes: 210_000,
    realSizeMm: 280,
    related: ["spine", "uterus", "knee"],
    metrics: [
      { id: "width", value: 28, max: 36, unit: "cm", band: [25, 31] },
      { id: "inletAngle", value: 55, max: 80, unit: "°", band: [50, 60] },
      { id: "subpubic", value: 85, max: 120, unit: "°", band: [70, 100] },
      { id: "loadShare", value: 50, max: 100, unit: "%", band: [45, 55] },
    ],
    hotspots: [
      { id: "iliac-crest", ta: "Crista iliaca", position: [1.34, 0.91, 0.14], color: CORAL, layer: "bone", weight: 3 },
      { id: "ilium", ta: "Os ilium", position: [-1.21, 0.42, 0.1], color: AMBER, layer: "bone", weight: 3 },
      { id: "sacrum", ta: "Os sacrum", position: [0, 0.09, -0.77], color: SAGE, layer: "bone", weight: 3 },
      { id: "acetabulum", ta: "Acetabulum", position: [1.04, -0.37, 0.36], color: AZURE, layer: "bone", weight: 3 },
      { id: "pubic-symphysis", ta: "Symphysis pubica", position: [0, -0.81, 1.04], color: TEAL, layer: "cartilage", weight: 2 },
      { id: "ischium", ta: "Os ischii", position: [-0.77, -1.14, 0.23], color: MAUVE, layer: "bone", weight: 2 },
      { id: "pelvic-inlet", ta: "Apertura pelvis superior", position: [0, -0.14, 0.3], color: VIOLET, layer: "deep", weight: 2 },
    ],
  },
  {
    id: "knee",
    system: "articular",
    region: "lower-limb",
    model: "/models/knee.glb",
    icon: "⌖",
    accent: "#7a9db8",
    accentAlt: "#b89f76",
    illustrated: false,
    scientificName: "Articulatio genus",
    difficulty: "intermediate",
    approxBytes: 245_000,
    realSizeMm: 150,
    related: ["pelvis", "biceps"],
    metrics: [
      { id: "flexion", value: 135, max: 160, unit: "°", band: [130, 145] },
      { id: "cartilageThick", value: 4, max: 8, unit: "mm", band: [3, 5] },
      { id: "synovialFluid", value: 2.5, max: 6, unit: "mL", band: [1, 4] },
      { id: "aclLoad", value: 2100, max: 2800, unit: "N", band: [1800, 2300] },
    ],
    hotspots: [
      { id: "femur", ta: "Femur", position: [0, 1.16, 0.27], color: AMBER, layer: "bone", weight: 2 },
      { id: "patella", ta: "Patella", position: [0, 0.21, 0.68], color: CORAL, layer: "bone", weight: 3 },
      { id: "patellar-ligament", ta: "Ligamentum patellae", position: [0, -0.4, 0.5], color: VIOLET, layer: "ligament", weight: 3 },
      { id: "meniscus", ta: "Meniscus medialis", position: [-0.52, -0.12, 0.04], color: TEAL, layer: "cartilage", weight: 3 },
      { id: "acl", ta: "Ligamentum cruciatum anterius", position: [0.07, 0.01, 0.04], color: MAUVE, layer: "ligament", weight: 3 },
      { id: "mcl", ta: "Ligamentum collaterale tibiale", position: [-0.75, -0.09, -0.1], color: AZURE, layer: "ligament", weight: 2 },
      { id: "tibia", ta: "Tibia", position: [-0.04, -1.18, 0.29], color: SAGE, layer: "bone", weight: 2 },
      { id: "fibula", ta: "Fibula", position: [0.74, -0.7, -0.35], color: CORAL, layer: "bone", weight: 1 },
    ],
  },
  {
    id: "biceps",
    system: "muscular",
    region: "upper-limb",
    model: "/models/biceps.glb",
    icon: "∿",
    accent: "#b84e4a",
    accentAlt: "#d48a72",
    illustrated: false,
    scientificName: "Musculus biceps brachii",
    difficulty: "foundation",
    approxBytes: 150_000,
    realSizeMm: 310,
    related: ["knee", "ribcage"],
    metrics: [
      { id: "force", value: 380, max: 600, unit: "N", band: [280, 480] },
      { id: "rom", value: 145, max: 160, unit: "°", band: [135, 150] },
      { id: "fastTwitch", value: 58, max: 100, unit: "%", band: [50, 65] },
      { id: "sarcomere", value: 2.2, max: 3.5, unit: "μm", band: [2.0, 2.4] },
    ],
    hotspots: [
      { id: "long-head", ta: "Caput longum m. bicipitis brachii", position: [-0.22, 0.5, 0.43], color: CORAL, layer: "muscle", weight: 3 },
      { id: "short-head", ta: "Caput breve m. bicipitis brachii", position: [0.25, 0.46, 0.41], color: AMBER, layer: "muscle", weight: 3 },
      { id: "proximal-tendon", ta: "Tendo capitis longi", position: [-0.18, 1.42, 0.08], color: TEAL, layer: "ligament", weight: 2 },
      { id: "coracoid-origin", ta: "Processus coracoideus", position: [0.28, 1.64, 0], color: SAGE, layer: "bone", weight: 2 },
      { id: "distal-tendon", ta: "Tendo m. bicipitis brachii", position: [0.07, -0.77, 0.1], color: AZURE, layer: "ligament", weight: 3 },
      { id: "brachialis", ta: "Musculus brachialis", position: [-0.22, -0.18, -0.1], color: MAUVE, layer: "muscle", weight: 2 },
      { id: "humerus", ta: "Humerus", position: [-0.12, 0.91, -0.47], color: VIOLET, layer: "bone", weight: 1 },
    ],
  },
  {
    id: "ear",
    system: "sensory",
    region: "head-neck",
    model: "/models/ear.glb",
    icon: "☊",
    accent: "#7294b9",
    accentAlt: "#d9976c",
    illustrated: false,
    scientificName: "Auris",
    difficulty: "advanced",
    approxBytes: 268_000,
    realSizeMm: 65,
    related: ["eyeball", "brain", "skull"],
    metrics: [
      { id: "freqMin", value: 20, max: 50, unit: "Hz", band: [18, 25] },
      { id: "freqMax", value: 20, max: 25, unit: "kHz", band: [16, 20] },
      { id: "hairCells", value: 15, max: 20, unit: "×10³", band: [12, 16] },
      { id: "cochleaTurns", value: 2.6, max: 3.2, unit: "turns", band: [2.5, 2.75] },
    ],
    hotspots: [
      { id: "auricle", ta: "Auricula", position: [-1.77, 0.33, -0.38], color: CORAL, layer: "surface", weight: 2 },
      { id: "ear-canal", ta: "Meatus acusticus externus", position: [-0.96, 0.07, 0.2], color: AMBER, layer: "duct", weight: 2 },
      { id: "tympanic-membrane", ta: "Membrana tympanica", position: [-0.39, -0.03, 0.26], color: TEAL, layer: "surface", weight: 3 },
      { id: "ossicles", ta: "Ossicula auditus", position: [-0.17, 0.23, 0.11], color: SAGE, layer: "bone", weight: 3 },
      { id: "eustachian-tube", ta: "Tuba auditiva", position: [0.16, -0.61, 0.38], color: MAUVE, layer: "duct", weight: 2 },
      { id: "cochlea", ta: "Cochlea", position: [0.7, -0.22, 0.46], color: AZURE, layer: "deep", weight: 3 },
      { id: "semicircular-canals", ta: "Canales semicirculares", position: [0.7, 0.6, -0.17], color: VIOLET, layer: "deep", weight: 3 },
      { id: "cochlear-nerve", ta: "Nervus vestibulocochlearis", position: [1.57, 0.03, 0.08], color: AMBER, layer: "nerve", weight: 3 },
    ],
  },
  {
    id: "stomach",
    system: "digestive",
    region: "abdomen",
    model: "/models/stomach.glb",
    icon: "◔",
    accent: "#d4756c",
    accentAlt: "#c69a5e",
    illustrated: false,
    scientificName: "Gaster",
    difficulty: "foundation",
    approxBytes: 175_000,
    realSizeMm: 250,
    related: ["liver", "intestine", "pancreas", "spleen"],
    metrics: [
      { id: "capacity", value: 1.5, max: 3, unit: "L", band: [1, 2] },
      { id: "ph", value: 1.8, max: 7, unit: "pH", band: [1.5, 2.5] },
      { id: "acidDaily", value: 2, max: 3.5, unit: "L/day", band: [1.5, 2.5] },
      { id: "emptying", value: 120, max: 240, unit: "min", band: [90, 180] },
    ],
    hotspots: [
      { id: "esophagus", ta: "Oesophagus", position: [-0.34, 1.64, 0], color: TEAL, layer: "duct", weight: 2 },
      { id: "cardia", ta: "Pars cardiaca", position: [-0.33, 1, 0.22], color: AMBER, layer: "surface", weight: 2 },
      { id: "fundus", ta: "Fundus gastricus", position: [-0.99, 1.42, 0.08], color: CORAL, layer: "chamber", weight: 3 },
      { id: "body", ta: "Corpus gastricum", position: [-0.71, -0.1, 0.74], color: MAUVE, layer: "chamber", weight: 3 },
      { id: "greater-curvature", ta: "Curvatura major", position: [-1.45, -0.42, 0.05], color: SAGE, layer: "surface", weight: 2 },
      { id: "lesser-curvature", ta: "Curvatura minor", position: [0.03, 0, 0.19], color: VIOLET, layer: "surface", weight: 2 },
      { id: "pylorus", ta: "Pylorus", position: [1.03, -1.21, 0.24], color: AZURE, layer: "deep", weight: 3 },
      { id: "duodenum", ta: "Duodenum", position: [1.64, -1.43, -0.17], color: CORAL, layer: "duct", weight: 2 },
    ],
  },
  {
    id: "spleen",
    system: "lymphatic",
    region: "abdomen",
    model: "/models/spleen.glb",
    icon: "❖",
    accent: "#9e4d6c",
    accentAlt: "#6fa882",
    illustrated: false,
    scientificName: "Splen",
    difficulty: "intermediate",
    approxBytes: 155_000,
    realSizeMm: 120,
    related: ["stomach", "liver", "kidneys"],
    metrics: [
      { id: "mass", value: 150, max: 300, unit: "g", band: [110, 200] },
      { id: "flow", value: 300, max: 500, unit: "mL/min", band: [250, 350] },
      { id: "platelets", value: 30, max: 60, unit: "%", band: [25, 35] },
      { id: "length", value: 12, max: 18, unit: "cm", band: [10, 13] },
    ],
    hotspots: [
      { id: "diaphragmatic-surface", ta: "Facies diaphragmatica", position: [-1.07, 0.19, -0.34], color: CORAL, layer: "surface", weight: 3 },
      { id: "superior-border", ta: "Margo superior", position: [-0.24, 0.94, 0.86], color: AMBER, layer: "surface", weight: 2 },
      { id: "superior-extremity", ta: "Extremitas posterior", position: [-0.28, 1.44, -0.3], color: SAGE, layer: "surface", weight: 1 },
      { id: "inferior-extremity", ta: "Extremitas anterior", position: [-0.14, -1.54, 0.26], color: VIOLET, layer: "surface", weight: 1 },
      { id: "hilum", ta: "Hilum splenicum", position: [0.31, -0.04, 0.22], color: MAUVE, layer: "deep", weight: 3 },
      { id: "splenic-artery", ta: "Arteria splenica", position: [1.15, 0.24, 0.08], color: CORAL, layer: "vessel", weight: 3 },
      { id: "splenic-vein", ta: "Vena splenica", position: [1.11, -0.37, 0.11], color: AZURE, layer: "vessel", weight: 3 },
      { id: "lymph-nodes", ta: "Nodi lymphoidei splenici", position: [0.68, -0.15, 0.24], color: TEAL, layer: "deep", weight: 2 },
    ],
  },
  {
    id: "thyroid",
    system: "endocrine",
    region: "head-neck",
    model: "/models/thyroid.glb",
    icon: "🦋",
    accent: "#c96b63",
    accentAlt: "#d99f4c",
    illustrated: false,
    scientificName: "Glandula thyroidea",
    difficulty: "intermediate",
    approxBytes: 268_000,
    realSizeMm: 60,
    related: ["pancreas", "lungs", "brain"],
    metrics: [
      { id: "mass", value: 20, max: 40, unit: "g", band: [15, 25] },
      { id: "t4", value: 90, max: 140, unit: "μg/day", band: [80, 100] },
      { id: "flow", value: 5, max: 8, unit: "mL/g/min", band: [4, 6] },
      { id: "tsh", value: 1.8, max: 6, unit: "mIU/L", band: [0.4, 4.0] },
    ],
    hotspots: [
      { id: "right-lobe", ta: "Lobus dexter", position: [-0.84, -0.27, 0.24], color: CORAL, layer: "surface", weight: 3 },
      { id: "left-lobe", ta: "Lobus sinister", position: [0.84, -0.27, 0.24], color: AMBER, layer: "surface", weight: 3 },
      { id: "isthmus", ta: "Isthmus glandulae thyroideae", position: [0, -0.37, 0.45], color: AZURE, layer: "surface", weight: 3 },
      { id: "pyramidal-lobe", ta: "Lobus pyramidalis", position: [0.16, 0.21, 0.4], color: MAUVE, layer: "surface", weight: 1 },
      { id: "thyroid-cartilage", ta: "Cartilago thyroidea", position: [0, 1.25, 0.66], color: TEAL, layer: "cartilage", weight: 2 },
      { id: "trachea", ta: "Trachea", position: [0, -1.29, 0.24], color: SAGE, layer: "duct", weight: 2 },
      { id: "parathyroids", ta: "Glandulae parathyroideae", position: [0.74, 0.02, -0.64], color: AMBER, layer: "deep", weight: 3 },
      { id: "thyroid-artery", ta: "Arteria thyroidea superior", position: [-0.94, 0.99, 0.11], color: VIOLET, layer: "vessel", weight: 2 },
    ],
  },
  {
    id: "uterus",
    system: "reproductive",
    region: "pelvis",
    model: "/models/uterus.glb",
    icon: "♀",
    accent: "#c86b72",
    accentAlt: "#d89bc4",
    illustrated: false,
    scientificName: "Uterus",
    difficulty: "intermediate",
    approxBytes: 195_000,
    realSizeMm: 140,
    related: ["pelvis", "kidneys"],
    metrics: [
      { id: "length", value: 7.5, max: 12, unit: "cm", band: [6.5, 8.5] },
      { id: "mass", value: 55, max: 100, unit: "g", band: [40, 70] },
      { id: "cycle", value: 28, max: 40, unit: "days", band: [21, 35] },
      { id: "endometrium", value: 8, max: 16, unit: "mm", band: [4, 12] },
    ],
    hotspots: [
      { id: "fundus", ta: "Fundus uteri", position: [0, 1.34, 0.05], color: CORAL, layer: "surface", weight: 3 },
      { id: "body", ta: "Corpus uteri", position: [0, 0.46, 0.32], color: AMBER, layer: "muscle", weight: 3 },
      { id: "cervix", ta: "Cervix uteri", position: [0, -0.68, 0.2], color: AZURE, layer: "deep", weight: 3 },
      { id: "vaginal-canal", ta: "Vagina", position: [0, -1.13, 0.25], color: MAUVE, layer: "duct", weight: 2 },
      { id: "fallopian-tube", ta: "Tuba uterina", position: [1.19, 1.07, 0.02], color: TEAL, layer: "duct", weight: 3 },
      { id: "fimbriae", ta: "Fimbriae tubae uterinae", position: [1.65, 0.19, -0.11], color: SAGE, layer: "surface", weight: 2 },
      { id: "ovary", ta: "Ovarium", position: [-1.3, 0.32, -0.09], color: VIOLET, layer: "deep", weight: 3 },
      { id: "ovarian-ligament", ta: "Ligamentum ovarii proprium", position: [0.88, 0.52, -0.14], color: AMBER, layer: "ligament", weight: 1 },
    ],
  },
];

export const systemStructures: SystemStructure[] = [
  { id: "skeletal", icon: "☤", accent: "#b89c74", organs: ["skull", "spine", "ribcage", "pelvis"] },
  { id: "articular", icon: "⌖", accent: "#7a9db8", organs: ["knee"] },
  { id: "muscular", icon: "∿", accent: "#b84e4a", organs: ["biceps"] },
  { id: "cardiovascular", icon: "♥", accent: "#ee7c6a", organs: ["heart"] },
  { id: "lymphatic", icon: "❖", accent: "#9e4d6c", organs: ["spleen"] },
  { id: "nervous", icon: "◉", accent: "#9a86d4", organs: ["brain"] },
  { id: "sensory", icon: "⊙", accent: "#7294b9", organs: ["eyeball", "ear"] },
  { id: "respiratory", icon: "◍", accent: "#6393d8", organs: ["lungs"] },
  { id: "digestive", icon: "≈", accent: "#c69a5e", organs: ["stomach", "liver", "intestine"] },
  { id: "urinary", icon: "∞", accent: "#6bb0b3", organs: ["kidneys"] },
  { id: "endocrine", icon: "◈", accent: "#d8a24b", organs: ["thyroid", "pancreas"] },
  { id: "reproductive", icon: "♀", accent: "#c86b72", organs: ["uterus"] },
  { id: "integumentary", icon: "▦", accent: "#c99277", organs: ["skin"] },
];

export const regionStructures: RegionStructure[] = [
  { id: "head-neck", icon: "◉", accent: "#9a86d4", organs: ["skull", "brain", "eyeball", "ear", "thyroid"] },
  { id: "thorax", icon: "♥", accent: "#ee7c6a", organs: ["ribcage", "heart", "lungs"] },
  { id: "abdomen", icon: "≈", accent: "#c69a5e", organs: ["stomach", "liver", "pancreas", "spleen", "intestine", "kidneys"] },
  { id: "pelvis", icon: "⟐", accent: "#c86b72", organs: ["pelvis", "uterus"] },
  { id: "back", icon: "⋮", accent: "#b39972", organs: ["spine"] },
  { id: "upper-limb", icon: "∿", accent: "#b84e4a", organs: ["biceps"] },
  { id: "lower-limb", icon: "⌖", accent: "#7a9db8", organs: ["knee"] },
  { id: "general", icon: "▦", accent: "#c99277", organs: ["skin"] },
];

export const organIds = organStructures.map((organ) => organ.id);
export const systemIds = systemStructures.map((system) => system.id);
export const regionIds = regionStructures.map((region) => region.id);

export const structureById = Object.fromEntries(
  organStructures.map((organ) => [organ.id, organ]),
) as Record<OrganId, OrganStructure>;

export const systemById = Object.fromEntries(
  systemStructures.map((system) => [system.id, system]),
) as Record<SystemId, SystemStructure>;

export const regionById = Object.fromEntries(
  regionStructures.map((region) => [region.id, region]),
) as Record<RegionId, RegionStructure>;

/** Total teachable structures — the denominator for mastery percentages. */
export const totalStructures = organStructures.reduce((sum, organ) => sum + organ.hotspots.length, 0);

export function isOrganId(value: string): value is OrganId {
  return Object.hasOwn(structureById, value);
}

export function isSystemId(value: string): value is SystemId {
  return Object.hasOwn(systemById, value);
}

export function isRegionId(value: string): value is RegionId {
  return Object.hasOwn(regionById, value);
}
