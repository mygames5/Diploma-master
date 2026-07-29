import React from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Main } from './components/Main';
import { Catalog } from './components/Catalog';
import { Search } from './components/Search';
import { ProductPage } from './components/ProductPage';
import { About } from './components/About';
import { Contacts } from './components/Contacts';
import { Cart } from './components/Cart';
import { Menu } from './components/Menu';
import { Footer } from './components/Footer';
import { Layout } from './components/Layout';
import { NotFound } from './components/NotFound';

function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Menu />
      <Layout>
        <Routes>
          <Route path="/" element={<Main />} />
          <Route
            path="/catalog.html"
            element={(
              <Catalog withSearch>
                <Search />
              </Catalog>
            )}
          />
          <Route path="/catalog/:id.html" element={<ProductPage />} />
          <Route path="/about.html" element={<About />} />
          <Route path="/contacts.html" element={<Contacts />} />
          <Route path="/cart.html" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
      <Footer />
    </Router>
  );
}

export default App;
