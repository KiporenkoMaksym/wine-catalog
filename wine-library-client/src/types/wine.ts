export type WineType = 'red' | 'white' | 'rose' | 'sparkling';
export type Sweetness = 'dry' | 'semi-dry' | 'semi-sweet' | 'sweet';
export type OccasionTag = 'gift' | 'dinner' | 'holiday' | 'self';
export type MoodTag = 'festive' | 'cozy' | 'romantic' | 'energetic';
export type PriceTier = 'below_average' | 'average' | 'premium';
export type SortOption = 'popular' | 'price_asc' | 'price_desc' | 'rating_desc';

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
  rating: number;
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
  items: { wineId: string; quantity: number; price: number }[];
  totalAmount: number;
}

export interface OrderResponse {
  orderId: string;
  status: 'created';
  createdAt: string;
}