import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { winesApi } from '../../api/winesApi';
import { WineCard } from '../../components/WineCard/WineCard';
import { useLanguage } from '../../context/LanguageContext';
import { useAppDispatch } from '../../store/hooks';
import { addToCart } from '../../store/cartSlice';
import {
  MoodTag,
  OccasionTag,
  PriceTier,
  SortOption,
  Wine,
  WineType,
} from '../../types/wine';
import './CatalogPage.scss';

export const CatalogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const { t } = useLanguage();

  const [wines, setWines] = useState<Wine[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const occasion = (searchParams.get('occasion') as OccasionTag) || undefined;
  const mood = (searchParams.get('mood') as MoodTag) || undefined;
  const priceTier = (searchParams.get('priceTier') as PriceTier) || undefined;
  const type = (searchParams.get('type') as WineType) || undefined;
  const sort = (searchParams.get('sort') as SortOption) || 'popular';
  const search = searchParams.get('search') || '';

  const updateParam = (key: string, value?: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  };

  const resetFilters = () => {
    setSearchParams({});
  };

  useEffect(() => {
    let active = true;
    setLoading(true);

    winesApi
      .getWines({ occasion, mood, priceTier, type, sort, search, limit: 12 })
      .then((res) => {
        if (active) {
          setWines(res.items);
          setTotal(res.total);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [occasion, mood, priceTier, type, sort, search]);

  return (
    <div className="container catalog-page">
      <header className="catalog-page__header">
        <div>
          <h1>{t('catalogHeading')}</h1>
          <p>{t('catalogFound').replace('{count}', String(total))}</p>
        </div>

        <div className="catalog-page__controls">
          <input
            type="text"
            placeholder={t('catalogSearchPlaceholder')}
            value={search}
            onChange={(e) => updateParam('search', e.target.value)}
            className="catalog-input"
          />

          <select
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="catalog-select"
          >
            <option value="popular">{t('sortPopular')}</option>
            <option value="rating_desc">{t('sortRating')}</option>
            <option value="price_asc">{t('sortPriceAsc')}</option>
            <option value="price_desc">{t('sortPriceDesc')}</option>
          </select>
        </div>
      </header>

      <div className="catalog-filters">
        <select
          value={type || ''}
          onChange={(e) => updateParam('type', e.target.value)}
          className="catalog-select"
        >
          <option value="">{t('filterTypeAll')}</option>
          <option value="red">{t('typeRed')}</option>
          <option value="white">{t('typeWhite')}</option>
          <option value="rose">{t('typeRose')}</option>
          <option value="sparkling">{t('typeSparkling')}</option>
        </select>

        <select
          value={occasion || ''}
          onChange={(e) => updateParam('occasion', e.target.value)}
          className="catalog-select"
        >
          <option value="">{t('filterOccasionAll')}</option>
          <option value="gift">{t('occasionGift')}</option>
          <option value="dinner">{t('occasionDinner')}</option>
          <option value="holiday">{t('occasionHoliday')}</option>
          <option value="self">{t('occasionSelf')}</option>
        </select>

        <select
          value={mood || ''}
          onChange={(e) => updateParam('mood', e.target.value)}
          className="catalog-select"
        >
          <option value="">{t('filterMoodAll')}</option>
          <option value="festive">{t('moodFestive')}</option>
          <option value="cozy">{t('moodCozy')}</option>
          <option value="romantic">{t('moodRomantic')}</option>
          <option value="energetic">{t('moodEnergetic')}</option>
        </select>

        <select
          value={priceTier || ''}
          onChange={(e) => updateParam('priceTier', e.target.value)}
          className="catalog-select"
        >
          <option value="">{t('filterBudgetAll')}</option>
          <option value="below_average">{t('budgetBelowAvg')}</option>
          <option value="average">{t('budgetAvg')}</option>
          <option value="premium">{t('budgetPremium')}</option>
        </select>

        {(occasion || mood || priceTier || type || search) && (
          <button type="button" className="btn-secondary" onClick={resetFilters}>
            {t('resetFilters')}
          </button>
        )}
      </div>

      {loading ? (
        <p>{t('catalogLoading')}</p>
      ) : wines.length === 0 ? (
        <div className="catalog-empty">
          <h3>{t('catalogEmptyTitle')}</h3>
          <p>{t('catalogEmptySubtitle')}</p>
          <button type="button" className="btn-gold" onClick={resetFilters}>
            {t('catalogShowAllBtn')}
          </button>
        </div>
      ) : (
        <div className="catalog-grid">
          {wines.map((wine) => (
            <WineCard
              key={wine.id}
              wine={wine}
              onAddToCart={(item) => dispatch(addToCart(item))}
            />
          ))}
        </div>
      )}
    </div>
  );
};