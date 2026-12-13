import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Sparkles, Star, Utensils } from 'lucide-react';
import { winesApi } from '../../api/winesApi';
import { useLanguage, Language } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { addToCart } from '../../store/cartSlice';
import { useAppDispatch } from '../../store/hooks';
import { Wine } from '../../types/wine';
import './WineDetailsPage.scss';

const TYPE_LABELS: Record<Language, Record<Wine['type'], string>> = {
  uk: {
    red: 'Червоне',
    white: 'Біле',
    rose: 'Рожеве',
    sparkling: 'Ігристе',
  },
  en: {
    red: 'Red',
    white: 'White',
    rose: 'Rosé',
    sparkling: 'Sparkling',
  },
};

const SWEETNESS_LABELS: Record<Language, Record<Wine['sweetness'], string>> = {
  uk: {
    dry: 'Сухе',
    'semi-dry': 'Напівсухе',
    'semi-sweet': 'Напівсолодке',
    sweet: 'Солодке',
  },
  en: {
    dry: 'Dry',
    'semi-dry': 'Semi-dry',
    'semi-sweet': 'Semi-sweet',
    sweet: 'Sweet',
  },
};

export const WineDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { t, lang } = useLanguage();
  const { showCartToast } = useToast();

  const [wine, setWine] = useState<Wine | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    setHasError(false);

    winesApi
      .getWineById(id)
      .then((data) => {
        if (active) setWine(data);
      })
      .catch(() => {
        if (active) setHasError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const handleAddToCart = () => {
    if (!wine) return;
    dispatch(addToCart(wine));
    showCartToast({
      id: wine.id,
      name: wine.name,
      price: wine.price,
      image: wine.imageUrl,
    });
  };

  if (loading) {
    return (
      <div className="container wine-details">
        <p>{t('wineDetailsLoading')}</p>
      </div>
    );
  }

  if (hasError || !wine) {
    return (
      <div className="container wine-details">
        <h2>{hasError ? t('wineDetailsError') : t('wineDetailsNotFound')}</h2>
        <Link to="/catalog" className="btn-gold" style={{ display: 'inline-block', marginTop: 16 }}>
          {t('cartBackToCatalog')}
        </Link>
      </div>
    );
  }

  return (
    <div className="container wine-details">
      <Link to="/catalog" className="wine-details__back">
        <ArrowLeft size={18} />
        {t('wineDetailsBack')}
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
              <Star size={16} fill="currentColor" /> {wine.rating.toFixed(1)} (
              {t('wineDetailsReviews').replace('{count}', String(wine.reviewsCount))})
            </span>
          </div>

          <h1>{wine.name}</h1>
          <p className="wine-details__winery">
            {t('wineDetailsWinery')} {wine.winery}
          </p>

          <div className="wine-details__sommelier-box">
            <div className="wine-details__sommelier-title">
              <Sparkles size={18} />
              <span>{t('wineDetailsSommelierTitle')}</span>
            </div>
            <p>{wine.sommelierNote}</p>
          </div>

          <p className="wine-details__desc">{wine.description}</p>

          <div className="wine-details__specs">
            <div>
              <span>{t('wineDetailsSpecType')}</span>
              <strong>{TYPE_LABELS[lang][wine.type]}</strong>
            </div>
            <div>
              <span>{t('wineDetailsSpecSweetness')}</span>
              <strong>{SWEETNESS_LABELS[lang][wine.sweetness]}</strong>
            </div>
            <div>
              <span>{t('wineDetailsSpecAbv')}</span>
              <strong>{wine.abv}%</strong>
            </div>
            <div>
              <span>{t('wineDetailsSpecVolume')}</span>
              <strong>
                {wine.volume} {t('wineDetailsVolumeUnit')}
              </strong>
            </div>
          </div>

          <div className="wine-details__pairing">
            <h3>
              <Utensils size={18} /> {t('wineDetailsPairingTitle')}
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
              <small>{t('wineDetailsPriceLabel')}</small>
              <div className="wine-details__price">{wine.price} ₴</div>
            </div>

            <button
              type="button"
              className="btn-garnet"
              style={{ padding: '14px 28px', fontSize: '16px' }}
              onClick={handleAddToCart}
            >
              <ShoppingBag size={20} />
              {t('wineDetailsAddBtn')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};