import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Gift, Minus, Plus, Trash2, Truck } from 'lucide-react';
import { winesApi } from '../../api/winesApi';
import { useLanguage } from '../../context/LanguageContext';
import {
  clearCart,
  getLineId,
  removeFromCart,
  updateQuantity,
} from '../../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import './CartPage.scss';

type GiftWrapOption = 'none' | 'kraft' | 'wood';

const FREE_SHIPPING_THRESHOLD = 2500;

const GIFT_WRAP_PRICES: Record<GiftWrapOption, number> = {
  none: 0,
  kraft: 120,
  wood: 290,
};

export const CartPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);
  const { t } = useLanguage();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [comment, setComment] = useState('');
  const [giftWrap, setGiftWrap] = useState<GiftWrapOption>('none');
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const itemsSubtotal = items.reduce(
    (sum, item) => sum + item.wine.price * item.quantity,
    0
  );
  const giftWrapPrice = GIFT_WRAP_PRICES[giftWrap];
  const totalAmount = itemsSubtotal + giftWrapPrice;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - itemsSubtotal);
  const isFreeShipping = remainingForFreeShipping === 0;
  const shippingProgress = Math.min(100, (itemsSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitized = e.target.value.replace(/[^\d+\s()-]/g, '');
    setPhone(sanitized);
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !deliveryAddress.trim()) return;

    setSubmitting(true);
    try {
      const wrapNote =
        giftWrap !== 'none' ? `[Пакування: ${giftWrap} (+${giftWrapPrice} ₴)] ` : '';

      const response = await winesApi.createOrder({
        customerName,
        phone,
        deliveryAddress,
        comment: `${wrapNote}${comment}`.trim(),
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

      {/* Прогрес-бар безкоштовної доставки */}
      <div className={`shipping-bar ${isFreeShipping ? 'is-unlocked' : ''}`}>
        <div className="shipping-bar__top">
          <Truck size={18} />
          <span>
            {isFreeShipping
              ? t('freeShippingUnlocked')
              : t('freeShippingRemaining').replace(
                  '{amount}',
                  String(remainingForFreeShipping)
                )}
          </span>
        </div>
        <div className="shipping-bar__track">
          <div
            className="shipping-bar__fill"
            style={{ width: `${shippingProgress}%` }}
          />
        </div>
      </div>

      <div className="cart-page__grid">
        <div className="cart-items">
          {items.map((item) => {
            const { wine, quantity } = item;
            const lineId = getLineId(item);

            return (
              <div key={lineId} className="cart-item">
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
                    onClick={() =>
                      dispatch(updateQuantity({ lineId, quantity: quantity - 1 }))
                    }
                  >
                    <Minus size={16} />
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(updateQuantity({ lineId, quantity: quantity + 1 }))
                    }
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <div className="cart-item__total">{wine.price * quantity} ₴</div>

                <button
                  type="button"
                  className="cart-item__remove"
                  onClick={() => dispatch(removeFromCart(lineId))}
                  aria-label={t('cartRemoveLabel')}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            );
          })}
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
              inputMode="tel"
              required
              pattern="[0-9+\s()-]{10,20}"
              maxLength={20}
              placeholder="+380 (__) ___-__-__"
              value={phone}
              onChange={handlePhoneChange}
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

          {/* Вибір подарункового пакування */}
          <div className="gift-wrap-box">
            <span className="gift-wrap-box__label">
              <Gift size={15} /> {t('giftWrapTitle')}
            </span>

            {(['none', 'kraft', 'wood'] as GiftWrapOption[]).map((option) => (
              <label
                key={option}
                className={`gift-wrap-option ${giftWrap === option ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="giftWrap"
                  checked={giftWrap === option}
                  onChange={() => setGiftWrap(option)}
                />
                <span>
                  {option === 'none' && t('giftWrapNone')}
                  {option === 'kraft' && t('giftWrapKraft')}
                  {option === 'wood' && t('giftWrapWood')}
                </span>
              </label>
            ))}
          </div>

          <label>
            <span>{t('checkoutCommentLabel')}</span>
            <textarea
              rows={2}
              placeholder={t('checkoutCommentPlaceholder')}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </label>

          <div className="cart-checkout__breakdown">
            <div>
              <span>{t('checkoutSubtotalLabel')}</span>
              <span>{itemsSubtotal} ₴</span>
            </div>
            {giftWrapPrice > 0 && (
              <div>
                <span>{t('checkoutGiftWrapSummary')}</span>
                <span>+{giftWrapPrice} ₴</span>
              </div>
            )}
            <div>
              <span>{t('checkoutDeliveryLabel')}</span>
              <span className={isFreeShipping ? 'text-gold' : ''}>
                {isFreeShipping ? t('checkoutDeliveryFree') : t('checkoutDeliveryTariff')}
              </span>
            </div>
          </div>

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