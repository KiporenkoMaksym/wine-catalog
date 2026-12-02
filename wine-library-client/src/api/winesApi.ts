import { MOCK_WINES } from '../mocks/wines.mock';
import type {
  OrderPayload,
  OrderResponse,
  Wine,
  WineFilterParams,
  WinesResponse,
} from '../types/wine';

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const winesApi = {
  async getWines(params: WineFilterParams = {}): Promise<WinesResponse> {
    if (!USE_MOCKS) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          searchParams.append(key, String(value));
        }
      });

      const response = await fetch(`${API_URL}/wines?${searchParams.toString()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch wines');
      }
      return response.json();
    }

    await delay(200);
    let filtered = [...MOCK_WINES];

    if (params.occasion) {
      filtered = filtered.filter((w) => w.occasionTags.includes(params.occasion!));
    }
    if (params.mood) {
      filtered = filtered.filter((w) => w.moodTags.includes(params.mood!));
    }
    if (params.priceTier) {
      filtered = filtered.filter((w) => w.priceTier === params.priceTier);
    }
    if (params.type) {
      filtered = filtered.filter((w) => w.type === params.type);
    }
    if (params.sweetness) {
      filtered = filtered.filter((w) => w.sweetness === params.sweetness);
    }
    if (params.search) {
      const q = params.search.toLowerCase().trim();
      filtered = filtered.filter(
        (w) =>
          w.name.toLowerCase().includes(q) ||
          w.country.toLowerCase().includes(q) ||
          w.winery.toLowerCase().includes(q)
      );
    }

    if (params.sort === 'price_asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (params.sort === 'price_desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (params.sort === 'rating_desc') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    const page = params.page || 1;
    const limit = params.limit || 12;
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const startIndex = (page - 1) * limit;
    const items = filtered.slice(startIndex, startIndex + limit);

    return { items, total, page, totalPages };
  },

  async getWineById(id: string): Promise<Wine> {
    if (!USE_MOCKS) {
      const response = await fetch(`${API_URL}/wines/${id}`);
      if (!response.ok) throw new Error('Wine not found');
      return response.json();
    }

    await delay(150);
    const found = MOCK_WINES.find((w) => w.id === id);
    if (!found) throw new Error('Wine not found');
    return found;
  },

  async createOrder(payload: OrderPayload): Promise<OrderResponse> {
    if (!USE_MOCKS) {
      const response = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error('Failed to create order');
      return response.json();
    }

    await delay(350);
    return {
      orderId: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'created',
      createdAt: new Date().toISOString(),
    };
  },
};