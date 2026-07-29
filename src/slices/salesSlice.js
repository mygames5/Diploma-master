/* eslint-disable no-param-reassign */
/* Redux Toolkit использует Immer под капотом: "мутация" state внутри
 * reducers на самом деле безопасно применяется как immutable-обновление. */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sales: [],
  error: null,
  loading: false,
};

const salesSlice = createSlice({
  name: 'sales',
  initialState,
  reducers: {
    fetchSalesRequest(state) {
      state.loading = true;
      state.error = null;
    },
    fetchSalesSuccess(state, action) {
      state.sales = action.payload;
      state.loading = false;
      state.error = null;
    },
    fetchSalesFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchSalesRequest,
  fetchSalesSuccess,
  fetchSalesFailure,
} = salesSlice.actions;

export default salesSlice.reducer;
