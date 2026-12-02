import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { winesApi } from '../../api/winesApi';
import { WineCard } from '../../components/WineCard/WineCard';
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
          <h1>Каталог вин</h1>
          <p>Знайдено позицій: {total}</p>
        </div>

        <div className="catalog-page__controls">
          <input
            type="text"
            placeholder="Пошук за назвою або країною..."
            value={search}
            onChange={(e) => updateParam('search', e.target.value)}
            className="catalog-input"
          />

          <select
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="catalog-select"
          >
            <option value="popular">За популярністю</option>
            <option value="rating_desc">За рейтингом</option>
            <option value="price_asc">Від дешевших до дорожчих</option>
            <option value="price_desc">Від дорожчих до дешевших</option>
          </select>
        </div>
      </header>

      <div className="catalog-filters">
        <select
          value={type || ''}
          onChange={(e) => updateParam('type', e.target.value)}
          className="catalog-select"
        >
          <option value="">Усі типи вин</option>
          <option value="red">Червоне</option>
          <option value="white">Біле</option>
          <option value="rose">Рожеве</option>
          <option value="sparkling">Ігристе</option>
        </select>

        <select
          value={occasion || ''}
          onChange={(e) => updateParam('occasion', e.target.value)}
          className="catalog-select"
        >
          <option value="">Будь-яка нагода</option>
          <option value="gift">Подарунок</option>
          <option value="dinner">Вечеря</option>
          <option value="holiday">Свято</option>
          <option value="self">Для себе</option>
        </select>

        <select
          value={mood || ''}
          onChange={(e) => updateParam('mood', e.target.value)}
          className="catalog-select"
        >
          <option value="">Будь-який настрій</option>
          <option value="festive">Святковий</option>
          <option value="cozy">Затишний</option>
          <option value="romantic">Романтичний</option>
          <option value="energetic">Енергійний</option>
        </select>

        <select
          value={priceTier || ''}
          onChange={(e) => updateParam('priceTier', e.target.value)}
          className="catalog-select"
        >
          <option value="">Будь-який бюджет</option>
          <option value="below_average">Нижче середньої</option>
          <option value="average">Середній</option>
          <option value="premium">Преміум</option>
        </select>

        {(occasion || mood || priceTier || type || search) && (
          <button type="button" className="btn-secondary" onClick={resetFilters}>
            Скинути фільтри
          </button>
        )}
      </div>

      {loading ? (
        <p>Завантаження каталогу...</p>
      ) : wines.length === 0 ? (
        <div className="catalog-empty">
          <h3>За вашим запитом вин не знайдено</h3>
          <p>Спробуйте змінити параметри підбору або скинути фільтри.</p>
          <button type="button" className="btn-gold" onClick={resetFilters}>
            Показати всі вина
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