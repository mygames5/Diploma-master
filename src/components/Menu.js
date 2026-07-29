import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import logo from '../img/header-logo.png';
import {
  changeSearchField,
  startSearch,
  openSearch,
  closeSearch,
} from '../slices/searchSlice';

export function Menu() {
  const { search, isSearchOpen } = useSelector((state) => state.Search);
  const { items } = useSelector((state) => state.Cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const links = [
    { name: 'Главная', link: '/' },
    { name: 'Каталог', link: '/catalog.html' },
    { name: 'О магазине', link: '/about.html' },
    { name: 'Контакты', link: '/contacts.html' },
  ];

  const onSearch = (event) => {
    if (event) {
      event.preventDefault();
    }
    if (!isSearchOpen) {
      dispatch(openSearch());
    } else if (isSearchOpen) {
      if (search !== '') {
        dispatch(startSearch(search));
        navigate('/catalog.html');
      }
      dispatch(closeSearch());
    }
  };

  const onChange = (event) => {
    dispatch(changeSearchField(event.target.value));
  };

  return (
    <header className="container">
      <div className="row">
        <div className="col">
          <nav className="navbar navbar-expand-sm navbar-light bg-light">
            <Link to="/" className="navbar-brand">
              <img src={logo} alt="Bosa Noga" />
            </Link>
            <div className="collapse navbar-collapse" id="navbarMain">
              <ul className="navbar-nav mr-auto">
                {links.map((o) => (
                  <li key={o.name} className="nav-item">
                    <NavLink
                      to={o.link}
                      end
                      className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                    >
                      {o.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div>
                <div className="header-controls-pics">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label="Поиск"
                    onClick={onSearch}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        onSearch(event);
                      }
                    }}
                    className="header-controls-pic header-controls-search"
                  />
                  <Link to="/cart.html">
                    <div className="header-controls-pic header-controls-cart">
                      {(items.length) ? <div className="header-controls-cart-full">{items.length}</div> : null}
                      <div className="header-controls-cart-menu" />
                    </div>
                  </Link>
                </div>
                {isSearchOpen ? (
                  <form
                    className="header-controls-search-form form-inline"
                    onSubmit={(event) => onSearch(event)}
                  >
                    <input
                      onChange={onChange}
                      value={search}
                      className="form-control"
                      placeholder="Поиск"
                    />
                  </form>
                ) : null}
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
