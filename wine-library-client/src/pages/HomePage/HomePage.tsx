import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Award, Gift, Sparkles, Truck } from 'lucide-react';
import { winesApi } from '../../api/winesApi';
import { SommelierQuiz } from '../../components/SommelierQuiz/SommelierQuiz';
import { WineCard } from '../../components/WineCard/WineCard';
import { addToCart } from '../../store/cartSlice';
import { useAppDispatch } from '../../store/hooks';
import { Wine } from '../../types/wine';
import './HomePage.scss';

export const HomePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [bestsellers, setBestsellers] = useState<Wine[]>([]);

  useEffect(() => {
    winesApi.getWines({ sort: 'rating_desc', limit: 4 }).then((res) => {
      setBestsellers(res.items);
    });
  }, []);

  return (
    <main className="home-page">
      {/* 1. HERO БАНЕР */}
      <section className="hero-banner">
        <div className="container hero-banner__inner">
          <div className="hero-banner__content">
            <span className="hero-banner__eyebrow">
              <Sparkles size={14} /> ІНТЕЛЕКТУАЛЬНИЙ ПІДБІР ВИНА
            </span>
            <h1>Мистецтво вибору ідеального вина для кожної миті</h1>
            <p>
              Не витрачайте час на складні етикетки. Дайте відповідь на 3 прості запитання
              віртуального сомельє або досліджуйте авторську колекцію найкращих виноробень світу.
            </p>
            <div className="hero-banner__cta">
              <a href="#sommelier" className="btn-gold">
                Підібрати вино <ArrowRight size={18} />
              </a>
              <Link to="/catalog" className="btn-secondary">
                Перейти до каталогу
              </Link>
            </div>
          </div>

          <div className="hero-banner__visual">
            <img
              src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=900&q=80"
              alt="Колекція вин"
            />
          </div>
        </div>
      </section>

      {/* 2. ПРОМО-БАНЕРИ ДОБІРОК */}
      <section className="container promo-banners">
        <Link to="/catalog?mood=festive" className="promo-card">
          <Award size={26} className="promo-card__icon" />
          <div>
            <h3>Вибір тижня від сомельє</h3>
            <p>Топ-позиції з рейтингом 4.8+ для особливих подій</p>
          </div>
        </Link>

        <Link to="/catalog?occasion=gift" className="promo-card">
          <Gift size={26} className="promo-card__icon" />
          <div>
            <h3>Подарункові релізи</h3>
            <p>Безпрограшні вина у преміальному оформленні</p>
          </div>
        </Link>

        <Link to="/catalog" className="promo-card">
          <Truck size={26} className="promo-card__icon" />
          <div>
            <h3>Безкоштовна доставка</h3>
            <p>У термобоксах при замовленні від 1500 ₴</p>
          </div>
        </Link>
      </section>

      {/* 3. ІНТЕРАКТИВНИЙ ВІРТУАЛЬНИЙ СОМЕЛЬЄ */}
      <section id="sommelier" className="container">
        <div className="section-heading">
          <h2>Ваш персональний віртуальний сомельє</h2>
          <p>Оберіть нагоду, настрій та комфортний бюджет — ми миттєво підберемо найкращі варіанти</p>
        </div>

        <SommelierQuiz
          onAddToCart={(wine) => dispatch(addToCart(wine))}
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
            <h2>Бестселери винотеки</h2>
            <p>Найпопулярніші позиції за вибором наших гостей</p>
          </div>
          <Link to="/catalog" className="btn-secondary">
            Увесь каталог <ArrowRight size={16} />
          </Link>
        </div>

        <div className="bestsellers-grid">
          {bestsellers.map((wine) => (
            <WineCard
              key={wine.id}
              wine={wine}
              onAddToCart={(item) => dispatch(addToCart(item))}
            />
          ))}
        </div>
      </section>

      {/* 5. СЕКЦІЯ ПРО НАС */}
      <section id="about" className="container about-section">
        <div className="about-section__card">
          <div className="about-section__text">
            <span className="about-section__label">ПРО ВИННУ БІБЛІОТЕКУ</span>
            <h2>Більше ніж просто винний маркет</h2>
            <p>
              Ми створили «Винну Бібліотеку», щоб прибрати барʼєр між складною винною термінологією
              та живими емоціями. Кожна пляшка в нашому каталозі проходить сліпу дегустацію
              професійних сомельє та зберігається у винних кімнатах із суворим контролем температури
              й вологості.
            </p>
          </div>

          <div className="about-section__stats">
            <div className="stat-box">
              <strong>500+</strong>
              <span>унікальних позицій у колекції</span>
            </div>
            <div className="stat-box">
              <strong>18</strong>
              <span>виноробних регіонів світу</span>
            </div>
            <div className="stat-box">
              <strong>98%</strong>
              <span>точність рекомендацій сомельє</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};