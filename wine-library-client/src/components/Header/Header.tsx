import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingBag, Wine, X } from 'lucide-react';
import { useAppSelector } from '../../store/hooks';
import { useLanguage } from '../../context/LanguageContext';
import { MobileDrawer } from '../MobileDrawer/MobileDrawer';
import { LanguageSwitch } from '../LanguageSwitch/LanguageSwitch';
import './Header.scss';


export const Header: React.FC = () => {
  const totalCount = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const { t } = useLanguage();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { pathname, search } = useLocation();
  const urlSearch = new URLSearchParams(search).get('search') ?? '';
  // Секція головної, яка зараз на екрані ('' = верх сторінки)
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('');
      return;
    }

    const sectionIds = ['sommelier', 'about', 'contacts'];
    const headerOffset = 120; // висота sticky-шапки із запасом

    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - headerOffset <= 0) {
          current = id;
        }
      }
      // Футер із контактами може бути занадто низьким, щоб досягти порогу
      if (atBottom) current = 'contacts';

      setActiveSection(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  // Поле пошуку відображає ?search= з URL (чіп × у каталозі, назад/вперед у браузері)
  useEffect(() => {
    if (pathname === '/catalog') {
      setSearchQuery(urlSearch);
    }
  }, [pathname, urlSearch]);

  // Прибирає ?search= з URL каталогу, інші фільтри лишаються
  const clearSearchParam = () => {
    if (pathname !== '/catalog') return;
    const params = new URLSearchParams(search);
    if (!params.has('search')) return;
    params.delete('search');
    navigate({ pathname: '/catalog', search: params.toString() });
  };

  const handleMouseEnter = () => {
    setIsSearchOpen(true);
  };

  const handleMouseLeave = () => {
    if (document.activeElement !== inputRef.current && !searchQuery.trim()) {
      setIsSearchOpen(false);
    }
  };

  const handleBlur = () => {
    if (!searchQuery.trim()) {
      setIsSearchOpen(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/catalog?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/catalog');
    }
  };

  const handleClear = () => {
    setSearchQuery('');
    inputRef.current?.focus();
    clearSearchParam();
  };

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="site-header__logo">
            <Wine size={26} />
            <div>
              <span className="site-header__brand">{t('brandName')}</span>
              <small className="site-header__tagline">{t('brandTagline')}</small>
            </div>
          </Link>

          <nav className="site-header__nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive && !activeSection ? 'active' : '')}
            >
              {t('navHome')}
            </NavLink>
            <a
              href="/#sommelier"
              className={activeSection === 'sommelier' ? 'active' : ''}
            >
              {t('navSommelier')}
            </a>
            <NavLink to="/catalog">{t('navCatalog')}</NavLink>
            <a href="/#about" className={activeSection === 'about' ? 'active' : ''}>
              {t('navAbout')}
            </a>
            <a href="/#contacts" className={activeSection === 'contacts' ? 'active' : ''}>
              {t('navContacts')}
            </a>
          </nav>

          <div className="site-header__actions">
            <form
              className={`header-search ${isSearchOpen ? 'header-search--open' : ''}`}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onSubmit={handleSearchSubmit}
            >
              <button
                type="button"
                className="header-search__btn"
                aria-label="Search"
                onClick={() => {
                  setIsSearchOpen(true);
                  setTimeout(() => inputRef.current?.focus(), 50);
                }}
              >
                <Search size={18} />
              </button>

              <input
                ref={inputRef}
                type="text"
                className="header-search__input"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => {
                  const value = e.target.value;
                  setSearchQuery(value);
                  if (!value.trim()) clearSearchParam();
                }}
                onFocus={() => setIsSearchOpen(true)}
                onBlur={handleBlur}
              />

              {searchQuery && (
                <button
                  type="button"
                  className="header-search__clear"
                  onClick={handleClear}
                  aria-label="Clear"
                >
                  <X size={14} />
                </button>
              )}
            </form>

<LanguageSwitch className="site-header__lang" />

            <Link to="/cart" className="site-header__cart-btn">
              <ShoppingBag size={18} />
              <span>{t('cart')}</span>
              {totalCount > 0 && <span className="site-header__badge">{totalCount}</span>}
            </Link>

            <button
              type="button"
              className="site-header__burger"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        cartCount={totalCount}
      />
    </>
  );
};