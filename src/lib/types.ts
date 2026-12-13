export type Locale = 'ka' | 'en' | 'ru';

export interface LocalizedText {
  ka: string;
  en: string;
  ru: string;
}

export type AvailabilityStatus = 'in_stock' | 'made_to_order' | 'out_of_stock';

export type CategorySlug = 'sofas' | 'other';

export interface Category {
  id: string;
  slug: CategorySlug | string;
  name: LocalizedText;
  description: LocalizedText;
  cardDescription?: LocalizedText;
  image: string;
  sortOrder: number;
}

export interface Product {
  id: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  category: CategorySlug | string;
  images: string[];
  dimensions: string;
  fabrics: LocalizedText[];
  colors: {
    name: LocalizedText;
    hex: string;
  }[];
  availability: AvailabilityStatus;
  featured: boolean;
  bestseller: boolean;
  createdAt: string;
  updatedAt: string;
}


export interface HomepageContent {
  announcement: LocalizedText;
  heroEyebrow: LocalizedText;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  heroImage: string;
  storyEyebrow: LocalizedText;
  storyTitle: LocalizedText;
  storyBody: LocalizedText;
  storyImage: string;
  deliveryTbilisi: LocalizedText;
  deliveryRegions: LocalizedText;
  showroomAddress: LocalizedText;
  updatedAt: string;
}

export interface StoreData {
  categories: Category[];
  products: Product[];
  homepage: HomepageContent;
}
