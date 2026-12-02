import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Minus, Plus, Trash2 } from 'lucide-react';
import { winesApi } from '../../api/winesApi';
import { clearCart, removeFromCart, updateQuantity } from '../../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import './CartPage.scss';

export const CartPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);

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
          <h2>Замовлення #{orderNumber} оформлено!</h2>
          <p>
            Дякуємо! Наш менеджер звʼяжеться з вами найближчим часом для підтвердження доставки.
          </p>
          <Link to="/catalog" className="btn-gold">
            Повернутися до каталогу
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container cart-page">
        <div className="cart-success">
          <h2>Ваш кошик порожній</h2>
          <p>Скористайтеся віртуальним сомельє або оберіть вино у каталозі.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Link to="/" className="btn-gold">
              Віртуальний сомельє
            </Link>
            <Link to="/catalog" className="btn-secondary">
              Перейти до каталогу
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h1>Кошик</h1>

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
                  {wine.country} • {wine.price} ₴ / шт.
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
                aria-label="Видалити"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        <form className="cart-checkout" onSubmit={handleOrderSubmit}>
          <h2>Оформлення замовлення</h2>

          <label>
            <span>Імʼя та прізвище *</span>
            <input
              type="text"
              required
              placeholder="Олена Коваленко"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </label>

          <label>
            <span>Телефон *</span>
            <input
              type="tel"
              required
              placeholder="+380 (__) ___-__-__"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>

          <label>
            <span>Місто та відділення Нової Пошти *</span>
            <input
              type="text"
              required
              placeholder="Київ, відділення №12"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
            />
          </label>

          <label>
            <span>Коментар до замовлення</span>
            <textarea
              rows={2}
              placeholder="Наприклад: подарункове пакування"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </label>

          <div className="cart-checkout__summary">
            <span>До сплати:</span>
            <strong>{totalAmount} ₴</strong>
          </div>

          <button type="submit" className="btn-gold" disabled={submitting} style={{ width: '100%' }}>
            {submitting ? 'Оформлюємо...' : 'Підтвердити замовлення'}
          </button>
        </form>
      </div>
    </div>
  );
};