/* eslint-disable no-param-reassign */
/* Redux Toolkit использует Immer под капотом: "мутация" state внутри
 * reducers на самом деле безопасно применяется как immutable-обновление. */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  search: '',
  isSearchOpen: false,
  searchWord: '',
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    changeSearchField(state, action) {
      state.search = action.payload;
    },
    startSearch(state, action) {
      state.searchWord = action.payload;
    },
    openSearch(state) {
      state.isSearchOpen = true;
    },
    closeSearch(state) {
      state.isSearchOpen = false;
    },
  },
});

export const {
  changeSearchField,
  startSearch,
  openSearch,
  closeSearch,
} = searchSlice.actions;

export default searchSlice.reducer;
