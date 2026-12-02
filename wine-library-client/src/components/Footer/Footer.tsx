import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone, Wine } from 'lucide-react';
import './Footer.scss';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="contacts" className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__col">
            <div className="site-footer__logo">
              <Wine size={24} />
              <span>ВИННА БІБЛІОТЕКА</span>
            </div>
            <p className="site-footer__desc">
              Інтелектуальний гід у світі авторських та класичних вин. Допомагаємо знайти
              ідеальну пляшку для кожної миті життя.
            </p>
            <form className="site-footer__subscribe" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                placeholder="Ваш email для анонсів дегустацій"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn-gold">
                Підписатися
              </button>
            </form>
            {subscribed && (
              <small className="site-footer__success">
                Дякуємо! Ви підписалися на закриті дегустації.
              </small>
            )}
          </div>

          <div className="site-footer__col">
            <h4>Навігація</h4>
            <ul>
              <li><Link to="/">Головна</Link></li>
              <li><a href="/#sommelier">Віртуальний сомельє</a></li>
              <li><Link to="/catalog">Каталог вин</Link></li>
              <li><a href="/#about">Про винотеку</a></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h4>Клієнтам</h4>
            <ul>
              <li><Link to="/catalog?occasion=gift">Подарункові сертифікати</Link></li>
              <li><Link to="/catalog?priceTier=premium">Корпоративні замовлення</Link></li>
              <li><a href="/#contacts">Доставка та оплата</a></li>
              <li><a href="/#contacts">Гарантія зберігання</a></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h4>Контакти винотеки</h4>
            <ul className="site-footer__contacts">
              <li><MapPin size={16} /> м. Київ, вул. Велика Васильківська, 48</li>
              <li><Phone size={16} /> +38 (044) 234-56-78</li>
              <li><Mail size={16} /> sommelier@winelibrary.ua</li>
              <li><Clock size={16} /> Щодня: 10:00 – 22:00</li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Винна Бібліотека. Усі права захищено.</span>
          <span className="site-footer__age">
            18+ Надмірне споживання алкоголю шкідливе для вашого здоровʼя
          </span>
        </div>
      </div>
    </footer>
  );
};