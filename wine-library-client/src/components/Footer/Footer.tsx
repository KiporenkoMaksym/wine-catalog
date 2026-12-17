import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Mail, MapPin, Phone, Send, Wine } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './Footer.scss';

export const Footer: React.FC = () => {
  const { t, lang } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacts" className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__logo">
            <Wine size={24} />
            <span>{t('brandName')}</span>
          </Link>
          <p>{t('footerDesc')}</p>

          <div className="site-footer__socials">
            <a
              href="https://t.me/+380991234567"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__social-btn"
              aria-label={lang === 'uk' ? 'Написати в Telegram' : 'Message on Telegram'}
            >
              <Send size={15} />
              <span>{t('footerTelegram')}</span>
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
          <h4>{t('footerNavHeading')}</h4>
          <ul>
            <li>
              <Link to="/">{t('navHome')}</Link>
            </li>
            <li>
              <Link to="/#sommelier">{t('navSommelier')}</Link>
            </li>
            <li>
              <Link to="/catalog">{t('footerCatalogLink')}</Link>
            </li>
            <li>
              <Link to="/#about">{t('navAbout')}</Link>
            </li>
            <li>
              <Link to="/cart">{t('cartOrder')}</Link>
            </li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h4>{t('footerContactsHeading')}</h4>
          <ul className="site-footer__contacts">
            <li>
              <a
                href="https://maps.google.com/?q=Чортків,+вул.+Січинського"
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__contact-link"
              >
                <MapPin size={16} />
                <span>{t('footerAddress')}</span>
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
              <span>{t('footerSchedule')}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <span>{t('footerCopyright').replace('{year}', String(currentYear))}</span>
        <span>{t('footerDisclaimer')}</span>
      </div>
    </footer>
  );
};