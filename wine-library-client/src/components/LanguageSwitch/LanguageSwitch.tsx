import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './LanguageSwitch.scss';

interface LanguageSwitchProps {
  className?: string;
}

export const LanguageSwitch: React.FC<LanguageSwitchProps> = ({ className = '' }) => {
  const { lang, setLang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <div
      className={`lang-toggle ${isEn ? 'is-en' : ''} ${className}`.trim()}
      role="group"
      aria-label="Language switcher"
    >
      <span className="lang-toggle__thumb" aria-hidden="true" />

      <button
        type="button"
        className={`lang-toggle__option ${!isEn ? 'is-active' : ''}`}
        onClick={() => setLang('uk')}
        aria-pressed={!isEn}
      >
        UA
      </button>

      <button
        type="button"
        className={`lang-toggle__option ${isEn ? 'is-active' : ''}`}
        onClick={() => setLang('en')}
        aria-pressed={isEn}
      >
        EN
      </button>
    </div>
  );
};