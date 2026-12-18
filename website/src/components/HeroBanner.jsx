import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Plus, Check, ChevronLeft, ChevronRight, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function HeroBanner({ banners = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { toggleWatchlist, isItemInWatchlist } = useAuth();

  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [banners.length]);

  if (!banners || banners.length === 0) return null;

  const currentBanner = banners[currentIndex] || banners[0];
  const inWatchlist = currentBanner.content_id ? isItemInWatchlist(currentBanner.content_id) : false;

  const getWatchUrl = () => {
    if (currentBanner.content_id) {
      return currentBanner.content_type === 'SERIES'
        ? `/series/${currentBanner.content_id}`
        : `/watch?id=${currentBanner.content_id}`;
    }
    if (currentBanner.sports_id) {
      return `/watch?sport_id=${currentBanner.sports_id}`;
    }
    return '/watch?id=1';
  };

  return (
    <div className="relative w-full h-[65vh] sm:h-[75vh] lg:h-[82vh] overflow-hidden bg-black select-none">
      {/* Background Banner Image with Smooth Crossfade */}
      <div className="absolute inset-0 transition-opacity duration-1000 ease-in-out">
        <img
          src={currentBanner.image_url}
          alt={currentBanner.title}
          className="w-full h-full object-cover object-center filter brightness-95"
        />
        {/* Cinematic OTT Gradient Masks */}
        <div className="absolute inset-0 banner-gradient" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1014] via-transparent to-black/30" />
      </div>

      {/* Content Meta Overlay */}
      <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-16 sm:pb-20 z-20">
        <div className="max-w-2xl">
          
          {/* Badge */}
          <div className="flex items-center space-x-3 mb-3">
            <span className="bg-gradient-to-r from-[#1f80e0] to-[#00ed82] text-black font-extrabold text-[11px] px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-lg">
              {currentBanner.badge_text || 'FREE STREAM'}
            </span>
            <span className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">
              100% Free • No Subscription Needed
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight mb-3 drop-shadow-md">
            {currentBanner.title}
          </h1>

          {/* Subtitle / Description */}
          <p className="text-sm sm:text-base text-zinc-300 font-medium mb-6 line-clamp-2 sm:line-clamp-3 leading-relaxed drop-shadow">
            {currentBanner.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-4">
            <Link
              to={getWatchUrl()}
              className="flex items-center space-x-2.5 bg-white hover:bg-zinc-200 text-black font-bold px-6 py-3 rounded-full shadow-2xl transition transform hover:scale-105 active:scale-95"
            >
              <Play className="w-5 h-5 fill-current" />
              <span className="text-sm sm:text-base">Watch Free</span>
            </Link>

            {currentBanner.content_id && (
              <button
                onClick={() => toggleWatchlist(currentBanner.content_id)}
                className={`flex items-center space-x-2 px-5 py-3 rounded-full font-bold text-sm backdrop-blur-md border transition active:scale-95 ${
                  inWatchlist
                    ? 'border-[#00ed82] bg-[#00ed82]/20 text-[#00ed82]'
                    : 'border-white/30 bg-black/40 text-white hover:bg-white/20'
                }`}
              >
                {inWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{inWatchlist ? 'In Watchlist' : 'Watchlist'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length)}
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md text-white items-center justify-center border border-white/10 z-20 transition"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={() => setCurrentIndex((prev) => (prev + 1) % banners.length)}
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md text-white items-center justify-center border border-white/10 z-20 transition"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 right-8 flex space-x-2 z-20">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'w-8 bg-[#00ed82]' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
