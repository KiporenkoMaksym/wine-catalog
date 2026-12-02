import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Sparkles, Star, Utensils } from 'lucide-react';
import { winesApi } from '../../api/winesApi';
import { addToCart } from '../../store/cartSlice';
import { useAppDispatch } from '../../store/hooks';
import { Wine } from '../../types/wine';
import './WineDetailsPage.scss';

const TYPE_LABELS: Record<Wine['type'], string> = {
  red: 'Червоне',
  white: 'Біле',
  rose: 'Рожеве',
  sparkling: 'Ігристе',
};

const SWEETNESS_LABELS: Record<Wine['sweetness'], string> = {
  dry: 'Сухе',
  'semi-dry': 'Напівсухе',
  'semi-sweet': 'Напівсолодке',
  sweet: 'Солодке',
};

export const WineDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const [wine, setWine] = useState<Wine | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    setError('');

    winesApi
      .getWineById(id)
      .then((data) => {
        if (active) setWine(data);
      })
      .catch(() => {
        if (active) setError('Вино не знайдено або сталася помилка завантаження.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container wine-details">
        <p>Завантаження інформації про вино...</p>
      </div>
    );
  }

  if (error || !wine) {
    return (
      <div className="container wine-details">
        <h2>{error || 'Позицію не знайдено'}</h2>
        <Link to="/catalog" className="btn-gold" style={{ display: 'inline-block', marginTop: 16 }}>
          Повернутися до каталогу
        </Link>
      </div>
    );
  }

  return (
    <div className="container wine-details">
      <Link to="/catalog" className="wine-details__back">
        <ArrowLeft size={18} />
        Назад до каталогу
      </Link>

      <div className="wine-details__grid">
        <div className="wine-details__image-box">
          <img src={wine.imageUrl} alt={wine.name} />
        </div>

        <div className="wine-details__info">
          <div className="wine-details__top-meta">
            <span>
              {wine.country}, {wine.region} • {wine.year}
            </span>
            <span className="wine-details__rating">
              <Star size={16} fill="currentColor" /> {wine.rating.toFixed(1)} ({wine.reviewsCount} відгуків)
            </span>
          </div>

          <h1>{wine.name}</h1>
          <p className="wine-details__winery">Виноробня: {wine.winery}</p>

          <div className="wine-details__sommelier-box">
            <div className="wine-details__sommelier-title">
              <Sparkles size={18} />
              <span>Коментар віртуального сомельє</span>
            </div>
            <p>{wine.sommelierNote}</p>
          </div>

          <p className="wine-details__desc">{wine.description}</p>

          <div className="wine-details__specs">
            <div>
              <span>Тип:</span>
              <strong>{TYPE_LABELS[wine.type]}</strong>
            </div>
            <div>
              <span>Солодкість:</span>
              <strong>{SWEETNESS_LABELS[wine.sweetness]}</strong>
            </div>
            <div>
              <span>Міцність:</span>
              <strong>{wine.abv}%</strong>
            </div>
            <div>
              <span>Обʼєм:</span>
              <strong>{wine.volume} мл</strong>
            </div>
          </div>

          <div className="wine-details__pairing">
            <h3>
              <Utensils size={18} /> Гастрономічні поєднання
            </h3>
            <div className="wine-details__tags">
              {wine.foodPairing.map((food) => (
                <span key={food} className="wine-details__tag">
                  {food}
                </span>
              ))}
            </div>
          </div>

          <div className="wine-details__buy-bar">
            <div>
              <small>Ціна за пляшку</small>
              <div className="wine-details__price">{wine.price} ₴</div>
            </div>

            <button
              type="button"
              className="btn-garnet"
              style={{ padding: '14px 28px', fontSize: '16px' }}
              onClick={() => dispatch(addToCart(wine))}
            >
              <ShoppingBag size={20} />
              Додати у кошик
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};