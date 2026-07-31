import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import CreatorPage from './pages/CreatorPage';
import CheckoutPage from './pages/CheckoutPage';
import SurprisePage from './pages/SurprisePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/criar" element={<CreatorPage />} />
        <Route path="/checkout/:id" element={<CheckoutPage />} />
        <Route path="/surpresa/:id" element={<SurprisePage />} />
      </Routes>
    </BrowserRouter>
  );
}
