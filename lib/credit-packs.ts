export interface CreditPack {
  id: "starter" | "business" | "studio";
  name: string;
  priceUsd: number;
  amountCents: number;
  credits: number;
  perExportLabel: string;
  badge?: string;
  features: string[];
}

export const CREDIT_PACKS: CreditPack[] = [
  {
    id: "starter",
    name: "Starter Pack",
    priceUsd: 19,
    amountCents: 1900,
    credits: 15,
    perExportLabel: "$1.27 / clean seal",
    features: [
      "15 clean seal credits that never expire",
      "300 DPI & 600 DPI unwatermarked transparent PNG",
      "Crisp Vector SVG, Print PDF & Direct PDF Stamping",
      "7-Day 100% Money-Back Guarantee · Zero Subscription",
    ],
  },
  {
    id: "business",
    name: "Business Pack",
    priceUsd: 39,
    amountCents: 3900,
    credits: 60,
    perExportLabel: "$0.65 / clean seal",
    badge: "Most Popular",
    features: [
      "60 clean seal credits that never expire",
      "Full commercial rights for contracts & invoices",
      "Custom logo / emblem upload + 600 DPI laser SVG",
      "Direct contract PDF stamping + cloud archive",
    ],
  },
  {
    id: "studio",
    name: "Studio Pack",
    priceUsd: 79,
    amountCents: 7900,
    credits: 250,
    perExportLabel: "$0.32 / clean seal",
    badge: "Best Value",
    features: [
      "250 clean seal credits that never expire",
      "Built for agencies, notaries, law firms & print shops",
      "Unlimited cloud seal revisions & team archive",
      "Direct 600 DPI laser-engraving vector SVG",
    ],
  },
];

export function getPackById(packId: string): CreditPack | undefined {
  return CREDIT_PACKS.find((p) => p.id === packId);
}
