export type DocSlotId = 'lc' | 'invoice' | 'packing' | 'exp' | 'bond';

export interface DocSlotMeta {
  id: DocSlotId;
  titleEn: string;
  titleBn: string;
  refSample: string;
  hintEn: string;
  hintBn: string;
}

export const DOC_SLOTS: DocSlotMeta[] = [
  {
    id: 'lc',
    titleEn: '1. Letter of Credit (LC — MT700)',
    titleBn: '১. লেটার অব ক্রেডিট (LC — MT700)',
    refSample: '#0987/26',
    hintEn: 'Fields 40A, 45A, 39A, 32B, Port of Loading',
    hintBn: 'ফিল্ড 40A, 45A, 39A, 32B ও পোর্ট অব লোডিং',
  },
  {
    id: 'invoice',
    titleEn: '2. Commercial Invoice',
    titleBn: '২. কমার্শিয়াল ইনভয়েস',
    refSample: '#A-0142',
    hintEn: 'Exporter, Buyer, Goods, HS Code, Total FOB',
    hintBn: 'রপ্তানিকারক, ক্রেতা, পণ্যের বিবরণ, HS কোড, FOB মূল্য',
  },
  {
    id: 'packing',
    titleEn: '3. Packing List',
    titleBn: '৩. প্যাকিং লিস্ট',
    refSample: 'PL-A-0142',
    hintEn: 'Shipment ID, Cartons, Gross / Net Weight',
    hintBn: 'শিপমেন্ট আইডি, কার্টন সংখ্যা, গ্রস ও নেট ওজন',
  },
  {
    id: 'exp',
    titleEn: '4. Export Permit (EXP)',
    titleBn: '৪. এক্সপোর্ট পারমিট (EXP)',
    refSample: 'EXP-2026-1142',
    hintEn: 'Permit No., Declared HS Code, Declared Value',
    hintBn: 'পারমিট নম্বর, ঘোষিত HS কোড ও মূল্য',
  },
  {
    id: 'bond',
    titleEn: '5. Bond Licence Copy',
    titleBn: '৫. বন্ড লাইসেন্স কপি',
    refSample: '#BL-4419',
    hintEn: 'Licence Ref & Authorized 4-Digit HS Headings',
    hintBn: 'লাইসেন্স নম্বর ও অনুমোদিত ৪-অঙ্কের HS হেডিং',
  },
];

export interface TariffCandidate {
  code: string;
  chapter: string;
  description: string;
  matchNote: string;
  recommended?: boolean;
}

export const TARIFF_CANDIDATES: TariffCandidate[] = [
  {
    code: '6105.10',
    chapter: 'Ch. 61 (Knitted)',
    description: "Men's or boys' shirts, knitted or crocheted — Of cotton",
    matchNote: 'Exact match: 100% Cotton Knit Polo',
    recommended: true,
  },
  {
    code: '6105.20',
    chapter: 'Ch. 61 (Knitted)',
    description: "Men's or boys' shirts, knitted or crocheted — Of man-made fibres",
    matchNote: 'Fibre mismatch (not man-made)',
  },
  {
    code: '6205.20',
    chapter: 'Ch. 62 (Woven)',
    description: "Men's or boys' shirts (woven, not knitted) — Of cotton",
    matchNote: 'Currently declared — wrong chapter (woven vs. knit)',
  },
];

export const SEED_SHIPMENT = {
  shipmentId: 'A-0142',
  exporter: 'Sample Garment Exporter',
  buyer: 'Sample European Buyer',
  goods: "Men's 100% Cotton Knit Polo",
  quantity: '4,800 pcs · 160 cartons',
  weight: '1,420 kg gross / 1,280 kg net',
  lc: {
    ref: '#0987/26',
    field40A: 'Irrevocable Documentary Credit',
    field45A: "Men's 100% Cotton Knit Polo Shirts, 4,800 pcs",
    portOfLoading: 'Chattogram, Bangladesh',
    tolerance: '0% / 0%',
    maxAmount: 48000,
  },
  invoice: {
    ref: '#A-0142',
    declaredHs: '6205.20',
    correctedHs: '6105.10',
    declaredFob: 48250,
    correctedFob: 48000,
  },
  exp: {
    ref: 'EXP-2026-1142',
    declaredHs: '6205.20',
    correctedHs: '6105.10',
    declaredValue: 48250,
    correctedValue: 48000,
  },
  bond: {
    ref: '#BL-4419',
    authorizedHeadings: ['6105', '6109', '6110'],
  },
  risk: {
    totalBdt: 45000,
    bankFeeBdt: 15000,
    customsExposureBdt: 30000,
  },
};
