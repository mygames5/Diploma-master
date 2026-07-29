/* eslint-disable no-param-reassign */
/* Redux Toolkit использует Immer под капотом: "мутация" state внутри
 * reducers на самом деле безопасно применяется как immutable-обновление. */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  categories: [],
  categoriesError: null,
  products: [],
  category: 0,
  error: null,
  loading: false,
  noMore: false,
  moreProductsError: null,
  moreProductsLoading: false,
};

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {
    fetchCategoriesRequest(state) {
      state.categoriesError = null;
    },
    fetchCategoriesSuccess(state, action) {
      state.categories = action.payload;
      state.categoriesError = null;
    },
    fetchCategoriesFailure(state, action) {
      state.categoriesError = action.payload;
    },
    selectCategory(state, action) {
      state.category = action.payload;
      state.error = null;
    },
    fetchProductsRequest(state) {
      state.products = [];
      state.loading = true;
      state.error = null;
    },
    fetchProductsSuccess(state, action) {
      state.products = action.payload;
      state.loading = false;
      state.error = null;
    },
    fetchProductsFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    fetchMoreProductsRequest(state) {
      state.moreProductsLoading = true;
      state.moreProductsError = null;
    },
    fetchMoreProductsSuccess(state, action) {
      state.products.push(...action.payload);
      state.moreProductsLoading = false;
      state.moreProductsError = null;
    },
    fetchMoreProductsFailure(state, action) {
      state.moreProductsLoading = false;
      state.moreProductsError = action.payload;
    },
    setNoMore(state, action) {
      state.noMore = action.payload;
    },
  },
});

export const {
  fetchCategoriesRequest,
  fetchCategoriesSuccess,
  fetchCategoriesFailure,
  selectCategory,
  fetchProductsRequest,
  fetchProductsSuccess,
  fetchProductsFailure,
  fetchMoreProductsRequest,
  fetchMoreProductsSuccess,
  fetchMoreProductsFailure,
  setNoMore,
} = catalogSlice.actions;

export default catalogSlice.reducer;
