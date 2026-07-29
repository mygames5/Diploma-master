import { configureStore } from '@reduxjs/toolkit';
import CatalogReducer from '../slices/catalogSlice';
import SalesReducer from '../slices/salesSlice';
import DetailsReducer from '../slices/detailsSlice';
import SearchReducer from '../slices/searchSlice';
import CartReducer from '../slices/cartSlice';

const store = configureStore({
  reducer: {
    Catalog: CatalogReducer,
    Sales: SalesReducer,
    Details: DetailsReducer,
    Search: SearchReducer,
    Cart: CartReducer,
  },
});

export default store;
