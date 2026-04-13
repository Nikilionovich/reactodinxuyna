import React, { useState, useEffect } from 'react';

const MOCK_DATA = {
  names: [{ val: 'Смартфон XYZ' }, { val: 'Ноутбук ProMax' }, { val: 'Наушники Bass' }],
  stock: [{ val: 2 }, { val: 5 }, { val: 12 }, { val: 0 }],
  ratings: [{ val: 4.2 }, { val: 4.7 }, { val: 4.9 }],
  reviews: [{ val: 45 }, { val: 128 }, { val: 3050 }],
  delivery: [{ val: 'Завтра' }, { val: '15 апреля' }, { val: '20 апреля' }]
};

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)].val;

export const OzonProductCard = (initialData) => {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (initialData) {
      setProduct(initialData);
    } else {
      const originalPrice = Math.floor(Math.random() * 9000) + 1000;
      const discountPercent = Math.floor(Math.random() * 40) + 5;
      setProduct({
        name: getRandom(MOCK_DATA.names),
        originalPrice,
        discountPercent,
        stock: getRandom(MOCK_DATA.stock),
        rating: getRandom(MOCK_DATA.ratings),
        reviews: getRandom(MOCK_DATA.reviews),
        deliveryDate: getRandom(MOCK_DATA.delivery)
      });
    }
  }, [initialData]);

  if (!product) return <p>Загрузка...</p>;

  const finalPrice = Math.round(product.originalPrice * (1 - product.discountPercent / 100));

  return (
    <div className="ozon-card">
      <h4 className="ozon-title">{product.name}</h4>
      <div className="ozon-price-block">
        <span className="ozon-final-price">{finalPrice} ₽</span>
        <div className="ozon-discount-block">
          <span className="ozon-original-price">{product.originalPrice} ₽</span>
          <span className="ozon-discount">-{product.discountPercent}%</span>
        </div>
      </div>
      <div className="ozon-details">
        <p>📦 Осталось: <b>{product.stock} шт</b></p>
        <p>⭐ Рейтинг: <b>{product.rating}</b> ({product.reviews} отзывов)</p>
        <p>🚚 Доставка: <b>{product.deliveryDate}</b></p>
      </div>
    </div>
  );
};