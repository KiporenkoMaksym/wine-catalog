import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { useAppDispatch } from '../../store/hooks';
import { clearCart } from '../../store/cartSlice';
import '../PaymentResultPage.scss';

export const SuccessPage: React.FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(clearCart());
  }, [dispatch]);

  return (
    <main className="payment-result">
      <div className="payment-result__card">
        <div className="payment-result__icon payment-result__icon--success">
          <CheckCircle size={48} strokeWidth={1.5} />
        </div>

        <div className="payment-result__eyebrow">
          Payment successful
        </div>

        <h1>Дякуємо за замовлення!</h1>

        <p>
          Оплату успішно здійснено. Ваше замовлення прийнято
          в обробку. Незабаром ми зв'яжемося з вами для
          підтвердження деталей доставки.
        </p>

        <Link to="/catalog" className="payment-result__button">
          Повернутися до каталогу
          <ArrowRight size={18} />
        </Link>
      </div>
    </main>
  );
};