import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

import HomePage from './pages/HomePage';
import MoviesPage from './pages/MoviesPage';
import SeriesPage from './pages/SeriesPage';
import SportsPage from './pages/SportsPage';
import SearchPage from './pages/SearchPage';
import PlayerPage from './pages/PlayerPage';
import ProfilePage from './pages/ProfilePage';
import CastTVPage from './pages/CastTVPage';

function AppShell() {
  const location = useLocation();
  const isCast = location.pathname.startsWith('/cast');

  if (isCast) {
    return (
      <Routes>
        <Route path="/cast" element={<CastTVPage />} />
        <Route path="/cast/:code" element={<CastTVPage />} />
      </Routes>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#0f1014] text-white">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/series" element={<SeriesPage />} />
          <Route path="/sports" element={<SportsPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/watch" element={<PlayerPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </main>
      <Footer />
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </BrowserRouter>
  );
}
