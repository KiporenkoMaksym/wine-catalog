import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Gift,
  Quote,
  ShieldCheck,
  Sparkles,
  ThermometerSnowflake,
  Truck,
  Wine as WineIcon,
} from 'lucide-react';
import { winesApi } from '../../api/winesApi';
import { SommelierQuiz } from '../../components/SommelierQuiz/SommelierQuiz';
import { WineCard } from '../../components/WineCard/WineCard';
import { WineSets } from '../../components/WineSets/WineSets';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { addToCart } from '../../store/cartSlice';
import { useAppDispatch } from '../../store/hooks';
import { Wine } from '../../types/wine';
import './HomePage.scss';

export const HomePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { showCartToast } = useToast();
  const [bestsellers, setBestsellers] = useState<Wine[]>([]);

  useEffect(() => {
    winesApi.getWines({ limit: 4 }).then((res) => {
      setBestsellers(res.items);
    });
  }, []);

  // Для WineCard: тост показує сама картка
  const handleAddToCartOnly = (wine: Wine) => {
    dispatch(addToCart(wine));
  };

  // Для SommelierQuiz: квіз тост не показує, тому робимо це тут
  const handleAddWineWithToast = (wine: Wine) => {
    dispatch(addToCart(wine));
    showCartToast({
      id: wine.id,
      name: wine.name,
      price: wine.price,
      image: wine.imageUrl,
    });
  };

  return (
    <main className="home-page">
      {/* 1. HERO БАНЕР */}
      <section className="hero-banner">
        <div className="container hero-banner__inner">
          <div className="hero-banner__content">
            <span className="hero-banner__eyebrow">
              <Sparkles size={14} /> {t('heroEyebrow')}
            </span>
            <h1>{t('heroTitle')}</h1>
            <p>{t('heroSubtitle')}</p>
            <div className="hero-banner__cta">
              <a href="#sommelier" className="btn-gold">
                {t('heroCtaPrimary')} <ArrowRight size={18} />
              </a>
              <Link to="/catalog" className="btn-secondary">
                {t('heroCtaSecondary')}
              </Link>
            </div>
          </div>

          <div className="hero-banner__visual">
            <img
              src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=900&q=80"
              alt={t('heroImgAlt')}
            />
          </div>
        </div>
      </section>

      {/* 2. ПРОМО-БАНЕРИ ДОБІРОК */}
      <section className="container promo-banners">
        <div className="promo-card">
          <Award size={26} className="promo-card__icon" />
          <div>
            <h3>{t('promoSommelierTitle')}</h3>
            <p>{t('promoSommelierDesc')}</p>
          </div>
        </div>

        <div className="promo-card">
          <Gift size={26} className="promo-card__icon" />
          <div>
            <h3>{t('promoGiftTitle')}</h3>
            <p>{t('promoGiftDesc')}</p>
          </div>
        </div>

        <div className="promo-card">
          <Truck size={26} className="promo-card__icon" />
          <div>
            <h3>{t('promoDeliveryTitle')}</h3>
            <p>{t('promoDeliveryDesc')}</p>
          </div>
        </div>
      </section>

      {/* 3. ІНТЕРАКТИВНИЙ ВІРТУАЛЬНИЙ СОМЕЛЬЄ */}
      <section id="sommelier" className="container">
        <div className="section-heading">
          <h2>{t('sommelierHeading')}</h2>
          <p>{t('sommelierSubheading')}</p>
        </div>

        <SommelierQuiz
          onAddToCart={handleAddWineWithToast}
          onShowAllCatalog={(answers) => {
            const params = new URLSearchParams();
            if (answers.occasion) params.set('occasion', answers.occasion);
            if (answers.mood) params.set('mood', answers.mood);
            if (answers.priceTier) params.set('priceTier', answers.priceTier);
            navigate(`/catalog?${params.toString()}`);
          }}
        />
      </section>

      {/* 4. ВІТРИНА БЕСТСЕЛЕРІВ */}
      <section className="container bestsellers-section">
        <div className="bestsellers-section__header">
          <div>
            <h2>{t('bestsellersHeading')}</h2>
            <p>{t('bestsellersSubheading')}</p>
          </div>
          <Link to="/catalog" className="btn-secondary">
            {t('bestsellersAllBtn')} <ArrowRight size={16} />
          </Link>
        </div>

        <div className="bestsellers-grid">
          {bestsellers.map((wine) => (
            <WineCard
              key={wine.id}
              wine={wine}
              onAddToCart={handleAddToCartOnly}
            />
          ))}
        </div>
      </section>

      {/* 5. ДЕГУСТАЦІЙНІ СЕТИ СОМЕЛЬЄ */}
      <WineSets availableWines={bestsellers} />

      {/* 6. СЕКЦІЯ ПРО НАС */}
      <section id="about" className="container about-section">
        <div className="about-section__card">
          <div className="about-section__top">
            <div className="about-section__text">
              <span className="about-section__label">{t('aboutLabel')}</span>
              <h2>{t('aboutTitle')}</h2>
              <p>{t('aboutText')}</p>

              <blockquote className="about-section__quote">
                <Quote size={18} />
                <span>{t('aboutQuote')}</span>
              </blockquote>
            </div>

            <div className="about-section__stats">
              <div className="stat-box">
                <strong>500+</strong>
                <span>{t('statPositions')}</span>
              </div>
              <div className="stat-box">
                <strong>18</strong>
                <span>{t('statRegions')}</span>
              </div>
              <div className="stat-box">
                <strong>98%</strong>
                <span>{t('statAccuracy')}</span>
              </div>
            </div>
          </div>

          {/* 3 принципи винотеки */}
          <div className="about-section__pillars">
            <div className="about-pillar">
              <div className="about-pillar__icon">
                <WineIcon size={20} />
              </div>
              <h3>{t('aboutPillar1Title')}</h3>
              <p>{t('aboutPillar1Desc')}</p>
            </div>

            <div className="about-pillar">
              <div className="about-pillar__icon">
                <ThermometerSnowflake size={20} />
              </div>
              <h3>{t('aboutPillar2Title')}</h3>
              <p>{t('aboutPillar2Desc')}</p>
            </div>

            <div className="about-pillar">
              <div className="about-pillar__icon">
                <ShieldCheck size={20} />
              </div>
              <h3>{t('aboutPillar3Title')}</h3>
              <p>{t('aboutPillar3Desc')}</p>
            </div>
          </div>

          {/* Кнопки переходу */}
          <div className="about-section__actions">
            <Link to="/catalog" className="btn-gold">
              {t('aboutCtaCatalog')} <ArrowRight size={17} />
            </Link>
            <a href="#sommelier" className="btn-secondary">
              {t('aboutCtaSommelier')}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};