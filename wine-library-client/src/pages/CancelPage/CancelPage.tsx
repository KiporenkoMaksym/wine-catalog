import React from 'react';
import { Link } from 'react-router-dom';
import { XCircle, ArrowLeft } from 'lucide-react';
import '../PaymentResultPage.scss';

export const CancelPage: React.FC = () => {
  return (
    <main className="payment-result">
      <div className="payment-result__card">
        <div className="payment-result__icon payment-result__icon--cancel">
          <XCircle size={48} strokeWidth={1.5} />
        </div>

        <div className="payment-result__eyebrow">
          Payment cancelled
        </div>

        <h1>Оплату скасовано</h1>

        <p>
          Платіж не було завершено. Не хвилюйтеся —
          ваші товари залишилися у кошику.
          Ви можете повернутися та спробувати ще раз.
        </p>

        <Link to="/cart" className="payment-result__button">
          <ArrowLeft size={18} />
          Повернутися до кошика
        </Link>
      </div>
    </main>
  );
};