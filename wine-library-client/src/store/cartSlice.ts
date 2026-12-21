import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Wine } from '../types/wine';

export interface CartItem {
  wine: Wine;
  quantity: number;
  /** Сет, з якого додано позицію. Є тільки в позицій зі знижкою сету. */
  setId?: string;
  /** Ціна вина до знижки сету. */
  originalPrice?: number;
}

interface CartState {
  items: CartItem[];
}

const STORAGE_KEY = 'wine_library_cart';

/** Унікальний ідентифікатор рядка кошика: те саме вино зі знижкою сету і без неї це різні рядки. */
export const getLineId = (item: Pick<CartItem, 'wine' | 'setId'>): string =>
  `${item.wine.id}::${item.setId ?? ''}`;

const loadCartFromStorage = (): CartItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveCartToStorage = (items: CartItem[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

/**
 * Скасовує знижку сету: повертає повну ціну всім позиціям цього сету
 * і зливає рядки, які після цього стали однаковими.
 */
const releaseSet = (items: CartItem[], setId?: string): CartItem[] => {
  if (!setId) return items;

  const result: CartItem[] = [];
  for (const item of items) {
    const restored: CartItem =
      item.setId === setId
        ? {
            wine: { ...item.wine, price: item.originalPrice ?? item.wine.price },
            quantity: item.quantity,
          }
        : { ...item };

    const existing = result.find((r) => getLineId(r) === getLineId(restored));
    if (existing) {
      existing.quantity += restored.quantity;
    } else {
      result.push(restored);
    }
  }
  return result;
};

const initialState: CartState = {
  items: loadCartFromStorage(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Wine>) {
      // Звичайне додавання зливається тільки з рядком без знижки сету
      const existing = state.items.find(
        (item) => item.wine.id === action.payload.id && !item.setId
      );
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ wine: action.payload, quantity: 1 });
      }
      saveCartToStorage(state.items);
    },

    addSetToCart(
      state,
      action: PayloadAction<{ setId: string; discountPercent: number; wines: Wine[] }>
    ) {
      const { setId, discountPercent, wines } = action.payload;

      wines.forEach((wine) => {
        const existing = state.items.find(
          (item) => item.wine.id === wine.id && item.setId === setId
        );
        if (existing) {
          existing.quantity += 1;
        } else {
          state.items.push({
            wine: {
              ...wine,
              price: Math.round(wine.price * (1 - discountPercent / 100)),
            },
            quantity: 1,
            setId,
            originalPrice: wine.price,
          });
        }
      });
      saveCartToStorage(state.items);
    },

    updateQuantity(state, action: PayloadAction<{ lineId: string; quantity: number }>) {
      const target = state.items.find((item) => getLineId(item) === action.payload.lineId);
      if (!target) return;

      const { setId } = target;

      if (action.payload.quantity <= 0) {
        state.items = state.items.filter((item) => getLineId(item) !== action.payload.lineId);
      } else {
        target.quantity = action.payload.quantity;
      }

      // Зміна позиції сету ламає сет: знижка зникає
      state.items = releaseSet(state.items, setId);
      saveCartToStorage(state.items);
    },

    removeFromCart(state, action: PayloadAction<string>) {
      const removed = state.items.find((item) => getLineId(item) === action.payload);
      state.items = state.items.filter((item) => getLineId(item) !== action.payload);

      // Видалення позиції сету ламає сет: знижка зникає
      state.items = releaseSet(state.items, removed?.setId);
      saveCartToStorage(state.items);
    },

    clearCart(state) {
      state.items = [];
      saveCartToStorage(state.items);
    },
  },
});

export const { addToCart, addSetToCart, updateQuantity, removeFromCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;