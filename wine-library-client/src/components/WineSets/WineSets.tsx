import React from 'react';
import { PackageCheck, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { addToCart } from '../../store/cartSlice';
import { useAppDispatch } from '../../store/hooks';
import { Wine } from '../../types/wine';
import './WineSets.scss';

interface WineSetItem {
  id: string;
  titleUk: string;
  titleEn: string;
  descUk: string;
  descEn: string;
  discountPercent: number;
  wines: Wine[];
}

interface WineSetsProps {
  availableWines: Wine[];
}

export const WineSets: React.FC<WineSetsProps> = ({ availableWines }) => {
  const dispatch = useAppDispatch();
  const { t, lang } = useLanguage();
  const { showCartToast } = useToast();

  if (availableWines.length < 3) return null;

  const sets: WineSetItem[] = [
    {
      id: 'set-italian-evening',
      titleUk: 'Італійська класика: Вечеря на двох',
      titleEn: 'Italian Classics: Dinner for Two',
      descUk: 'Ігристе для аперитиву та насичене червоне до основної страви.',
      descEn: 'Sparkling for aperitif paired with a full-bodied red for the main course.',
      discountPercent: 15,
      wines: availableWines.slice(0, 2),
    },
    {
      id: 'set-sommelier-trio',
      titleUk: 'Дегустаційне тріо сомельє',
      titleEn: "Sommelier's Tasting Trio",
      descUk: 'Три різні характери — від свіжого білого до оксамитового витриманого.',
      descEn: 'Three distinct styles — from crisp white to velvety aged red.',
      discountPercent: 15,
      wines: availableWines.slice(0, 3),
    },
  ];

  const handleAddSet = (set: WineSetItem) => {
    set.wines.forEach((wine) => {
      const discountedWine: Wine = {
        ...wine,
        price: Math.round(wine.price * (1 - set.discountPercent / 100)),
      };
      dispatch(addToCart(discountedWine));
    });

    const firstWine = set.wines[0];
    const totalSetPrice = set.wines.reduce(
      (sum, w) => sum + Math.round(w.price * (1 - set.discountPercent / 100)),
      0
    );

    showCartToast({
      id: set.id,
      name: lang === 'uk' ? set.titleUk : set.titleEn,
      price: totalSetPrice,
      image: firstWine.imageUrl,
    });
  };

  return (
    <section className="wine-sets container">
      <div className="wine-sets__header">
        <div>
          <h2>{t('setsTitle')}</h2>
          <p>{t('setsSubtitle')}</p>
        </div>
      </div>

      <div className="wine-sets__grid">
        {sets.map((set) => {
          const originalPrice = set.wines.reduce((sum, w) => sum + w.price, 0);
          const finalPrice = set.wines.reduce(
            (sum, w) => sum + Math.round(w.price * (1 - set.discountPercent / 100)),
            0
          );

          return (
            <article key={set.id} className="wine-set-card">
              <div className="wine-set-card__badge">
                <PackageCheck size={14} />
                <span>{t('setsBadge').replace('{discount}', String(set.discountPercent))}</span>
              </div>

              <h3>{lang === 'uk' ? set.titleUk : set.titleEn}</h3>
              <p className="wine-set-card__desc">
                {lang === 'uk' ? set.descUk : set.descEn}
              </p>

              <ul className="wine-set-card__list">
                {set.wines.map((wine) => (
                  <li key={wine.id}>
                    <img src={wine.imageUrl} alt={wine.name} />
                    <span>{wine.name}</span>
                  </li>
                ))}
              </ul>

              <div className="wine-set-card__footer">
                <div className="wine-set-card__prices">
                  <span className="old-price">{originalPrice} ₴</span>
                  <strong className="new-price">{finalPrice} ₴</strong>
                </div>

                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => handleAddSet(set)}
                >
                  <ShoppingBag size={17} />
                  {t('setsAddBtn')}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};