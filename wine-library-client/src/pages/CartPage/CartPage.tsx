import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Minus, Plus, Trash2 } from 'lucide-react';
import { winesApi } from '../../api/winesApi';
import { useLanguage } from '../../context/LanguageContext';
import { clearCart, removeFromCart, updateQuantity } from '../../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import './CartPage.scss';

export const CartPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);
  const { t } = useLanguage();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const totalAmount = items.reduce(
    (sum, item) => sum + item.wine.price * item.quantity,
    0
  );

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !deliveryAddress.trim()) return;

    setSubmitting(true);
    try {
      const response = await winesApi.createOrder({
        customerName,
        phone,
        deliveryAddress,
        comment,
        items: items.map((item) => ({
          wineId: item.wine.id,
          quantity: item.quantity,
          price: item.wine.price,
        })),
        totalAmount,
      });

      setOrderNumber(response.orderId);
      dispatch(clearCart());
    } finally {
      setSubmitting(false);
    }
  };

  if (orderNumber) {
    return (
      <div className="container cart-page">
        <div className="cart-success">
          <CheckCircle2 size={56} color="#d4af37" />
          <h2>{t('cartOrderSuccessTitle').replace('{id}', orderNumber)}</h2>
          <p>{t('cartOrderSuccessText')}</p>
          <Link to="/catalog" className="btn-gold">
            {t('cartBackToCatalog')}
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container cart-page">
        <div className="cart-success">
          <h2>{t('cartEmptyTitle')}</h2>
          <p>{t('cartEmptySubtitle')}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Link to="/" className="btn-gold">
              {t('navSommelier')}
            </Link>
            <Link to="/catalog" className="btn-secondary">
              {t('heroCtaSecondary')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h1>{t('cartHeading')}</h1>

      <div className="cart-page__grid">
        <div className="cart-items">
          {items.map(({ wine, quantity }) => (
            <div key={wine.id} className="cart-item">
              <img src={wine.imageUrl} alt={wine.name} />

              <div className="cart-item__info">
                <Link to={`/catalog/${wine.id}`}>
                  <h3>{wine.name}</h3>
                </Link>
                <span>
                  {wine.country} • {wine.price} ₴ / {t('cartPerUnit')}
                </span>
              </div>

              <div className="cart-item__qty">
                <button
                  type="button"
                  onClick={() => dispatch(updateQuantity({ id: wine.id, quantity: quantity - 1 }))}
                >
                  <Minus size={16} />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => dispatch(updateQuantity({ id: wine.id, quantity: quantity + 1 }))}
                >
                  <Plus size={16} />
                </button>
              </div>

              <div className="cart-item__total">{wine.price * quantity} ₴</div>

              <button
                type="button"
                className="cart-item__remove"
                onClick={() => dispatch(removeFromCart(wine.id))}
                aria-label={t('cartRemoveLabel')}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        <form className="cart-checkout" onSubmit={handleOrderSubmit}>
          <h2>{t('checkoutHeading')}</h2>

          <label>
            <span>{t('checkoutNameLabel')}</span>
            <input
              type="text"
              required
              placeholder={t('checkoutNamePlaceholder')}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </label>

          <label>
            <span>{t('checkoutPhoneLabel')}</span>
            <input
              type="tel"
              required
              placeholder="+380 (__) ___-__-__"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>

          <label>
            <span>{t('checkoutAddressLabel')}</span>
            <input
              type="text"
              required
              placeholder={t('checkoutAddressPlaceholder')}
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
            />
          </label>

          <label>
            <span>{t('checkoutCommentLabel')}</span>
            <textarea
              rows={2}
              placeholder={t('checkoutCommentPlaceholder')}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </label>

          <div className="cart-checkout__summary">
            <span>{t('checkoutTotalLabel')}</span>
            <strong>{totalAmount} ₴</strong>
          </div>

          <button type="submit" className="btn-gold" disabled={submitting} style={{ width: '100%' }}>
            {submitting ? t('checkoutSubmitting') : t('checkoutSubmitBtn')}
          </button>
        </form>
      </div>
    </div>
  );
};