export type AudienceChannel = "all" | "particulier" | "pro";

export interface ProductItem {
  id: string;
  line: "Novaliss" | "Coco-Rice";
  stepBadge?: string;
  name: string;
  subtitle: string;
  format: string;
  channels: ("particulier" | "pro")[];
  audienceLabel: string;
  freeFrom: string[];
  actives: string[];
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ProtocolStep {
  stepNumber: string;
  bottleName: string;
  phaseTitle: string;
  durationHint: string;
  actionSummary: string;
  technicalDetail: string;
  image: string;
  imageAlt: string;
}

export const BRAND_INFO = {
  name: "Coslam Cosmetics",
  shortName: "COSLAM",
  subName: "COSMETICS",
  contactPerson: "Lamia",
  city: "Oran",
  originDetail: "Formulation & Solutions Capillaires, Sidi Chami, Oran",
  phoneDisplay: "0771 63 38 71",
  phoneE164: "+213771633871",
  whatsappNumber: "213771633871",
  deliveryScope: "Livraison 58 wilayas (Particuliers & Salons)",
};

export const PRODUCTS: ProductItem[] = [
  {
    id: "pack-novaliss-pro",
    line: "Novaliss",
    stepBadge: "Pack 3 Étapes",
    name: "Protocole Complet Novaliss Cysteine",
    subtitle: "Shampoing Préparateur Step 1 + Cysteine Treatment Step 2 + Masque Fixateur Step 3",
    format: "Coffret Pro 3 × 1 Litre",
    channels: ["pro", "particulier"],
    audienceLabel: "Salons de coiffure & Usage expert",
    freeFrom: ["0% Formol", "0% Acide glyoxylique", "0% Sulfate", "0% Parabène"],
    actives: ["Cystéine", "Kératine", "Protéines", "Acides aminés"],
    description:
      "Le système complet en trois étapes conçu par Coslam Cosmetics pour un lissage organique haute brillance, sans fumée irritante ni agression de la fibre capillaire.",
    image: "/images/novaliss-trio.jpg",
    imageAlt:
      "Les trois flacons pompe 1 Litre du protocole Novaliss Cysteine Coslam Cosmetics en laboratoire",
    featured: true,
  },
  {
    id: "novaliss-step2-cysteine",
    line: "Novaliss",
    stepBadge: "Step 2",
    name: "Novaliss Cysteine Treatment",
    subtitle: "Lissage capillaire à base de Kératine, Protéines et Acides aminés",
    format: "Flacon Pompe 1 Litre (33.81 fl oz)",
    channels: ["pro", "particulier"],
    audienceLabel: "Salons & Particuliers",
    freeFrom: ["0% Formol", "0% Acide glyoxylique", "0% Parabène"],
    actives: ["Cystéine pure", "Protéines", "Kératine"],
    description:
      "Soin lissant thermo-actif à la cystéine qui discipline durablement les frisottis, hydrate la fibre en profondeur et apporte un fini soyeux effet miroir.",
    image: "/images/step2-cysteine-portrait.jpg",
    imageAlt:
      "Flacon 1 Litre Novaliss Cysteine Treatment Step 2 de Coslam Cosmetics posé sur le sable",
    featured: true,
  },
  {
    id: "coco-rice-duo",
    line: "Coco-Rice",
    stepBadge: "Routine Entretien",
    name: "Duo Réparateur Coco-Rice",
    subtitle: "Shampoing 0% Sulfate (400 ml) et Masque Nutritif Intense Coco-Rice",
    format: "Flacon 400 ml + Pot Masque",
    channels: ["particulier", "pro"],
    audienceLabel: "Entretien maison & Revente salon",
    freeFrom: ["0% Sulfate", "Sans sel agressif"],
    actives: ["Extrait de noix de coco", "Protéines de riz"],
    description:
      "La routine quotidienne pour cheveux secs, abîmés et cassants. Prolonge la tenue du lissage à la cystéine à la maison tout en redonnant souplesse et nutrition.",
    image: "/images/coco-rice-duo.jpg",
    imageAlt:
      "Shampoing 400 ml à bouchon doré et pot de masque nutritif Coco-Rice par Coslam Cosmetics",
    featured: true,
  },
  {
    id: "novaliss-step1-shampoing",
    line: "Novaliss",
    stepBadge: "Step 1",
    name: "Novaliss Shampoing Préparateur",
    subtitle: "Nettoyage profond et ouverture contrôlée des cuticules",
    format: "Flacon Pompe 1 Litre",
    channels: ["pro"],
    audienceLabel: "Usage professionnel en salon",
    freeFrom: ["0% Sulfate", "0% Parabène"],
    actives: ["Base lavante douce pH alcalin contrôlé"],
    description:
      "Élimine les résidus coiffants et prépare la fibre capillaire en ouvrant délicatement les écailles pour maximiser la pénétration du soin à la cystéine.",
    image: "/images/step1-shampoing.jpg",
    imageAlt: "Flacon pompe Novaliss Shampoing Préparateur Step 1 Coslam Cosmetics",
  },
  {
    id: "novaliss-step3-masque",
    line: "Novaliss",
    stepBadge: "Step 3",
    name: "Novaliss Masque Fixateur",
    subtitle: "Fermeture des écailles et protection longue durée du lissage",
    format: "Flacon Pompe 1 Litre",
    channels: ["pro"],
    audienceLabel: "Usage professionnel en salon",
    freeFrom: ["0% Sulfate", "0% Parabène"],
    actives: ["Agents scellants", "Complexe lipidique protecteur"],
    description:
      "Rétablit le pH physiologique du cheveu après le passage des plaques, referme les cuticules et verrouille l'hydratation pour prolonger la durée du lissage.",
    image: "/images/step3-masque.jpg",
    imageAlt: "Flacon pompe Novaliss Masque Fixateur Step 3 Coslam Cosmetics",
  },
  {
    id: "coco-rice-masque-pot",
    line: "Coco-Rice",
    name: "Masque Nutritif Coco-Rice",
    subtitle: "Soin profond reconstructeur pour cheveux secs, abîmés et cassants",
    format: "Pot généreux familial & salon",
    channels: ["particulier", "pro"],
    audienceLabel: "Particuliers & Bac salon",
    freeFrom: ["0% Sulfate"],
    actives: ["Lait de coco", "Acides aminés de riz"],
    description:
      "Texture riche et fondante qui répare les pointes fragilisées, facilite le démêlage instantané et préserve la douceur des cheveux lissés ou colorés.",
    image: "/images/coco-rice-masque.jpg",
    imageAlt: "Pot de masque capillaire Coco-Rice Coslam Cosmetics en laboratoire",
  },
];

export const PROTOCOL_STEPS: ProtocolStep[] = [
  {
    stepNumber: "STEP 1",
    bottleName: "Shampoing Préparateur",
    phaseTitle: "Purifier la fibre et ouvrir les cuticules",
    durationHint: "Double lavage préparatoire",
    actionSummary: "Nettoie en profondeur sans sulfate ni parabène",
    technicalDetail:
      "Débarrasse la chevelure des silicones, sébum et impuretés tout en soulevant délicatement les écailles pour accueillir les acides aminés du Step 2.",
    image: "/images/step1-shampoing.jpg",
    imageAlt: "Novaliss Step 1 Shampoing Préparateur",
  },
  {
    stepNumber: "STEP 2",
    bottleName: "Cysteine Treatment",
    phaseTitle: "Infuser la cystéine, les protéines et la kératine",
    durationHint: "Pose sur mèches + thermo-scellement",
    actionSummary: "0% Formol, 0% Acide glyoxylique, 0% Parabène",
    technicalDetail:
      "La synergie de cystéine bio-affinitive et de kératine assouplit la structure interne du cheveu sans dégagement irritant, pour une brillance miroir et un toucher naturel.",
    image: "/images/step2-cysteine-portrait.jpg",
    imageAlt: "Novaliss Step 2 Cysteine Treatment",
  },
  {
    stepNumber: "STEP 3",
    bottleName: "Masque Fixateur",
    phaseTitle: "Refermer les écailles et verrouiller la tenue",
    durationHint: "Finition rééquilibrante au bac",
    actionSummary: "Protège la durée du lissage et scelle l'hydratation",
    technicalDetail:
      "Stabilise la fibre capillaire, referme hermétiquement la cuticule et protège le résultat face à l'humidité pendant plusieurs mois.",
    image: "/images/step3-masque.jpg",
    imageAlt: "Novaliss Step 3 Masque Fixateur",
  },
];

export const WILAYAS_DZ: string[] = [
  "31 - Oran",
  "16 - Alger",
  "25 - Constantine",
  "19 - Sétif",
  "09 - Blida",
  "13 - Tlemcen",
  "23 - Annaba",
  "06 - Béjaïa",
  "15 - Tizi Ouzou",
  "27 - Mostaganem",
  "22 - Sidi Bel Abbès",
  "05 - Batna",
  "42 - Tipaza",
  "35 - Boumerdès",
  "02 - Chlef",
  "14 - Tiaret",
  "29 - Mascara",
  "46 - Aïn Témouchent",
  "48 - Relizane",
  "34 - Bordj Bou Arréridj",
  "18 - Jijel",
  "21 - Skikda",
  "07 - Biskra",
  "30 - Ouargla",
  "17 - Djelfa",
  "28 - M'Sila",
  "10 - Bouira",
  "26 - Médéa",
  "44 - Aïn Defla",
  "01 - Adrar",
  "03 - Laghouat",
  "04 - Oum El Bouaghi",
  "08 - Béchar",
  "11 - Tamanrasset",
  "12 - Tébessa",
  "20 - Saïda",
  "24 - Guelma",
  "32 - El Bayadh",
  "33 - Illizi",
  "36 - El Tarf",
  "37 - Tindouf",
  "38 - Tissemsilt",
  "39 - El Oued",
  "40 - Khenchela",
  "41 - Souk Ahras",
  "43 - Mila",
  "45 - Naâma",
  "47 - Ghardaïa",
  "49 - Timimoun",
  "50 - Bordj Badji Mokhtar",
  "51 - Ouled Djellal",
  "52 - Béni Abbès",
  "53 - In Salah",
  "54 - In Guezzam",
  "55 - Touggourt",
  "56 - Djanet",
  "57 - El M'Ghair",
  "58 - El Meniaa",
];

export function buildWhatsAppOrderUrl(params: {
  clientType: "Particulier" | "Salon / Professionnel";
  fullName: string;
  salonName?: string;
  wilaya: string;
  productName: string;
  quantity: string;
  notes?: string;
}): string {
  const lines = [
    `Bonjour Lamia, je souhaite commander / demander les tarifs Coslam Cosmetics :`,
    `- Profil : ${params.clientType}`,
    params.salonName && params.clientType === "Salon / Professionnel"
      ? `- Salon / Boutique : ${params.salonName}`
      : null,
    params.fullName ? `- Nom : ${params.fullName}` : null,
    `- Produit : ${params.productName}`,
    `- Quantité souhaitée : ${params.quantity}`,
    `- Wilaya : ${params.wilaya}`,
    params.notes ? `- Précision : ${params.notes}` : null,
  ].filter(Boolean);

  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
