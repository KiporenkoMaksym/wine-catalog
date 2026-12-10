import React, { useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingBag, Wine, X } from 'lucide-react';
import { useAppSelector } from '../../store/hooks';
import { MobileDrawer } from '../MobileDrawer/MobileDrawer';
import './Header.scss';

export const Header: React.FC = () => {
  const totalCount = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
  };

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="site-header__logo">
            <Wine size={26} />
            <div>
              <span className="site-header__brand">ВИННА БІБЛІОТЕКА</span>
              <small className="site-header__tagline">ПЕРСОНАЛЬНИЙ СОМЕЛЬЄ</small>
            </div>
          </Link>

          <nav className="site-header__nav">
            <NavLink to="/" end>
              Головна
            </NavLink>
            <a href="/#sommelier">Віртуальний сомельє</a>
            <NavLink to="/catalog">Каталог</NavLink>
            <a href="/#about">Про нас</a>
            <a href="/#contacts">Контакти</a>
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
                aria-label="Пошук"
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
                placeholder="Назва, країна, сорт..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchOpen(true)}
                onBlur={handleBlur}
              />

              {searchQuery && (
                <button
                  type="button"
                  className="header-search__clear"
                  onClick={handleClear}
                  aria-label="Очистити"
                >
                  <X size={14} />
                </button>
              )}
            </form>

            <Link to="/cart" className="site-header__cart-btn">
              <ShoppingBag size={18} />
              <span>Кошик</span>
              {totalCount > 0 && <span className="site-header__badge">{totalCount}</span>}
            </Link>

            <button
              type="button"
              className="site-header__burger"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Відкрити меню"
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