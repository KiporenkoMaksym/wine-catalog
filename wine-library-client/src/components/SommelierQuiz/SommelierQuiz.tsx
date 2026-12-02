import React, { useEffect, useState } from 'react';
import { Gift, Utensils, PartyPopper, Wine as WineIcon, Sparkles } from 'lucide-react';
import { winesApi } from '../../api/winesApi';
import { MoodTag, OccasionTag, PriceTier, Wine } from '../../types/wine';
import './SommelierQuiz.scss';

interface QuizAnswers {
  occasion?: OccasionTag;
  mood?: MoodTag;
  priceTier?: PriceTier;
}

interface SommelierQuizProps {
  onAddToCart: (wine: Wine) => void;
  onShowAllCatalog: (answers: QuizAnswers) => void;
}

const OCCASIONS: { value: OccasionTag; label: string; icon: React.ReactNode }[] = [
  { value: 'gift', label: 'Подарунок', icon: <Gift size={28} /> },
  { value: 'dinner', label: 'Вечеря', icon: <Utensils size={28} /> },
  { value: 'holiday', label: 'Свято', icon: <PartyPopper size={28} /> },
  { value: 'self', label: 'Для себе', icon: <WineIcon size={28} /> },
];

const MOODS: { value: MoodTag; label: string }[] = [
  { value: 'festive', label: 'Святковий' },
  { value: 'cozy', label: 'Затишний' },
  { value: 'romantic', label: 'Романтичний' },
  { value: 'energetic', label: 'Енергійний' },
];

const BUDGETS: { value: PriceTier; label: string; hint: string }[] = [
  { value: 'below_average', label: 'Нижче середньої', hint: 'До 600 ₴' },
  { value: 'average', label: 'Середній', hint: '600 – 1000 ₴' },
  { value: 'premium', label: 'Преміум', hint: 'Від 1000 ₴' },
];

export const SommelierQuiz: React.FC<SommelierQuizProps> = ({
  onAddToCart,
  onShowAllCatalog,
}) => {
  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState<QuizAnswers>({
    occasion: 'gift',
    mood: 'festive',
  });
  const [recommendations, setRecommendations] = useState<Wine[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    setLoading(true);

    winesApi
      .getWines({ ...answers, limit: 2, sort: 'rating_desc' })
      .then((res) => {
        if (active) setRecommendations(res.items);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [answers]);

  return (
    <section className="sommelier-section">
      <div className="sommelier-wizard">
        <span className="sommelier-wizard__step">Крок {step} з 3</span>

        {step === 1 && (
          <>
            <h2 className="sommelier-wizard__title">Оберіть нагоду</h2>
            <div className="sommelier-wizard__grid">
              {OCCASIONS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`quiz-card ${answers.occasion === item.value ? 'quiz-card--active' : ''}`}
                  onClick={() => setAnswers((prev) => ({ ...prev, occasion: item.value }))}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="sommelier-wizard__title">Який настрій хочете створити?</h2>
            <div className="sommelier-wizard__grid">
              {MOODS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`quiz-card ${answers.mood === item.value ? 'quiz-card--active' : ''}`}
                  onClick={() => setAnswers((prev) => ({ ...prev, mood: item.value }))}
                >
                  <Sparkles size={24} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="sommelier-wizard__title">Комфортний бюджет</h2>
            <div className="sommelier-wizard__grid">
              {BUDGETS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`quiz-card ${answers.priceTier === item.value ? 'quiz-card--active' : ''}`}
                  onClick={() => setAnswers((prev) => ({ ...prev, priceTier: item.value }))}
                >
                  <strong>{item.label}</strong>
                  <small>{item.hint}</small>
                </button>
              ))}
            </div>
          </>
        )}

        <div className="sommelier-wizard__actions">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className="btn-secondary"
          >
            Назад
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(3, s + 1))}
              className="btn-gold"
            >
              Далі
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onShowAllCatalog(answers)}
              className="btn-gold"
            >
              Показати всі підходящі вина
            </button>
          )}
        </div>
      </div>

      <div className="sommelier-results">
        <h3>Рекомендації на основі ваших відповідей</h3>
        {loading ? (
          <p>Підбираємо найкращі позиції...</p>
        ) : recommendations.length === 0 ? (
          <p>За цими критеріями збігів не знайдено. Спробуйте змінити бюджет або настрій.</p>
        ) : (
          <div className="sommelier-results__list">
            {recommendations.map((wine) => (
              <article key={wine.id} className="wine-mini-card">
                <span className="wine-mini-card__badge">Віртуальний сомельє рекомендує</span>
                <img src={wine.imageUrl} alt={wine.name} />
                <h4>{wine.name}</h4>
                <p>{wine.sommelierNote}</p>
                <div className="wine-mini-card__footer">
                  <span>{wine.price} ₴</span>
                  <button
                    type="button"
                    className="btn-garnet"
                    onClick={() => onAddToCart(wine)}
                  >
                    У кошик
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};