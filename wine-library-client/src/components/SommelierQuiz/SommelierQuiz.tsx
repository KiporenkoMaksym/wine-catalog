import React, { useEffect, useState } from 'react';
import { Gift, Utensils, PartyPopper, Wine as WineIcon, Sparkles } from 'lucide-react';
import { winesApi } from '../../api/winesApi';
import { useLanguage, TranslationKey } from '../../context/LanguageContext';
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

const OCCASIONS: { value: OccasionTag; labelKey: TranslationKey; icon: React.ReactNode }[] = [
  { value: 'gift', labelKey: 'occasionGift', icon: <Gift size={28} /> },
  { value: 'dinner', labelKey: 'occasionDinner', icon: <Utensils size={28} /> },
  { value: 'holiday', labelKey: 'occasionHoliday', icon: <PartyPopper size={28} /> },
  { value: 'self', labelKey: 'occasionSelf', icon: <WineIcon size={28} /> },
];

const MOODS: { value: MoodTag; labelKey: TranslationKey }[] = [
  { value: 'festive', labelKey: 'moodFestive' },
  { value: 'cozy', labelKey: 'moodCozy' },
  { value: 'romantic', labelKey: 'moodRomantic' },
  { value: 'energetic', labelKey: 'moodEnergetic' },
];

const BUDGETS: { value: PriceTier; labelKey: TranslationKey; hintKey: TranslationKey }[] = [
  { value: 'below_average', labelKey: 'budgetBelowAvg', hintKey: 'budgetBelowAvgHint' },
  { value: 'average', labelKey: 'budgetAvg', hintKey: 'budgetAvgHint' },
  { value: 'premium', labelKey: 'budgetPremium', hintKey: 'budgetPremiumHint' },
];

export const SommelierQuiz: React.FC<SommelierQuizProps> = ({
  onAddToCart,
  onShowAllCatalog,
}) => {
  const { t } = useLanguage();
  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState<QuizAnswers>({
    occasion: 'gift',
    mood: 'festive',
    priceTier: 'below_average',
  });
  const [recommendations, setRecommendations] = useState<Wine[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    setLoading(true);

    winesApi
      .getWines({ ...answers, limit: 2 })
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
        <span className="sommelier-wizard__step">
          {t('quizStepOf').replace('{step}', String(step))}
        </span>

        {step === 1 && (
          <>
            <h2 className="sommelier-wizard__title">{t('quizStep1Title')}</h2>
            <div className="sommelier-wizard__grid">
              {OCCASIONS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`quiz-card ${answers.occasion === item.value ? 'quiz-card--active' : ''}`}
                  onClick={() => setAnswers((prev) => ({ ...prev, occasion: item.value }))}
                >
                  {item.icon}
                  <span>{t(item.labelKey)}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="sommelier-wizard__title">{t('quizStep2Title')}</h2>
            <div className="sommelier-wizard__grid">
              {MOODS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`quiz-card ${answers.mood === item.value ? 'quiz-card--active' : ''}`}
                  onClick={() => setAnswers((prev) => ({ ...prev, mood: item.value }))}
                >
                  <Sparkles size={24} />
                  <span>{t(item.labelKey)}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="sommelier-wizard__title">{t('quizStep3Title')}</h2>
            <div className="sommelier-wizard__grid">
              {BUDGETS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`quiz-card ${answers.priceTier === item.value ? 'quiz-card--active' : ''}`}
                  onClick={() => setAnswers((prev) => ({ ...prev, priceTier: item.value }))}
                >
                  <strong>{t(item.labelKey)}</strong>
                  <small>{t(item.hintKey)}</small>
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
            {t('quizBack')}
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(3, s + 1))}
              className="btn-gold"
            >
              {t('quizNext')}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onShowAllCatalog(answers)}
              className="btn-gold"
            >
              {t('quizShowAll')}
            </button>
          )}
        </div>
      </div>

      <div className="sommelier-results">
        <h3>{t('quizResultsHeading')}</h3>
        {loading ? (
          <p>{t('quizLoading')}</p>
        ) : recommendations.length === 0 ? (
          <p>{t('quizEmpty')}</p>
        ) : (
          <div className="sommelier-results__list">
            {recommendations.map((wine) => (
              <article key={wine.id} className="wine-mini-card">
                <span className="wine-mini-card__badge">{t('quizBadge')}</span>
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
                    {t('addToCart')}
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