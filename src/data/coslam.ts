export interface RetailProduct {
  id: string;
  badge: string;
  name: string;
  format: string;
  hairType: string;
  freeFrom: string[];
  description: string;
  image: string;
  imageAlt: string;
}

export interface ProProduct {
  id: string;
  badge: string;
  name: string;
  format: string;
  yieldNote: string;
  freeFrom: string[];
  description: string;
  image: string;
  imageAlt: string;
}

export const BRAND_INFO = {
  name: "Coslam Cosmetics",
  shortName: "COSLAM",
  subName: "COSMETICS",
  contactPerson: "Lamia",
  city: "Oran",
  originDetail: "Laboratoire & Marque Algérienne de Soins Capillaires, Sidi Chami, Oran",
  phoneDisplay: "0771 63 38 71",
  phoneE164: "+213771633871",
  whatsappNumber: "213771633871",
  deliveryScope: "Vente directe en ligne, livraison 58 wilayas",
};

/**
 * ESPACE PARTICULIERS (B2C) — Vente à l'unité, routine maison & livraison à domicile
 */
export const PARTICULIER_PRODUCTS: RetailProduct[] = [
  {
    id: "b2c-coco-rice-duo",
    badge: "Routine Maison Complète",
    name: "Duo Réparateur Coco-Rice",
    format: "Shampoing 400 ml + Pot Masque Nutritif",
    hairType: "Cheveux secs, abîmés, cassants ou lissés",
    freeFrom: ["0% Sulfate", "Sans sel décapant"],
    description:
      "Le pack idéal à la maison pour nourrir intensément les longueurs fragilisées et doubler la tenue d'un lissage sans décaper la fibre.",
    image: "/images/coco-rice-duo.jpg",
    imageAlt:
      "Duo Shampoing 400 ml à bouchon doré et Masque Nutritif Coco-Rice par Coslam Cosmetics",
  },
  {
    id: "b2c-coco-rice-shampoing",
    badge: "Usage Quotidien",
    name: "Shampoing Soin Coco-Rice",
    format: "Flacon 400 ml à bouchon doré",
    hairType: "Idéal entretien post-lissage",
    freeFrom: ["0% Sulfate", "Lavage doux"],
    description:
      "Nettoie en douceur au lait de coco et aux protéines de riz tout en préservant la kératine, la cystéine et l'hydratation naturelle du cheveu.",
    image: "/images/coco-rice-shampoing.jpg",
    imageAlt: "Flacon Shampoing Coco-Rice 400 ml 0% Sulfate Coslam Cosmetics",
  },
  {
    id: "b2c-coco-rice-masque",
    badge: "Nutrition Intense",
    name: "Masque Nutritif Coco-Rice",
    format: "Pot généreux familial",
    hairType: "Pointes fourchues & cheveux rebelles",
    freeFrom: ["0% Sulfate", "Démêlage immédiat"],
    description:
      "Crème riche au coco et acides aminés de riz qui répare la casse, assouplit les cheveux dès la première pose et redonne un toucher soyeux.",
    image: "/images/coco-rice-masque.jpg",
    imageAlt: "Pot de Masque Nutritif Coco-Rice Coslam Cosmetics",
  },
  {
    id: "b2c-novaliss-cysteine",
    badge: "Soin Lissant Organique",
    name: "Novaliss Cysteine Treatment",
    format: "Flacon 1 Litre longue durée",
    hairType: "Frisottis, volume & cheveux ternes",
    freeFrom: ["0% Formol", "0% Acide glyoxylique", "0% Parabène"],
    description:
      "Soin lissant à la cystéine, kératine et protéines pour obtenir une chevelure souple, disciplinée et brillante sans odeur ni fumée agressive.",
    image: "/images/step2-cysteine-portrait.jpg",
    imageAlt: "Flacon Novaliss Cysteine Treatment Coslam Cosmetics sur la plage",
  },
];

/**
 * ESPACE PROFESSIONNELS & SALONS (B2B) — Formats Cabine 1L, Coffrets Pro & Lots Revente
 */
