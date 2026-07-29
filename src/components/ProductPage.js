import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Loader } from './Loader';
import { ErrorAlert } from './ErrorAlert';
import placeholder from '../img/placeholder.jpg';
import {
  fetchProductRequest,
  fetchProductSuccess,
  fetchProductFailure,
  changeCounter,
  selectSize,
} from '../slices/detailsSlice';
import { addToCart } from '../slices/cartSlice';

export const fetchProduct = async (id, dispatch) => {
  try {
    dispatch(fetchProductRequest());
    const response = await fetch(`${process.env.REACT_APP_API_ENDPOINT}/items/${id}`);
    if (response.status === 404) {
      dispatch(fetchProductFailure('Товар не найден', true));
      return;
    }
    if (!response.ok) {
      throw new Error(response.statusText);
    }
    const prod = await response.json();
    dispatch(fetchProductSuccess(prod));
  } catch (error) {
    dispatch(fetchProductFailure(error.message));
  }
};

export function ProductPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    product,
    error,
    notFound,
    loading,
    counter,
    sizeSelected,
  } = useSelector((state) => state.Details);
  const dispatch = useDispatch();

  useEffect(() => {
    fetchProduct(id, dispatch);
  }, [id, dispatch]);

  const counterUp = () => {
    if (counter < 10) {
      dispatch(changeCounter(counter + 1));
    } else {
      dispatch(changeCounter(10));
    }
  };

  const counterDown = () => {
    if (counter > 1) {
      dispatch(changeCounter(counter - 1));
    } else {
      dispatch(changeCounter(1));
    }
  };

  const onSelectSize = (size) => {
    dispatch(selectSize(size));
  };

  const item = {
    id: product.id,
    title: product.title,
    size: sizeSelected,
    count: counter,
    price: product.price,
  };

  const hasAvailableSizes = Boolean(
    product.sizes && product.sizes.some((o) => o.available ?? o.avalible ?? false),
  );

  const goToCart = () => {
    dispatch(addToCart(item));
    navigate('/cart.html');
  };

  const onImageError = (event) => {
    if (event.target.src !== placeholder) {
      // Стандартный паттерн подмены битой картинки плейсхолдером через onError.
      // eslint-disable-next-line no-param-reassign
      event.target.src = placeholder;
    }
  };

  if (notFound) {
    return (
      <section className="catalog-item text-center">
        <h2>Товар не найден</h2>
        <p>Возможно, он был удалён или ссылка устарела.</p>
        <Link to="/catalog.html" className="btn btn-outline-primary">Вернуться в каталог</Link>
      </section>
    );
  }

  if (error) {
    return <ErrorAlert onRetry={() => fetchProduct(id, dispatch)} />;
  }

  return (
    <section className="catalog-item">
      {(loading) ? <Loader /> : (
        <>
          <h2>{product.title}</h2>
          <div className="row">
            <div className="col-5">
              <img
                src={product.images ? product.images[0] : ''}
                className="img-fluid"
                alt={product.title}
                onError={(event) => onImageError(event)}
              />
            </div>
            <div className="col-7">
              <table className="table table-bordered">
                <tbody>
                  <tr>
                    <td>Артикул</td>
                    <td>{product.sku}</td>
                  </tr>
                  <tr>
                    <td>Производитель</td>
                    <td>{product.manufacturer}</td>
                  </tr>
                  <tr>
                    <td>Цвет</td>
                    <td>{product.color}</td>
                  </tr>
                  <tr>
                    <td>Материалы</td>
                    <td>{product.material}</td>
                  </tr>
                  <tr>
                    <td>Сезон</td>
                    <td>{product.season}</td>
                  </tr>
                  <tr>
                    <td>Повод</td>
                    <td>{product.reason}</td>
                  </tr>
                </tbody>
              </table>
              <div>
                <p>
                  Размеры в наличии:
                  {' '}
                  {product.sizes && product.sizes.length > 0 ? product.sizes.map((o) => {
                    // Проверяем доступность (поддерживаем оба варианта написания ключа на сервере)
                    const isAvailable = o.available ?? o.avalible ?? true;

                    return (
                      <span
                        key={o.size}
                        role={isAvailable ? "button" : undefined}
                        tabIndex={isAvailable ? 0 : -1}
                        className={`catalog-item-size ${sizeSelected === o.size ? 'selected' : ''} ${!isAvailable ? 'disabled text-muted' : ''}`}
                        onClick={() => {
                          if (isAvailable) {
                            onSelectSize(o.size);
                          }
                        }}
                        onKeyDown={(event) => {
                          if (isAvailable && (event.key === 'Enter' || event.key === ' ')) {
                            onSelectSize(o.size);
                          }
                        }}
                        style={!isAvailable ? { pointerEvents: 'none', opacity: 0.5, cursor: 'not-allowed' } : {}}
                      >
                        {o.size}
                      </span>
                    );
                  }) : <span className="text-muted">нет в наличии</span>}
                </p>
                {hasAvailableSizes && (
                <p>
                  Количество:
                  <span className="btn-group btn-group-sm pl-2">
                    <button
                      type="button"
                      onClick={counterDown}
                      disabled={counter === 1}
                      className="btn btn-secondary"
                    >
                      -
                    </button>
                    <span className="btn btn-outline-primary">{counter}</span>
                    <button
                      type="button"
                      onClick={counterUp}
                      disabled={counter === 10}
                      className="btn btn-secondary"
                    >
                      +
                    </button>
                  </span>
                </p>
              )}
            </div>

            {/* Выводим кнопку только если есть размеры */}
            {hasAvailableSizes && (
              <button
                type="button"
                onClick={goToCart}
                disabled={sizeSelected === ''}
                className={`btn btn-block btn-lg ${
                  sizeSelected === '' 
                    ? 'btn-outline-danger' 
                    : 'btn-danger'
                }`}
              >
                В корзину
              </button>
            )}
            
          </div>
        </div>
      </>
    )}
  </section>
);
}