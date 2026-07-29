import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import CatalogReducer from '../../slices/catalogSlice';
import SalesReducer from '../../slices/salesSlice';
import DetailsReducer from '../../slices/detailsSlice';
import SearchReducer from '../../slices/searchSlice';
import CartReducer from '../../slices/cartSlice';
import { Products } from '../Products';

const products = [
  {
    id: 20,
    title: 'Кроссовки как у Pharrell Williams — очень длинное название модели',
    price: 162000,
    images: ['http://example.com/a.jpg'],
  },
  { id: 21, title: 'Туфли принцессы', price: 3000, images: ['http://example.com/b.jpg'] },
  { id: 22, title: 'Туфли с окошечками', price: 4000, images: ['http://example.com/c.jpg'] },
];

test('Product/Products: карточка фиксированного размера с любой длиной названия', () => {
  const store = configureStore({
    reducer: {
      Catalog: CatalogReducer,
      Sales: SalesReducer,
      Details: DetailsReducer,
      Search: SearchReducer,
      Cart: CartReducer,
    },
  });

  const { container } = render(
    <Provider store={store}>
      <MemoryRouter>
        <Products products={products} />
      </MemoryRouter>
    </Provider>,
  );

  const cards = container.querySelectorAll('.catalog-item-card');
  expect(cards.length).toBe(3);
  cards.forEach((card) => {
    expect(card.querySelector('.catalog-item-image')).not.toBeNull();
    expect(card.querySelector('.card-text')).not.toBeNull();
    expect(card.querySelector('.btn')).not.toBeNull();
  });

  // Заголовок с длинным названием должен иметь атрибут title (тултип) для читаемости.
  const longTitleCard = [...cards].find((c) => c.textContent.includes('Pharrell'));
  expect(longTitleCard.querySelector('.card-text').getAttribute('title')).toContain('Pharrell');
});
