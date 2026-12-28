import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  X,
  Wine,
  ChevronDown,
  Phone,
  Send,
  ExternalLink,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';
import { useLanguage, TranslationKey } from '../../context/LanguageContext';
import { LanguageSwitch } from '../LanguageSwitch/LanguageSwitch';
import './MobileDrawer.scss';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartCount: number;
}

const CATALOG_CATEGORIES: { labelKey: TranslationKey; to: string }[] = [
  { labelKey: 'catalogAll', to: '/catalog' },
  { labelKey: 'catalogRed', to: '/catalog?type=red' },
  { labelKey: 'catalogWhite', to: '/catalog?type=white' },
  { labelKey: 'catalogRose', to: '/catalog?type=rose' },
  { labelKey: 'catalogSparkling', to: '/catalog?type=sparkling' },
];

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  cartCount,
}) => {
  const [catalogExpanded, setCatalogExpanded] = useState(true);
  const location = useLocation();
  const { t, lang } = useLanguage();

  useEffect(() => {
    onClose();
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={`drawer-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`mobile-drawer ${isOpen ? 'is-open' : ''}`}
        aria-label={lang === 'uk' ? 'Мобільна навігація' : 'Mobile navigation'}
      >
        <div className="mobile-drawer__header">
          <Link to="/" className="mobile-drawer__logo" onClick={onClose}>
            <Wine size={22} />
            <div>
              <strong>{t('brandName')}</strong>
              <span>{t('brandTagline')}</span>
            </div>
          </Link>

          <div className="mobile-drawer__header-actions">
            <LanguageSwitch />

            <button
              type="button"
              className="mobile-drawer__close"
              onClick={onClose}
              aria-label={lang === 'uk' ? 'Закрити меню' : 'Close menu'}
            >
              <X size={22} />
            </button>
          </div>
        </div>

        <nav className="mobile-drawer__nav">
          <NavLink to="/" end className="mobile-drawer__link">
            {t('navHome')}
          </NavLink>

          <Link to="/#sommelier" className="mobile-drawer__link mobile-drawer__link--accent">
            <Sparkles size={16} /> {t('navSommelier')}
          </Link>

          <div className="mobile-drawer__accordion">
            <button
              type="button"
              className="mobile-drawer__accordion-trigger"
              onClick={() => setCatalogExpanded((prev) => !prev)}
              aria-expanded={catalogExpanded}
            >
              <span>{t('navCatalog')}</span>
              <ChevronDown
                size={18}
                className={catalogExpanded ? 'is-rotated' : ''}
              />
            </button>

            {catalogExpanded && (
              <div className="mobile-drawer__sublinks">
                {CATALOG_CATEGORIES.map((cat) => (
                  <Link key={cat.to} to={cat.to} className="mobile-drawer__sublink">
                    {t(cat.labelKey)}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/#about" className="mobile-drawer__link">
            {t('navAbout')}
          </Link>

          <Link to="/#contacts" className="mobile-drawer__link">
            {t('navContacts')}
          </Link>
        </nav>

        <div className="mobile-drawer__footer">
          <Link to="/cart" className="mobile-drawer__cart-btn">
            <ShoppingBag size={18} />
            <span>{t('cartOrder')}</span>
            {cartCount > 0 && <span className="mobile-drawer__badge">{cartCount}</span>}
          </Link>

          <div className="mobile-drawer__contacts">
            <a href="tel:+380991234567" className="mobile-drawer__phone">
              <Phone size={15} /> +38 (099) 123-45-67
            </a>

            <div className="mobile-drawer__socials">
              <a
                href="https://t.me/"
                target="_blank"
                rel="noreferrer"
                className="mobile-drawer__social-btn"
              >
                <Send size={14} /> Telegram
              </a>
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="mobile-drawer__social-btn"
              >
                <ExternalLink size={14} /> Instagram
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};