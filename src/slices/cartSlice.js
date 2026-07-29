/* eslint-disable no-param-reassign */
/* Redux Toolkit использует Immer под капотом: "мутация" state внутри
 * reducers на самом деле безопасно применяется как immutable-обновление. */
import { createSlice } from '@reduxjs/toolkit';

const readStoredItems = () => {
  try {
    const stored = localStorage.getItem('items');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    // localStorage может быть недоступен (приватный режим, SSR и т.д.) —
    // в этом случае просто начинаем с пустой корзины.
    return [];
  }
};

const initialState = {
  owner: {
    phone: '',
    address: '',
  },
  agreement: false,
  items: readStoredItems(),
  loading: false,
  error: null,
  success: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    changeOrderDetails: {
      // prepare-колбэк сохраняет прежнюю сигнатуру вызова:
      // changeOrderDetails(phone, address, agreement)
      prepare(phone, address, agreement) {
        return { payload: { phone, address, agreement } };
      },
      reducer(state, action) {
        const { phone, address, agreement } = action.payload;
        state.owner.phone = phone;
        state.owner.address = address;
        state.agreement = agreement;
      },
    },
    sendOrderRequest(state) {
      state.loading = true;
    },
    sendOrderSuccess(state) {
      state.items = [];
      state.loading = false;
      state.error = null;
      state.success = true;
      state.owner = { phone: '', address: '' };
      state.agreement = false;
    },
    sendOrderFailure(state, action) {
      state.error = action.payload;
      state.loading = false;
    },
    addToCart(state, action) {
      const item = action.payload;
      const matchingSameSize = (o) => o.id === item.id && o.size === item.size;
      const existing = state.items.find(matchingSameSize);
      if (existing) {
        existing.count += item.count;
      } else {
        state.items.push(item);
      }
      state.success = false;
    },
    removeFromCart: {
      // prepare-колбэк сохраняет прежнюю сигнатуру вызова:
      // removeFromCart(id, size)
      prepare(id, size) {
        return { payload: { id, size } };
      },
      reducer(state, action) {
        const { id, size } = action.payload;
        state.items = state.items.filter((o) => !(o.id === id && o.size === size));
      },
    },
    updateCartPrices(state, action) {
      const updates = action.payload;
      state.items.forEach((o) => {
        const update = updates.find((u) => u.id === o.id);
        if (update) {
          // eslint-disable-next-line no-param-reassign
          o.price = update.price;
        }
      });
    },
  },
});

export const {
  changeOrderDetails,
  sendOrderRequest,
  sendOrderSuccess,
  sendOrderFailure,
  addToCart,
  removeFromCart,
  updateCartPrices,
} = cartSlice.actions;

export default cartSlice.reducer;
