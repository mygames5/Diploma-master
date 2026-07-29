import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import store from './store';
import App from './App';

test('renders the shop header navigation', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>,
  );
  const header = screen.getByRole('banner');
  const catalogLink = within(header).getByText(/Каталог/i);
  expect(catalogLink).toBeInTheDocument();
});
