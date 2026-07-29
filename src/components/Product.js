import React from 'react';
import { PropTypes } from 'prop-types';
import { Link } from 'react-router-dom';
import placeholder from '../img/placeholder.jpg';

export function Product(props) {
  const {
    images,
    title,
    price,
    id,
  } = props;

  const onImageError = (event) => {
    if (event.target.src !== placeholder) {
      // Стандартный паттерн подмены битой картинки плейсхолдером через onError.
      // eslint-disable-next-line no-param-reassign
      event.target.src = placeholder;
    }
  };

  return (
    <div className="col-4 d-flex mb-4">
      <div className="card catalog-item-card d-flex flex-column">
        
        {/* Добавили обертку сюда */}
        <div className="catalog-item-image-wrap">
          <img
            src={images[0]}
            className="card-img-top catalog-item-image"
            alt={title}
            onError={(event) => onImageError(event)}
          />
        </div>

        <div className="card-body d-flex flex-column">
          <p className="card-text" title={title}>{title}</p>
          <p className="card-text">
            {price}
            {' '}
            руб.
          </p>
          <Link to={`/catalog/${id}.html`} className="btn btn-outline-primary mt-auto">
            Заказать
          </Link>
        </div>
      </div>
    </div>
  );
}

Product.propTypes = {
  images: PropTypes.array,
  title: PropTypes.string,
  price: PropTypes.number,
  id: PropTypes.number,
};
