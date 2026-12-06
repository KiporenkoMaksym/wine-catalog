import React, { useEffect, useState } from 'react';
import { ShieldAlert, Wine } from 'lucide-react';
import './AgeGateModal.scss';

const STORAGE_KEY = 'wine_library_age_verified';

export const AgeGateModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDenied, setIsDenied] = useState(false);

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
        <div className="age-gate__logo">
          <Wine size={30} />
          <span>ВИННА БІБЛІОТЕКА</span>
        </div>

        {!isDenied ? (
          <>
            <div className="age-gate__badge">18+</div>
            <h2 id="age-gate-title" className="age-gate__title">
              Підтвердіть ваш вік
            </h2>
            <p className="age-gate__text">
              Інформація на сайті призначена виключно для повнолітніх осіб. Будь ласка, підтвердіть,
              що вам уже виповнилося 18 років.
            </p>

            <div className="age-gate__actions">
              <button type="button" className="age-gate__btn-confirm" onClick={handleConfirm}>
                Так, мені вже є 18
              </button>
              <button type="button" className="age-gate__btn-deny" onClick={handleDeny}>
                Ні, мені менше 18
              </button>
            </div>
          </>
        ) : (
          <div className="age-gate__denied">
            <ShieldAlert size={36} />
            <h2>Доступ обмежено</h2>
            <p>
              Вибачте, перегляд каталогу та замовлення алкогольної продукції дозволені лише особам,
              які досягли 18-річного віку.
            </p>
            <button
              type="button"
              className="age-gate__btn-deny"
              onClick={() => setIsDenied(false)}
            >
              Повернутися назад
            </button>
          </div>
        )}
      </div>
    </div>
  );
};