import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { DarshanPage } from './pages/DarshanPage';
import { SevasPage } from './pages/SevasPage';
import { AccommodationPage } from './pages/AccommodationPage';
import { EHundiPage } from './pages/EHundiPage';
import { HistoryPage } from './pages/HistoryPage';
import { TendersPage } from './pages/TendersPage';
import { AccountPage } from './pages/AccountPage';
import { TimingsPage } from './pages/TimingsPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);
  return null;
}

export function App() {
  return (
    <AppProvider>
      <HashRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/timings" element={<TimingsPage />} />
            <Route path="/darshan" element={<DarshanPage />} />
            <Route path="/sevas" element={<SevasPage />} />
            <Route path="/accommodation" element={<AccommodationPage />} />
            <Route path="/ehundi" element={<EHundiPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/tenders" element={<TendersPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppProvider>
  );
}

export default App;
