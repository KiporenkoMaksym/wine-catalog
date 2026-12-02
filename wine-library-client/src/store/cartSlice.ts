import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Wine } from '../types/wine';

export interface CartItem {
  wine: Wine;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const STORAGE_KEY = 'wine_library_cart';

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

const initialState: CartState = {
  items: loadCartFromStorage(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Wine>) {
      const existing = state.items.find((item) => item.wine.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ wine: action.payload, quantity: 1 });
      }
      saveCartToStorage(state.items);
    },
    updateQuantity(state, action: PayloadAction<{ id: string; quantity: number }>) {
      const target = state.items.find((item) => item.wine.id === action.payload.id);
      if (target) {
        if (action.payload.quantity <= 0) {
          state.items = state.items.filter((item) => item.wine.id !== action.payload.id);
        } else {
          target.quantity = action.payload.quantity;
        }
        saveCartToStorage(state.items);
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.wine.id !== action.payload);
      saveCartToStorage(state.items);
    },
    clearCart(state) {
      state.items = [];
      saveCartToStorage(state.items);
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;