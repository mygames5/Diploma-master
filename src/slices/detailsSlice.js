/* eslint-disable no-param-reassign */
/* Redux Toolkit использует Immer под капотом: "мутация" state внутри
 * reducers на самом деле безопасно применяется как immutable-обновление. */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  product: {},
  error: null,
  notFound: false,
  loading: false,
  counter: 1,
  sizeSelected: '',
};

const detailsSlice = createSlice({
  name: 'details',
  initialState,
  reducers: {
    fetchProductRequest(state) {
      state.loading = true;
      state.error = null;
      state.notFound = false;
      state.counter = 1;
      state.sizeSelected = '';
    },
    fetchProductSuccess(state, action) {
      state.product = action.payload;
      state.loading = false;
      state.error = null;
      state.notFound = false;
    },
    fetchProductFailure: {
      // prepare-колбэк сохраняет прежнюю сигнатуру вызова:
      // fetchProductFailure(error, notFound = false)
      prepare(error, notFound = false) {
        return { payload: { error, notFound } };
      },
      reducer(state, action) {
        state.loading = false;
        state.error = action.payload.error;
        state.notFound = action.payload.notFound;
      },
    },
    changeCounter(state, action) {
      state.counter = action.payload;
    },
    selectSize(state, action) {
      state.sizeSelected = action.payload;
    },
  },
});

export const {
  fetchProductRequest,
  fetchProductSuccess,
  fetchProductFailure,
  changeCounter,
  selectSize,
} = detailsSlice.actions;

export default detailsSlice.reducer;
