import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Mail, MapPin, Phone, Send, Wine } from 'lucide-react';
import './Footer.scss';

export const Footer: React.FC = () => {
  return (
    <footer id="contacts" className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__logo">
            <Wine size={24} />
            <span>ВИННА БІБЛІОТЕКА</span>
          </Link>
          <p>
            Персональний гід у світі авторських вин. Допомагаємо обрати ідеальну пляшку для події,
            вечері або подарунка без зайвої складності.
          </p>

          <div className="site-footer__socials">
            <a
              href="https://t.me/+380991234567"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__social-btn"
              aria-label="Написати в Telegram"
            >
              <Send size={15} />
              <span>Telegram сомельє</span>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__social-btn"
              aria-label="Instagram"
            >
              <span>Instagram</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="site-footer__col">
          <h4>Навігація</h4>
          <ul>
            <li>
              <Link to="/">Головна</Link>
            </li>
            <li>
              <a href="/#sommelier">Віртуальний сомельє</a>
            </li>
            <li>
              <Link to="/catalog">Каталог вин</Link>
            </li>
            <li>
              <Link to="/cart">Кошик замовлення</Link>
            </li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h4>Контакти та дегустації</h4>
          <ul className="site-footer__contacts">
            <li>
              <a
                href="https://maps.google.com/?q=Чортків,+вул.+Січинського"
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__contact-link"
              >
                <MapPin size={16} />
                <span>м. Чортків, вул. Січинського</span>
              </a>
            </li>
            <li>
              <a href="tel:+380991234567" className="site-footer__contact-link">
                <Phone size={16} />
                <span>+38 (099) 123-45-67</span>
              </a>
            </li>
            <li>
              <a href="mailto:sommelier@winelibrary.ua" className="site-footer__contact-link">
                <Mail size={16} />
                <span>sommelier@winelibrary.ua</span>
              </a>
            </li>
            <li className="site-footer__schedule">
              <Clock size={16} />
              <span>Щодня: 11:00 – 22:00</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <span>© {new Date().getFullYear()} Винна Бібліотека. Усі права захищено.</span>
        <span>Надмірне споживання алкоголю шкідливе для вашого здоров’я (18+).</span>
      </div>
    </footer>
  );
};