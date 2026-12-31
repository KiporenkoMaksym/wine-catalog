import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AgeGateModal } from './components/AgeGateModal/AgeGateModal';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { ToastProvider } from './context/ToastContext';
import { CartPage } from './pages/CartPage/CartPage';
import { CatalogPage } from './pages/CatalogPage/CatalogPage';
import { HomePage } from './pages/HomePage/HomePage';
import { WineDetailsPage } from './pages/WineDetailsPage/WineDetailsPage';
import { LanguageProvider } from './context/LanguageContext';
import { SuccessPage } from './pages/SuccessPage/SuccessPage';
import { CancelPage } from './pages/CancelPage/CancelPage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
    <ToastProvider>
      <ScrollManager />
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <AgeGateModal />
        <Header />

        <div style={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/catalog/:id" element={<WineDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/cancel" element={<CancelPage />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </ToastProvider>
    </LanguageProvider>
  );
};

export default App;
