export type PageRoute =
  | 'home'
  | 'catalog'
  | 'product-detail'
  | 'factory'
  | 'sourcing'
  | 'rfq';

export type ProductCategory = 'all' | 'cassia' | 'pepper' | 'anise-powder';

export interface TechSpecRow {
  criterion: string;
  commitment: string;
  standard: string;
  highlight?: 'primary' | 'secondary';
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface CoaLabReport {
  lotCode: string;
  labName: string;
  testDate: string;
  volatileOilResult: string;
  moistureResult: string;
  admixtureResult: string;
  microbiologyResult: string;
  coumarinOrPiperine: string;
  aflatoxinResult: string;
}

export interface ExportProduct {
  id: string;
  name: string;
  englishName: string;
  shortSubtitle: string;
  hsCode: string;
  category: Exclude<ProductCategory, 'all'>;
  origin: string;
  moq: string;
  fcl20Load: string;
  hc40Load: string;
  oilLabel: string;
  oilRange: string;
  oilTested: string;
  oilBarPercent: number;
  oilCompareNote: string;
  moistureLimit: string;
  moistureTested: string;
  moistureBarPercent: number;
  moistureNote: string;
  leadTime: string;
  port: string;
  certifications: string[];
  description: string;
  cardImage: string;
  cardAlt: string;
  gallery: ProductGalleryImage[];
  techSpecs: TechSpecRow[];
  packagingDetails: {
    cartonTitle: string;
    cartonDesc: string;
    bagTitle: string;
    bagDesc: string;
  };
  coaReport: CoaLabReport;
}

export interface RfqSubmission {
  id: string;
  submittedAt: string;
  contactName?: string;
  companyName: string;
  email: string;
  destinationPort: string;
  productName: string;
  incoterms: string;
  volume: string;
  packaging: string;
  notes?: string;
  requestSample: boolean;
}
