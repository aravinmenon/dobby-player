import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import HeroBanner from '../components/HeroBanner';
import ContentCard from '../components/ContentCard';
import SportsCard from '../components/SportsCard';
import { TrendingUp, Trophy, Film, Tv, Play, ChevronRight, RotateCcw, Globe } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const [feed, setFeed] = useState(null);
  const [jioCinemaItems, setJioCinemaItems] = useState([]);
  const [jioHotstarItems, setJioHotstarItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchFeed = async () => {
      try {
        const res = await api.getHomeFeed();
        if (!cancelled && res?.success) {
          setFeed(res.data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        if (!cancelled) setLoading(false);
      }

      // Non-blocking extras (never keep the spinner waiting)
      api.getJioCinemaTrending()
        .then((jioRes) => {
          if (!cancelled && jioRes?.success) setJioCinemaItems(jioRes.data || []);
        })
        .catch(() => {});
      api.getJioHotstarTrending()
        .then((hotstarRes) => {
          if (!cancelled && hotstarRes?.success) setJioHotstarItems(hotstarRes.data || []);
        })
        .catch(() => {});
      api.getFreeWatchAll()
        .then((freeRes) => {
          if (!cancelled && freeRes?.success && freeRes.byLanguage) {
            setFeed((prev) => ({
              ...(prev || {}),
              freeWatchByLanguage: freeRes.byLanguage
            }));
          }
        })
        .catch(() => {});
    };

    fetchFeed();
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f1014] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 rounded-full border-4 border-zinc-700 border-t-[#00ed82] animate-spin" />
          <p className="text-zinc-400 text-sm font-semibold tracking-wide">Loading StreamStar...</p>
        </div>
      </div>
    );
  }

  const {
    heroBanners = [],
    liveSports = [],
    continueWatching = [],
    top10 = [],
    trending = [],
    tamilMovies = [],
    teluguMovies = [],
    kannadaMovies = [],
    malayalamMovies = [],
    hindiMovies = [],
    popularSeries = [],
    englishMovies = [],
    freeWatchByLanguage = {},
    upcomingSports = []
  } = feed || {};

  const freeLangRows = [
    { code: 'ta', label: 'Tamil Free to Watch', accent: 'bg-amber-400' },
    { code: 'te', label: 'Telugu Free to Watch', accent: 'bg-rose-400' },
    { code: 'kn', label: 'Kannada Free to Watch', accent: 'bg-emerald-400' },
    { code: 'ml', label: 'Malayalam Free to Watch', accent: 'bg-cyan-400' },
    { code: 'hi', label: 'Hindi Free to Watch', accent: 'bg-orange-400' },
    { code: 'en', label: 'English Free to Watch', accent: 'bg-indigo-400' }
  ];

  const openFreeItem = (item) => {
    if (item.stream_url && (item.stream_url.includes('youtube') || item.stream_url.includes('.mp4') || item.stream_url.includes('.webm') || item.stream_url.includes('.m3u8'))) {
      sessionStorage.setItem('free_watch_item', JSON.stringify(item));
      navigate(`/watch?free=${encodeURIComponent(item.id)}`);
      return;
    }
    if (item.watch_url) {
      window.open(item.watch_url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1014] text-white pb-16">
      {/* 1. Cinematic Hero Banner Carousel */}
      <HeroBanner banners={heroBanners} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 relative z-30 space-y-10">

        {/* 2. Continue Watching Row (If any watch progress) */}
        {continueWatching.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center space-x-2">
                <RotateCcw className="w-5 h-5 text-[#00ed82]" />
                <span>Continue Watching</span>
              </h2>
            </div>
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-none pt-1">
              {continueWatching.map((item) => (
                <Link
                  key={item.history_id || item.content_id}
                  to={`/watch?id=${item.content_id}`}
                  className="group flex-shrink-0 w-64 bg-zinc-900 border border-white/5 rounded-xl overflow-hidden hover:border-[#00ed82]/40 transition"
                >
                  <div className="relative aspect-video bg-zinc-800">
                    <img
                      src={item.poster_url || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500'}
                      alt={item.content_title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                      <div className="w-10 h-10 rounded-full bg-[#00ed82] text-black flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </div>
                    {/* Progress bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-700">
                      <div
                        className="h-full bg-[#00ed82]"
                        style={{
                          width: `${Math.min(100, item.duration_seconds ? (item.playback_seconds / item.duration_seconds) * 100 : 35)}%`
                        }}
                      />
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="text-xs font-bold text-white group-hover:text-[#00ed82] transition truncate">
                      {item.content_title}
                    </h4>
                    <p className="text-[10px] text-zinc-400 mt-0.5">Resume Playback</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 3. Live Sports Streaming Bar */}
        {liveSports.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping mr-1" />
                <span className="text-red-500 font-black">Live Sports</span>
                <span className="text-xs font-bold bg-red-600/20 text-red-400 px-2 py-0.5 rounded border border-red-500/30 uppercase">
                  Ball-by-Ball Streaming
                </span>
              </h2>
              <Link to="/sports" className="text-xs font-semibold text-zinc-400 hover:text-white flex items-center transition">
                <span>All Matches</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {liveSports.map((sport) => (
                <SportsCard key={sport.event_id} sport={sport} />
              ))}
            </div>
          </section>
        )}

        {/* 4. Top 10 in India Today */}
        {top10.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-amber-400" />
                <span>Top 10 in India Today</span>
              </h2>
            </div>
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-none pt-2">
              {top10.map((item, idx) => (
                <div key={item.content_id} className="relative flex-shrink-0">
                  <span className="absolute -left-3 bottom-0 text-7xl font-black text-white/10 stroke-text select-none pointer-events-none z-10">
                    {idx + 1}
                  </span>
                  <div className="relative z-20">
                    <ContentCard content={item} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. Language catalog rows */}
        {[
          { items: tamilMovies, title: 'Blockbuster Tamil Cinema', accent: 'bg-amber-400' },
          { items: teluguMovies, title: 'Telugu Blockbusters', accent: 'bg-rose-400' },
          { items: kannadaMovies, title: 'Kannada Hits', accent: 'bg-emerald-400' },
          { items: malayalamMovies, title: 'Malayalam Cinema', accent: 'bg-cyan-400' },
          { items: hindiMovies, title: 'Hindi / Bollywood', accent: 'bg-orange-400' }
        ].map((row) =>
          row.items.length > 0 ? (
            <section key={row.title}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center space-x-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${row.accent}`} />
                  <span>{row.title}</span>
                </h2>
              </div>
              <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-none pt-2">
                {row.items.map((item) => (
                  <ContentCard key={item.content_id} content={item} />
                ))}
              </div>
            </section>
          ) : null
        )}

        {/* 5A. Free-to-watch by language (YouTube + Archive + TMDB free/ads) */}
        {freeLangRows.map((row) => {
          const pack = freeWatchByLanguage[row.code];
          const items = pack?.items || [];
          if (!items.length) return null;
          return (
            <section key={`free-${row.code}`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center space-x-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${row.accent}`} />
                  <span>{row.label}</span>
                  {pack?.native && (
                    <span className="text-sm font-semibold text-zinc-400">({pack.native})</span>
                  )}
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#00ed82]/15 text-[#00ed82] border border-[#00ed82]/30 uppercase">
                    100% Free
                  </span>
                </h2>
              </div>
              <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-none pt-2">
                {items.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => openFreeItem(item)}
                    className="flex-shrink-0 w-36 sm:w-44 bg-[#161822] border border-zinc-800/80 rounded-xl overflow-hidden hover:border-[#00ed82]/50 hover:scale-105 transition duration-300 cursor-pointer shadow-lg group"
                  >
                    <div className="relative aspect-[2/3] bg-zinc-900">
                      <img
                        src={item.poster_url || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500'}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-2 left-2">
                        <span className="bg-[#00ed82] text-black font-extrabold text-[8px] px-1.5 py-0.5 rounded shadow uppercase">
                          Free
                        </span>
                      </div>
                    </div>
                    <div className="p-2.5">
                      <h4 className="text-xs font-bold text-white truncate group-hover:text-[#00ed82] transition">
                        {item.title}
                      </h4>
                      <p className="text-[10px] text-zinc-400 truncate mt-0.5">
                        {item.year || '—'} · {item.source || 'Free'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {/* 5B. JioCinema Specials & Free Movies */}
        {jioCinemaItems.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D9008D]" />
                <span className="bg-gradient-to-r from-[#D9008D] to-pink-400 bg-clip-text text-transparent font-black">
                  JioCinema Specials & Free Movies
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#D9008D]/20 text-[#D9008D] border border-[#D9008D]/30 uppercase">
                  Official Integration
                </span>
              </h2>
            </div>
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-none pt-2">
              {jioCinemaItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => window.open(item.external_url, '_blank', 'noopener,noreferrer')}
                  className="flex-shrink-0 w-36 sm:w-44 bg-[#161822] border border-zinc-800/80 rounded-xl overflow-hidden hover:border-[#D9008D]/60 hover:scale-105 transition duration-300 cursor-pointer shadow-lg group"
                >
                  <div className="relative aspect-[2/3] bg-zinc-900">
                    <img
                      src={item.poster_url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <span className="bg-[#D9008D] text-white font-extrabold text-[9px] px-2 py-0.5 rounded shadow">
                        JIOCINEMA
                      </span>
                    </div>
                    {item.is_free && (
                      <div className="absolute bottom-2 left-2">
                        <span className="bg-[#00ed82] text-black font-extrabold text-[8px] px-1.5 py-0.5 rounded shadow uppercase">
                          100% FREE
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-2.5">
                    <h4 className="text-xs font-bold text-white truncate group-hover:text-[#D9008D] transition">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-zinc-400 truncate mt-0.5">
                      {item.release_year} • {item.genres.join(', ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5C. JioHotstar Blockbusters & Hotstar Specials */}
        {jioHotstarItems.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1F80E0]" />
                <span className="bg-gradient-to-r from-[#1F80E0] via-cyan-400 to-amber-300 bg-clip-text text-transparent font-black">
                  JioHotstar Blockbusters & Specials
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#1F80E0]/20 text-[#1F80E0] border border-[#1F80E0]/30 uppercase">
                  Official Integration
                </span>
              </h2>
            </div>
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-none pt-2">
              {jioHotstarItems.map((item) => {
                const targetWatchId = item.content_id || (item.id === 'jh_vikram' ? 11 : item.id === 'jh_brahmastra' ? 12 : null);
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (targetWatchId) {
                        navigate(`/watch?id=${targetWatchId}`);
                      } else {
                        window.open(item.external_url, '_blank', 'noopener,noreferrer');
                      }
                    }}
                    className="flex-shrink-0 w-36 sm:w-44 bg-[#0a192f] border border-[#1F80E0]/30 rounded-xl overflow-hidden hover:border-[#1F80E0] hover:scale-105 transition duration-300 cursor-pointer shadow-lg group relative"
                  >
                    <div className="relative aspect-[2/3] bg-zinc-900">
                      <img
                        src={item.poster_url}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2">
                        <span className="bg-[#1F80E0] text-white font-extrabold text-[9px] px-2 py-0.5 rounded shadow">
                          JIOHOTSTAR
                        </span>
                      </div>
                      {targetWatchId && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                          <div className="w-10 h-10 rounded-full bg-[#00ed82] text-black flex items-center justify-center shadow-lg">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </div>
                        </div>
                      )}
                      {item.is_free && (
                        <div className="absolute bottom-2 left-2">
                          <span className="bg-[#00ed82] text-black font-extrabold text-[8px] px-1.5 py-0.5 rounded shadow uppercase">
                            FREE SPECIAL
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-2.5">
                      <h4 className="text-xs font-bold text-white truncate group-hover:text-[#1F80E0] transition">
                        {item.title}
                      </h4>
                      <p className="text-[10px] text-zinc-400 truncate mt-0.5">
                        {item.release_year} • {item.genres.join(', ')}
                      </p>
                      {targetWatchId && (
                        <span className="inline-block mt-1 text-[9px] font-bold text-[#00ed82]">
                          ▶ Watch in Player
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 6. Trending Movies */}
        {trending.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center space-x-2">
                <Film className="w-5 h-5 text-[#1f80e0]" />
                <span>Popular Movies</span>
              </h2>
              <Link to="/movies" className="text-xs font-semibold text-zinc-400 hover:text-white flex items-center transition">
                <span>Explore Movies</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-none pt-2">
              {trending.map((item) => (
                <ContentCard key={item.content_id} content={item} />
              ))}
            </div>
          </section>
        )}

        {/* 7. Popular Web Series */}
        {popularSeries.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center space-x-2">
                <Tv className="w-5 h-5 text-[#00ed82]" />
                <span>Binge-Worthy Web Series & Episodes</span>
              </h2>
              <Link to="/series" className="text-xs font-semibold text-zinc-400 hover:text-white flex items-center transition">
                <span>Explore Series</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-none pt-2">
              {popularSeries.map((item) => (
                <ContentCard key={item.content_id} content={item} />
              ))}
            </div>
          </section>
        )}

        {/* 8. English & Global Cinema (Tears of Steel, Sintel, Oppenheimer) */}
        {englishMovies.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center space-x-2">
                <Globe className="w-5 h-5 text-indigo-400" />
                <span>English & Global Blockbusters</span>
              </h2>
            </div>
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-none pt-2">
              {englishMovies.map((item) => (
                <ContentCard key={item.content_id} content={item} />
              ))}
            </div>
          </section>
        )}

        {/* 9. Upcoming Sports Fixtures */}
        {upcomingSports.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                <span>Upcoming Sports Matches</span>
              </h2>
            </div>
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-none pt-2">
              {upcomingSports.map((sport) => (
                <SportsCard key={sport.event_id} sport={sport} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
