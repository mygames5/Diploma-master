import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Loader } from './Loader';
import { ErrorAlert } from './ErrorAlert';
import {
  changeOrderDetails,
  sendOrderRequest,
  sendOrderSuccess,
  sendOrderFailure,
  removeFromCart,
  updateCartPrices,
} from '../slices/cartSlice';

export function Cart() {
  const {
    owner: { phone, address },
    agreement,
    loading,
    error,
    success,
    items,
  } = useSelector((state) => state.Cart);
  const dispatch = useDispatch();
  const [priceChanges, setPriceChanges] = useState([]);

  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items));
  }, [items]);

  // Профи-момент: цена могла измениться с момента добавления в корзину.
  // Перепроверяем актуальные цены у сервера один раз при заходе в корзину
  // и, если что-то изменилось, обновляем стоимость и явно сообщаем об этом.
  useEffect(() => {
    const uniqueIds = [...new Set(items.map((o) => o.id))];
    let cancelled = false;
    if (uniqueIds.length > 0) {
      (async () => {
        try {
          const results = await Promise.all(uniqueIds.map(async (itemId) => {
            const response = await fetch(`${process.env.REACT_APP_API_ENDPOINT}/items/${itemId}`);
            if (!response.ok) {
              return null;
            }
            const fresh = await response.json();
            return { id: itemId, price: fresh.price, title: fresh.title };
          }));
          if (cancelled) {
            return;
          }
          const validResults = results.filter(Boolean);
          const changed = items
            .map((o) => {
              const fresh = validResults.find((r) => r.id === o.id);
              return (fresh && fresh.price !== o.price)
                ? {
                  id: o.id, title: o.title, oldPrice: o.price, price: fresh.price,
                }
                : null;
            })
            .filter(Boolean);
          if (changed.length) {
            dispatch(updateCartPrices(changed));
            setPriceChanges(changed);
          }
        } catch (err) {
          // Если проверка цены не удалась (нет сети и т.д.) — просто пропускаем её,
          // это не должно мешать оформлению заказа по уже известной цене.
        }
      })();
    }
    return () => { cancelled = true; };
    // Проверяем цены один раз при заходе в корзину, а не при каждом изменении items.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChangePhone = (event) => {
    dispatch(changeOrderDetails(event.target.value, address, agreement));
  };
  const onChangeAddress = (event) => {
    dispatch(changeOrderDetails(phone, event.target.value, agreement));
  };
  const onChangeAgreement = (event) => {
    dispatch(changeOrderDetails(phone, address, event.target.checked));
  };

  const orderModel = {
    owner: { phone, address },
    items: items.map((i) => {
      const { title, size, ...orderItem } = i;
      return orderItem;
    }),
  };

  const sendOrder = async () => {
    try {
      dispatch(sendOrderRequest());
      const response = await fetch(`${process.env.REACT_APP_API_ENDPOINT}/order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderModel),
      });
      if (!response.ok) {
        throw new Error(response.statusText);
      }
      // Успех: чистим состояние корзины (редьюсер выставит items в []),
      // а эффект выше синхронизирует это в localStorage.
      dispatch(sendOrderSuccess());
    } catch (err) {
      // Ошибка: ничего не чистим — товары и localStorage остаются как были,
      // чтобы пользователь мог повторить попытку.
      dispatch(sendOrderFailure(err.message));
    }
  };

  const onSubmitOrder = (event) => {
    event.preventDefault();
    sendOrder();
  };

  const onRemove = (id, size) => {
    dispatch(removeFromCart(id, size));
  };

  return (
    <>
      {priceChanges.length ? (
        <div className="alert alert-warning">
          <p>Цена на некоторые товары изменилась с момента добавления в корзину:</p>
          <ul className="mb-0">
            {priceChanges.map((c) => (
              <li key={c.id}>
                {c.title}
                {': '}
                {c.oldPrice}
                {' → '}
                {c.price}
                {' руб.'}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <section className="cart">
        <h2 className="text-center">Корзина</h2>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Название</th>
              <th scope="col">Размер</th>
              <th scope="col">Кол-во</th>
              <th scope="col">Стоимость</th>
              <th scope="col">Итого</th>
              <th scope="col">Действия</th>
            </tr>
          </thead>
          <tbody>
            {items.map((o, index) => (
              <tr key={`${o.id}-${o.size}`}>
                <th scope="row">{index + 1}</th>
                <td><Link to={`/catalog/${o.id}.html`}>{o.title}</Link></td>
                <td>{o.size}</td>
                <td>{o.count}</td>
                <td>
                  {o.price}
                  {' '}
                  руб.
                </td>
                <td>
                  {Number(o.count) * Number(o.price)}
                  {' '}
                  руб.
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => onRemove(o.id, o.size)}
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            ))}
            <tr>
              <td colSpan="5" className="text-right">Общая стоимость</td>
              {(items.length) ? (
                <td>
                  {items.map((o) => Number(o.count) * Number(o.price))
                    .reduce((total, o) => total + o)}
                  {' '}
                  руб
                </td>
              ) : null}
            </tr>
          </tbody>
        </table>
      </section>
      {(success) ? (
        <div className="alert alert-success">
          <p>Ваш заказ успешно оформлен!</p>
        </div>
      ) : (
        <section className="order">
          <h2 className="text-center">Оформить заказ</h2>
          {(loading) ? <Loader />
            : (
              <div className="card" style={{ maxWidth: '30rem', margin: '0 auto' }}>
                {(error) ? <ErrorAlert onRetry={(event) => onSubmitOrder(event)} /> : null }
                <form className="card-body" onSubmit={(event) => onSubmitOrder(event)}>
                  <div className="form-group">
                    {/* htmlFor/id корректно связывают label с input; eslint-plugin-jsx-a11y
                        здесь не распознаёт связь через соседний (не вложенный) элемент */}
                    {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                    <label htmlFor="phone">Телефон</label>
                    <input
                      className="form-control"
                      name="phone"
                      id="phone"
                      placeholder="Ваш телефон"
                      value={phone}
                      onChange={(event) => onChangePhone(event)}
                    />
                  </div>
                  <div className="form-group">
                    {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                    <label htmlFor="address">Адрес доставки</label>
                    <input
                      className="form-control"
                      name="address"
                      id="address"
                      placeholder="Адрес доставки"
                      value={address}
                      onChange={(event) => onChangeAddress(event)}
                    />
                  </div>
                  <div className="form-group form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="agreement"
                      onChange={(event) => onChangeAgreement(event)}
                      checked={agreement}
                    />
                    {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                    <label className="form-check-label" htmlFor="agreement">Согласен с правилами доставки</label>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-outline-secondary"
                    disabled={!agreement}
                  >
                    Оформить
                  </button>
                </form>
              </div>
            )}
        </section>
      )}
    </>
  );
}
