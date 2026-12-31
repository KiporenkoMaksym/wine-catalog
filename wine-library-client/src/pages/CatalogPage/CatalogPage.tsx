import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { winesApi } from '../../api/winesApi';
import { WineCard } from '../../components/WineCard/WineCard';
import { useLanguage } from '../../context/LanguageContext';
import { useAppDispatch } from '../../store/hooks';
import { addToCart } from '../../store/cartSlice';
import type {
  MoodTag,
  OccasionTag,
  PriceTier,
  SortOption,
  Sweetness,
  Wine,
  WineType,
} from '../../types/wine';
import './CatalogPage.scss';

interface FilterGroupProps {
  name: string;
  title: string;
  value?: string;
  options: [value: string, label: string][];
  onChange: (key: string, value: string) => void;
}

const FilterGroup: React.FC<FilterGroupProps> = ({ name, title, value, options, onChange }) => (
  <fieldset className="catalog-filters__group">
    <legend>{title}</legend>
    {options.map(([optionValue, label]) => (
      <label key={optionValue} className="catalog-filters__option">
        <input
          type="radio"
          name={name}
          value={optionValue}
          checked={(value ?? '') === optionValue}
          onChange={() => onChange(name, optionValue)}
        />
        <span>{label}</span>
      </label>
    ))}
  </fieldset>
);

export const CatalogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';

  const [wines, setWines] = useState<Wine[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const occasion = (searchParams.get('occasion') as OccasionTag) || undefined;
  const mood = (searchParams.get('mood') as MoodTag) || undefined;
  const priceTier = (searchParams.get('priceTier') as PriceTier) || undefined;
  const type = (searchParams.get('type') as WineType) || undefined;
  const sweetness = (searchParams.get('sweetness') as Sweetness) || undefined;
  const sort: SortOption =
    searchParams.get('sort') === 'price_desc' ? 'price_desc' : 'price_asc';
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
      .getWines({ occasion, mood, priceTier, type, sweetness, sort, search, limit: 12 })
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
  }, [occasion, mood, priceTier, type, sweetness, sort, search]);

  const hasFilters = Boolean(occasion || mood || priceTier || type || sweetness || search);

  return (
    <div className="container catalog-page">
      <header className="catalog-page__header">
        <div>
          <h1>{t('catalogHeading')}</h1>
          <p>{t('catalogFound').replace('{count}', String(total))}</p>
        </div>

        <select
          value={sort}
          onChange={(e) => updateParam('sort', e.target.value)}
          className="catalog-select"
          aria-label={isEn ? 'Sort' : 'Сортування'}
        >
          <option value="price_asc">{t('sortPriceAsc')}</option>
          <option value="price_desc">{t('sortPriceDesc')}</option>
        </select>
      </header>

      <div className="catalog-page__body">
        <aside className="catalog-filters">
          <FilterGroup
            name="type"
            title={isEn ? 'Wine type' : 'Тип вина'}
            value={type}
            onChange={updateParam}
            options={[
              ['', t('filterTypeAll')],
              ['red', t('typeRed')],
              ['white', t('typeWhite')],
              ['rose', t('typeRose')],
              ['sparkling', t('typeSparkling')],
            ]}
          />
          <FilterGroup
            name="sweetness"
            title={isEn ? 'Sweetness' : 'Солодкість'}
            value={sweetness}
            onChange={updateParam}
            options={[
              ['', isEn ? 'Any sweetness' : 'Будь-яка солодкість'],
              ['dry', isEn ? 'Dry' : 'Сухе'],
              ['semi-dry', isEn ? 'Semi-dry' : 'Напівсухе'],
              ['semi-sweet', isEn ? 'Semi-sweet' : 'Напівсолодке'],
              ['sweet', isEn ? 'Sweet' : 'Солодке'],
            ]}
          />
          <FilterGroup
            name="occasion"
            title={isEn ? 'Occasion' : 'Нагода'}
            value={occasion}
            onChange={updateParam}
            options={[
              ['', t('filterOccasionAll')],
              ['gift', t('occasionGift')],
              ['dinner', t('occasionDinner')],
              ['holiday', t('occasionHoliday')],
              ['for_self', t('occasionSelf')],
            ]}
          />
          <FilterGroup
            name="mood"
            title={isEn ? 'Mood' : 'Настрій'}
            value={mood}
            onChange={updateParam}
            options={[
              ['', t('filterMoodAll')],
              ['festive', t('moodFestive')],
              ['cozy', t('moodCozy')],
              ['romantic', t('moodRomantic')],
              ['energetic', t('moodEnergetic')],
            ]}
          />
          <FilterGroup
            name="priceTier"
            title={isEn ? 'Budget' : 'Бюджет'}
            value={priceTier}
            onChange={updateParam}
            options={[
              ['', t('filterBudgetAll')],
              ['below_average', t('budgetBelowAvg')],
              ['average', t('budgetAvg')],
              ['premium', t('budgetPremium')],
            ]}
          />

          {hasFilters && (
            <button type="button" className="btn-secondary" onClick={resetFilters}>
              {t('resetFilters')}
            </button>
          )}
        </aside>

        <div className="catalog-page__results">
          {search && (
            <button
              type="button"
              className="catalog-search-chip"
              onClick={() => updateParam('search')}
              aria-label={isEn ? 'Clear search' : 'Скинути пошук'}
            >
              {isEn ? 'Search' : 'Пошук'}: {search} ×
            </button>
          )}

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
      </div>
    </div>
  );
};