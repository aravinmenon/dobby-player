import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ott_user');
    return saved ? JSON.parse(saved) : {
      user_id: 2,
      full_name: 'Demo Viewer',
      email: 'user@ottstream.com',
      mobile: '9123456780',
      role: 'USER',
      avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
    };
  });
  
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [watchlistIds, setWatchlistIds] = useState(new Set([2, 4]));

  useEffect(() => {
    if (user) {
      localStorage.setItem('ott_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('ott_user');
      localStorage.removeItem('ott_token');
    }
  }, [user]);

  const loginUser = (userData, token) => {
    setUser(userData);
    if (token) localStorage.setItem('ott_token', token);
    setIsAuthModalOpen(false);
  };

  const logoutUser = () => {
    setUser(null);
    setWatchlistIds(new Set());
    localStorage.removeItem('ott_user');
    localStorage.removeItem('ott_token');
  };

  const toggleWatchlist = async (contentId) => {
    const id = parseInt(contentId, 10);
    const newSet = new Set(watchlistIds);
    if (newSet.has(id)) {
      newSet.delete(id);
      setWatchlistIds(newSet);
      await api.removeFromWatchlist(id);
    } else {
      newSet.add(id);
      setWatchlistIds(newSet);
      await api.addToWatchlist(id);
    }
  };

  const isItemInWatchlist = (contentId) => {
    return watchlistIds.has(parseInt(contentId, 10));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthModalOpen,
        setIsAuthModalOpen,
        loginUser,
        logoutUser,
        toggleWatchlist,
        isItemInWatchlist
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
