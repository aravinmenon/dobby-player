import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Film, Tv, Trophy, Sparkles, User, LogOut, Compass, Cast } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, setIsAuthModalOpen, logoutUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Movies', path: '/movies', icon: Film },
    { label: 'TV Series', path: '/series', icon: Tv },
    { label: 'Sports', path: '/sports', icon: Trophy, isLive: true },
    { label: 'Cast TV', path: '/cast', icon: Cast },
    { label: 'Explore', path: '/search', icon: Compass },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0f1014]/90 backdrop-blur-md border-b border-white/5 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        
        {/* Brand Logo & Nav items */}
        <div className="flex items-center space-x-8">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#1f80e0] to-[#00ed82] flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-white to-blue-300 bg-clip-text text-transparent">
                Stream<span className="text-[#00ed82]">Star</span>
              </span>
              <span className="text-[9px] font-semibold tracking-widest uppercase text-emerald-400 -mt-1">
                100% Free OTT
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium transition-colors flex items-center space-x-1.5 py-1 ${
                    active ? 'text-white border-b-2 border-[#1f80e0]' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.icon && <item.icon className="w-4 h-4" />}
                  <span>{item.label}</span>
                  {item.isLive && (
                    <span className="bg-red-600 text-[10px] font-bold px-1.5 py-0.2 rounded-full uppercase animate-pulse">
                      Live
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Search Bar & User Actions */}
        <div className="flex items-center space-x-4">
          <form onSubmit={handleSearchSubmit} className="relative hidden sm:block">
            <input
              type="text"
              placeholder="Search movies, series, sports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-zinc-800/80 border border-zinc-700/60 rounded-full pl-9 pr-4 py-1.5 text-xs text-white placeholder-zinc-400 focus:outline-none focus:border-[#1f80e0] focus:ring-1 focus:ring-[#1f80e0] w-52 md:w-64 transition-all"
            />
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2 pointer-events-none" />
          </form>

          {/* 100% Free Badge */}
          <div className="hidden lg:flex items-center space-x-1.5 bg-gradient-to-r from-emerald-950/60 to-emerald-800/40 border border-emerald-500/40 text-emerald-300 px-3 py-1 rounded-full text-xs font-semibold shadow-inner">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Free Access</span>
          </div>

          {/* User Profile / Login */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-2 p-1 rounded-full hover:bg-zinc-800 transition"
              >
                <img
                  src={user.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                  alt={user.full_name}
                  className="w-8 h-8 rounded-full border border-blue-500/40 object-cover"
                />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#16181f] border border-zinc-800 rounded-xl shadow-2xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-zinc-800">
                    <p className="text-xs font-bold text-white truncate">{user.full_name}</p>
                    <p className="text-[10px] text-zinc-400 truncate">{user.email || user.mobile}</p>
                  </div>
                  <Link
                    to="/profile"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center space-x-2 px-4 py-2 text-xs text-zinc-300 hover:bg-zinc-800/60 hover:text-white"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>My Space (Watchlist)</span>
                  </Link>
                  <button
                    onClick={() => {
                      logoutUser();
                      setDropdownOpen(false);
                    }}
                    className="w-full text-left flex items-center space-x-2 px-4 py-2 text-xs text-red-400 hover:bg-zinc-800/60 hover:text-red-300"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="bg-gradient-to-r from-[#1f80e0] to-[#1268b8] hover:from-[#268eff] hover:to-[#1778d4] text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg transition active:scale-95"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
