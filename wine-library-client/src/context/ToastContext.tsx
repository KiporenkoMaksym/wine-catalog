import React, { createContext, useContext, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, ShoppingBag } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import './Toast.scss';

export interface ToastWineItem {
  id: string | number;
  name: string;
  price: number;
  image?: string;
  region?: string;
  year?: number;
}

interface ToastNotification {
  uid: number;
  wine: ToastWineItem;
}

interface ToastContextValue {
  showCartToast: (wine: ToastWineItem) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const { t, lang } = useLanguage();

  const removeToast = useCallback((uid: number) => {
    setToasts((prev) => prev.filter((item) => item.uid !== uid));
  }, []);

  const showCartToast = useCallback((wine: ToastWineItem) => {
    const uid = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { uid, wine }]);

    setTimeout(() => {
      removeToast(uid);
    }, 4000);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ showCartToast }}>
      {children}

      <div className="toast-container" aria-live="polite">
        {toasts.map(({ uid, wine }) => (
          <div key={uid} className="wine-toast">
            <div className="wine-toast__badge">
              <Check size={14} />
            </div>

            {wine.image && (
              <div className="wine-toast__thumb">
                <img src={wine.image} alt={wine.name} />
              </div>
            )}

            <div className="wine-toast__body">
              <span className="wine-toast__status">{t('addedToCart')}</span>
              <h4 className="wine-toast__title">{wine.name}</h4>
              <div className="wine-toast__meta">
                <span>{wine.price} ₴</span>
                <Link
                  to="/cart"
                  className="wine-toast__link"
                  onClick={() => removeToast(uid)}
                >
                  <ShoppingBag size={12} /> {t('checkout')}
                </Link>
              </div>
            </div>

            <button
              type="button"
              className="wine-toast__close"
              onClick={() => removeToast(uid)}
              aria-label={lang === 'uk' ? 'Закрити сповіщення' : 'Close notification'}
            >
              <X size={16} />
            </button>

            <div className="wine-toast__progress" />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};