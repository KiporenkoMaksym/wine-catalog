import React, { useEffect, useState } from 'react';
import { Globe, ShieldAlert, Wine } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './AgeGateModal.scss';

const STORAGE_KEY = 'wine_library_age_verified';

export const AgeGateModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDenied, setIsDenied] = useState(false);
  const { t, lang, toggleLang } = useLanguage();

  useEffect(() => {
    const verified = localStorage.getItem(STORAGE_KEY);
    if (verified !== 'true') {
      setIsOpen(true);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleConfirm = () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    setIsOpen(false);
    document.body.style.overflow = '';
  };

  const handleDeny = () => {
    setIsDenied(true);
  };

  if (!isOpen) return null;

  return (
    <div className="age-gate" role="dialog" aria-modal="true" aria-labelledby="age-gate-title">
      <div className="age-gate__backdrop" />

      <div className="age-gate__card">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '4px 10px',
              borderRadius: 6,
              background: 'rgba(212, 175, 55, 0.1)',
              border: '1px solid rgba(212, 175, 55, 0.35)',
              color: '#d4af37',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Globe size={13} />
            <span>{lang === 'uk' ? 'EN' : 'UA'}</span>
          </button>
        </div>

        <div className="age-gate__logo">
          <Wine size={30} />
          <span>{t('brandName')}</span>
        </div>

        {!isDenied ? (
          <>
            <div className="age-gate__badge">18+</div>
            <h2 id="age-gate-title" className="age-gate__title">
              {t('ageGateTitle')}
            </h2>
            <p className="age-gate__text">{t('ageGateText')}</p>

            <div className="age-gate__actions">
              <button type="button" className="age-gate__btn-confirm" onClick={handleConfirm}>
                {t('ageGateConfirmBtn')}
              </button>
              <button type="button" className="age-gate__btn-deny" onClick={handleDeny}>
                {t('ageGateDenyBtn')}
              </button>
            </div>
          </>
        ) : (
          <div className="age-gate__denied">
            <ShieldAlert size={36} />
            <h2>{t('ageGateDeniedTitle')}</h2>
            <p>{t('ageGateDeniedText')}</p>
            <button
              type="button"
              className="age-gate__btn-deny"
              onClick={() => setIsDenied(false)}
            >
              {t('ageGateBackBtn')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};