import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { AgeGateModal } from './components/AgeGateModal/AgeGateModal';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { CartPage } from './pages/CartPage/CartPage';
import { CatalogPage } from './pages/CatalogPage/CatalogPage';
import { HomePage } from './pages/HomePage/HomePage';
import { WineDetailsPage } from './pages/WineDetailsPage/WineDetailsPage';

export const App: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AgeGateModal />
      <Header />

      <div style={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/catalog/:id" element={<WineDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
};

export default App;
