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

/** Прибирає порожні значення, щоб вони не потрапляли в запит */
const compact = (answers: QuizAnswers): QuizAnswers =>
  Object.fromEntries(Object.entries(answers).filter(([, value]) => Boolean(value)));

export const SommelierQuiz: React.FC<SommelierQuizProps> = ({
  onAddToCart,
  onShowAllCatalog,
}) => {
  const { t, lang } = useLanguage();
  const [step, setStep] = useState<number>(1);
  // Нічого не обрано наперед: у запит потрапляє лише те, що вибрав користувач
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [recommendations, setRecommendations] = useState<Wine[]>([]);
  const [relaxed, setRelaxed] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    setLoading(true);

    const { occasion, mood, priceTier } = answers;

    // Від точного запиту до м'якшого: все, без бюджету, без настрою, без нагоди
    const attempts = [{ occasion, mood, priceTier }, { occasion, mood }, { occasion }, {}]
      .map(compact)
      .filter(
        (attempt, index, all) =>
          all.findIndex((other) => JSON.stringify(other) === JSON.stringify(attempt)) === index
      );

    const load = async () => {
      for (let i = 0; i < attempts.length; i += 1) {
        let items: Wine[] = [];
        try {
          const res = await winesApi.getWines({ ...attempts[i], limit: 2 });
          items = res.items;
        } catch (error) {
          // Помилка однієї спроби не має зупиняти послаблення критеріїв
          console.warn('Sommelier quiz request failed', attempts[i], error);
        }
        if (!active) return;

        const isLast = i === attempts.length - 1;
        if (items.length > 0 || isLast) {
          setRecommendations(items);
          setRelaxed(i > 0 && items.length > 0);
          return;
        }
      }
    };

    load()
      .catch(() => {
        if (active) {
          setRecommendations([]);
          setRelaxed(false);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [answers]);

  const handleShowAll = () => {
    onShowAllCatalog(compact(answers));
  };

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
            <button type="button" onClick={handleShowAll} className="btn-gold">
              {t('quizShowAll')}
            </button>
          )}
        </div>
      </div>

      <div className="sommelier-results">
        <h3>{t('quizResultsHeading')}</h3>

        {!loading && relaxed && (
          <p className="sommelier-results__note">
            {lang === 'en'
              ? 'No exact matches for all criteria. Closest picks:'
              : 'Точних збігів за всіма критеріями немає. Найближчі варіанти:'}
          </p>
        )}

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