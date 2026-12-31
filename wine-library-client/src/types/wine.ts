export type WineType = 'red' | 'white' | 'rose' | 'sparkling';
export type Sweetness = 'dry' | 'semi-dry' | 'semi-sweet' | 'sweet';
export type OccasionTag = 'gift' | 'dinner' | 'holiday' | 'for_self';
export type MoodTag = 'festive' | 'cozy' | 'romantic' | 'energetic';
export type PriceTier = 'below_average' | 'average' | 'premium';
export type SortOption = 'price_asc' | 'price_desc';

export interface Wine {
  id: string;
  name: string;
  winery: string;
  year: number;
  country: string;
  region: string;
  type: WineType;
  sweetness: Sweetness;
  abv: number;
  volume: number;
  price: number;
  priceTier: PriceTier;
  reviewsCount: number;
  inStock: boolean;
  isBestseller?: boolean;
  imageUrl: string;
  description: string;
  sommelierNote: string;
  occasionTags: OccasionTag[];
  moodTags: MoodTag[];
  flavorProfile: string[];
  foodPairing: string[];
}

export interface WineFilterParams {
  occasion?: OccasionTag;
  mood?: MoodTag;
  priceTier?: PriceTier;
  type?: WineType;
  sweetness?: Sweetness;
  search?: string;
  sort?: SortOption;
  page?: number;
  limit?: number;
}

export interface WinesResponse {
  items: Wine[];
  total: number;
  page: number;
  totalPages: number;
}

export interface OrderPayload {
  customerName: string;
  phone: string;
  deliveryAddress: string;
  comment?: string;
  giftWrap: 'none' | 'kraft' | 'wood';
  items: {
    wineId: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
}

export interface OrderResponse {
  order: {
    id: string;
  };
  checkout_url: string | null;
  message: string;
}