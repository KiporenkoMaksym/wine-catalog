import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import { Wine } from '../../types/wine';
import { useToast } from '../../context/ToastContext';
import { useLanguage, Language } from '../../context/LanguageContext';
import './WineCard.scss';

interface WineCardProps {
  wine: Wine;
  onAddToCart: (wine: Wine) => void;
}

const WINE_TYPE_LABELS: Record<Language, Record<Wine['type'], string>> = {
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

export const WineCard: React.FC<WineCardProps> = ({ wine, onAddToCart }) => {
  const { showCartToast } = useToast();
  const { lang, t } = useLanguage();

  const handleAddClick = () => {
    onAddToCart(wine);
    showCartToast({
      id: wine.id,
      name: wine.name,
      price: wine.price,
      image: wine.imageUrl,
    });
  };

  return (
    <article className="wine-card">
      <Link to={`/catalog/${wine.id}`} className="wine-card__image-wrap">
        <img src={wine.imageUrl} alt={wine.name} className="wine-card__image" />
        <span className="wine-card__rating">
          <Star size={14} fill="currentColor" /> {wine.rating.toFixed(1)}
        </span>
      </Link>

      <div className="wine-card__body">
        <span className="wine-card__meta">
          {wine.country} • {WINE_TYPE_LABELS[lang][wine.type]} • {wine.year}
        </span>

        <Link to={`/catalog/${wine.id}`}>
          <h3 className="wine-card__title">{wine.name}</h3>
        </Link>

        <div className="wine-card__tags">
          {wine.flavorProfile.slice(0, 3).map((tag) => (
            <span key={tag} className="wine-card__tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="wine-card__footer">
          <span className="wine-card__price">{wine.price} ₴</span>
          <button
            type="button"
            className="btn-garnet"
            onClick={handleAddClick}
          >
            <ShoppingBag size={16} />
            {t('addToCart')}
          </button>
        </div>
      </div>
    </article>
  );
};