export const PRO_PRODUCTS: ProProduct[] = [
  {
    id: "b2b-pack-novaliss-3x1l",
    badge: "Pack Cabine Salon",
    name: "Coffret Intégral Novaliss Cysteine (3 × 1L)",
    format: "3 Flacons Pompe Professionnels 1 Litre",
    yieldNote: "Environ 15 à 20 prestations complètes",
    freeFrom: ["0% Formol", "0% Acide glyoxylique", "Confort sans fumée"],
    description:
      "Le système complet pour salon de coiffure : Shampoing Préparateur + Soin Lissant Cystéine + Masque Fixateur acide pour une tenue longue durée.",
    image: "/images/novaliss-trio.jpg",
    imageAlt: "Les 3 flacons pompe 1 Litre du protocole professionnel Novaliss en laboratoire",
  },
  {
    id: "b2b-cysteine-1l",
    badge: "Réassort Cabine",
    name: "Novaliss Cysteine Treatment (Format Pro)",
    format: "Flacon Pompe 1 Litre (33.81 fl oz)",
    yieldNote: "Dosage précis à la pompe en salon",
    freeFrom: ["Cystéine + Kératine", "0% Formol", "0% Parabène"],
    description:
      "Recharge individuelle du traitement lissant thermo-actif principal pour les salons à fort volume de prestations lissage et soin botox.",
    image: "/images/step2-cysteine-portrait.jpg",
    imageAlt: "Flacon professionnel 1 Litre Novaliss Cysteine Treatment",
  },
  {
    id: "b2b-prep-fix-bac",
    badge: "Technique au Bac",
    name: "Shampoing Préparateur 1L & Masque Fixateur 1L",
    format: "Disponibles à l'unité ou en duo technique 2 × 1L",
    yieldNote: "Préparation cuticule & fermeture pH",
    freeFrom: ["0% Sulfate", "0% Parabène", "Usage professionnel"],
    description:
      "Les deux soins techniques complémentaires au bac : ouverture propre des écailles avant application et scellement protecteur après passage des plaques.",
    image: "/images/step1-shampoing.jpg",
    imageAlt: "Flacons techniques 1 Litre Shampoing Préparateur et Masque Fixateur Novaliss",
  },
  {
    id: "b2b-lot-revente-coco",
    badge: "Offre Revente Salon",
    name: "Pack Revente Cliente Coco-Rice (Lots de 6 ou 12)",
    format: "Lots de Duos Shampoing 400 ml + Masque",
    yieldNote: "Marge salon dédiée sur l'entretien maison",
    freeFrom: ["0% Sulfate", "Entretien post-lissage garanti"],
    description:
      "Permettez à vos clientes de repartir du salon avec la routine officielle sans sulfate qui protège votre travail de lissage pendant des mois.",
    image: "/images/coco-rice-duo.jpg",
    imageAlt: "Gamme Coco-Rice en présentation revente salon",
  },
];

export const ALL_ORDERABLE_OPTIONS: { label: string; group: "Particulier" | "Pro" }[] = [
  ...PARTICULIER_PRODUCTS.map((p) => ({
    label: `${p.name} (${p.format})`,
    group: "Particulier" as const,
  })),
  ...PRO_PRODUCTS.map((p) => ({
    label: `${p.name} (${p.format})`,
    group: "Pro" as const,
  })),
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
    params.clientType === "Salon / Professionnel"
      ? `Bonjour Lamia, demande professionnelle (Salon / Revendeur) pour Coslam Cosmetics :`
      : `Bonjour Lamia, je souhaite passer une commande particulier chez Coslam Cosmetics :`,
    `- Espace : ${params.clientType}`,
    params.salonName && params.clientType === "Salon / Professionnel"
      ? `- Salon / Boutique : ${params.salonName}`
      : null,
    params.fullName ? `- Nom : ${params.fullName}` : null,
    `- Produit : ${params.productName}`,
    `- Quantité : ${params.quantity}`,
    `- Wilaya de livraison : ${params.wilaya}`,
    params.notes ? `- Précision : ${params.notes}` : null,
  ].filter(Boolean);

  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
