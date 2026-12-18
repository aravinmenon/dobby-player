import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import VideoPlayer from '../components/VideoPlayer';
import ContentCard from '../components/ContentCard';
import { Star, Plus, Check, Share2, Play, Sparkles, ExternalLink, ShieldCheck, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function PlayerPage() {
  const [searchParams] = useSearchParams();
  const contentId = searchParams.get('id');
  const sportId = searchParams.get('sport_id');
  const episodeId = searchParams.get('episode');
  const freeId = searchParams.get('free');

  const [content, setContent] = useState(null);
  const [sport, setSport] = useState(null);
  const [streamUrl, setStreamUrl] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);

  const { toggleWatchlist, isItemInWatchlist } = useAuth();

  useEffect(() => {
    const loadMedia = async () => {
      setLoading(true);
      try {
        if (freeId) {
          const raw = sessionStorage.getItem('free_watch_item');
          const item = raw ? JSON.parse(raw) : null;
          if (item && item.stream_url) {
            setContent({
              content_id: item.id,
              title: item.title,
              description: item.description,
              language_name: item.language,
              release_year: item.year,
              rating: item.rating,
              genres: item.genres || [],
              poster_url: item.poster_url,
              stream_url: item.stream_url,
              source_name: item.source,
              is_free: true
            });
            setStreamUrl(item.stream_url);
            setTitle(item.title);
          }
        } else if (contentId) {
          const res = await api.getMovieById(contentId);
          if (res.success) {
            setContent(res.data);
            setStreamUrl(res.data.stream_url || 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8');
            setTitle(res.data.title);
          }
        } else if (sportId) {
          const res = await api.getSportsById(sportId);
          if (res.success) {
            setSport(res.data);
            setStreamUrl(res.data.stream_url || 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8');
            setTitle(res.data.event_title);
          }
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadMedia();
  }, [contentId, sportId, freeId]);

  const handleProgress = (currentTime, duration) => {
    if (contentId && currentTime > 5) {
      api.savePlaybackProgress({
        content_id: contentId,
        episode_id: episodeId || null,
        playback_seconds: Math.floor(currentTime),
        duration_seconds: Math.floor(duration)
      }).catch(() => { });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f1014] flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-4 border-zinc-700 border-t-[#00ed82] animate-spin" />
      </div>
    );
  }

  const inWatchlist = contentId ? isItemInWatchlist(contentId) : false;
  const externalProviders = content?.external_providers || [];
  const primaryProvider = externalProviders.length > 0
    ? externalProviders[0]
    : (content?.is_external || content?.primary_provider
      ? {
          provider_name: content.primary_provider || 'Amazon Prime Video',
          provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png',
          brand_color: '#00A8E1',
          external_movie_url: content.external_movie_url || 'https://www.primevideo.com/',
          badge_text: `Watch full movie on ${content.primary_provider || 'Prime Video'}`,
          availability_status: 'AVAILABLE'
        }
      : null);

  return (
    <div className="min-h-screen bg-[#0f1014] text-white pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Video Player Container */}
      <div className="mb-6">
        {primaryProvider && (
          <div className="mb-2 px-3 py-1.5 rounded-lg bg-[#00A8E1]/15 border border-[#00A8E1]/30 flex items-center justify-between text-xs text-[#00A8E1] font-semibold">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Official Announcement Teaser & Trailer Preview</span>
            </span>
            <span className="text-[11px] text-zinc-400">Full movie streaming exclusively via official partner</span>
          </div>
        )}
        <VideoPlayer
          streamUrl={streamUrl}
          title={title}
          onProgress={handleProgress}
        />
      </div>

      {/* Media Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 mb-1.5">
                {primaryProvider ? (
                  <span className="bg-[#00A8E1] text-white font-extrabold text-[10px] px-2 py-0.5 rounded shadow">
                    EXTERNAL PROVIDER
                  </span>
                ) : (
                  <span className="bg-[#00ed82] text-black font-extrabold text-[10px] px-2 py-0.5 rounded shadow">
                    100% FREE STREAM
                  </span>
                )}

                {sport && (
                  <span className="bg-red-600 text-white font-black text-[10px] px-2 py-0.5 rounded uppercase animate-pulse">
                    {sport.event_status}
                  </span>
                )}
                {content && (
                  <span className="bg-zinc-800 text-zinc-300 font-semibold text-[10px] px-2 py-0.5 rounded border border-white/10 uppercase">
                    {content.content_type}
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">{title}</h1>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              {contentId && (
                <button
                  onClick={() => toggleWatchlist(contentId)}
                  className={`flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-bold border transition ${inWatchlist
                    ? 'border-[#00ed82] bg-[#00ed82]/20 text-[#00ed82]'
                    : 'border-zinc-700 bg-zinc-800/80 text-white hover:bg-zinc-700'
                    }`}
                >
                  {inWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>{inWatchlist ? 'Watchlist' : 'Add to Watchlist'}</span>
                </button>
              )}

              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Streaming link copied to clipboard!');
                }}
                className="p-2 rounded-full border border-zinc-700 bg-zinc-800 text-zinc-300 hover:text-white"
                title="Share"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* External Streaming Provider Card (e.g. Amazon Prime Video) */}
          {primaryProvider && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#001f3f]/80 via-[#001428] to-[#0a192f] border border-[#00A8E1]/40 shadow-xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-black/60 flex items-center justify-center p-2 border border-white/10 shadow-inner">
                    <img
                      src={primaryProvider.provider_logo || 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png'}
                      alt={primaryProvider.provider_name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#00A8E1] flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Official Streaming Partner</span>
                    </div>
                    <h3 className="text-base font-black text-white">{primaryProvider.provider_name}</h3>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex items-center space-x-2 px-5 py-2.5 rounded-full bg-[#00ed82] hover:bg-[#00d674] text-black font-extrabold text-sm shadow-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Play Official Trailer</span>
                  </button>

                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#00A8E1]/20 text-[#00A8E1] border border-[#00A8E1]/30 uppercase tracking-wide">
                    {(primaryProvider.availability_status || 'AVAILABLE').replace('_', ' ')}
                  </span>
                  <button
                    onClick={() => window.open(primaryProvider.external_movie_url, '_blank', 'noopener,noreferrer')}
                    style={{
                      backgroundColor: primaryProvider.brand_color || (
                        primaryProvider.provider_name?.toLowerCase().includes('netflix') ? '#E50914' :
                          primaryProvider.provider_name?.toLowerCase().includes('hotstar') ? '#1F80E0' :
                            primaryProvider.provider_name?.toLowerCase().includes('jio') ? '#D9008D' : '#00A8E1'
                      )
                    }}
                    className="flex items-center space-x-2 px-6 py-2.5 rounded-full text-white font-extrabold text-sm shadow-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>{primaryProvider.badge_text || `Watch on ${primaryProvider.provider_name}`}</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Compliance & Verification Info Box */}
              <div className="flex items-start space-x-2 text-[11px] text-zinc-300 bg-black/50 p-3 rounded-xl border border-white/5 leading-relaxed">
                <Info className="w-4 h-4 text-[#00A8E1] flex-shrink-0 mt-0.5" />
                <p>
                  <strong className="text-white">Official Provider Integration:</strong> StreamStar respects digital copyright and does not host, extract, or redistribute {primaryProvider.provider_name} protected streams. Tapping <em>"{primaryProvider.badge_text || `Watch on ${primaryProvider.provider_name}`}"</em> opens the official verified movie page on {primaryProvider.provider_name}. Valid {primaryProvider.provider_name} subscription or rental may be required.
                </p>
              </div>

              {/* Additional Providers if more than one */}
              {externalProviders.length > 1 && (
                <div className="pt-2 border-t border-white/10 flex items-center gap-3 text-xs text-zinc-400">
                  <span>Also available on:</span>
                  <div className="flex items-center gap-2">
                    {externalProviders.slice(1).map((p) => (
                      <button
                        key={p.link_id}
                        onClick={() => window.open(p.external_movie_url, '_blank', 'noopener,noreferrer')}
                        className="flex items-center gap-1.5 px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-white font-medium transition"
                      >
                        <img src={p.provider_logo} alt={p.provider_name} className="w-3.5 h-3.5 object-contain" />
                        <span>{p.provider_name}</span>
                        <ExternalLink className="w-3 h-3 text-zinc-400" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Meta specs */}
          {content && (
            <div className="flex items-center space-x-3 text-xs text-zinc-400">
              <div className="flex items-center text-amber-400 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" />
                <span>{content.rating}</span>
              </div>
              <span>•</span>
              <span>{content.release_year}</span>
              <span>•</span>
              <span>{content.duration_minutes ? `${content.duration_minutes} mins` : 'Series'}</span>
              <span>•</span>
              <span>{content.language_name}</span>
              <span>•</span>
              <span className="px-1.5 py-0.5 bg-zinc-800 rounded border border-zinc-700">{content.age_rating}</span>
            </div>
          )}

          {sport && (
            <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-amber-400 font-semibold text-sm">
              Live Scoreboard: {sport.score_info}
            </div>
          )}

          {/* Description */}
          <p className="text-zinc-300 text-sm leading-relaxed">
            {content?.description || 'Enjoy live broadcast with multi-quality adaptive streaming.'}
          </p>

          {/* Cast, Director & Crew */}
          {content && (content.director || content.cast || content.music) && (
            <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 text-xs space-y-1.5">
              {content.director && (
                <p><span className="text-zinc-400 font-semibold">Director:</span> <span className="text-white font-medium">{content.director}</span></p>
              )}
              {content.cast && (
                <p><span className="text-zinc-400 font-semibold">Starring:</span> <span className="text-white font-medium">{content.cast}</span></p>
              )}
              {content.music && (
                <p><span className="text-zinc-400 font-semibold">Music Director:</span> <span className="text-white font-medium">{content.music}</span></p>
              )}
            </div>
          )}

          {content?.genres && (
            <div className="flex items-center space-x-2 pt-1">
              <span className="text-xs text-zinc-500 font-medium">Genres:</span>
              {content.genres.map((g) => (
                <span key={g} className="text-xs bg-zinc-800/80 text-zinc-300 px-2.5 py-1 rounded-full border border-zinc-700/60">
                  {g}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar: More Like This */}
        <div>
          <h3 className="text-base font-bold text-white mb-4">Recommended For You</h3>
          <div className="space-y-3">
            {content?.related && content.related.map((item) => (
              <Link
                key={item.content_id}
                to={`/watch?id=${item.content_id}`}
                className="flex items-center space-x-3 p-2 rounded-xl bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800 transition group"
              >
                <img
                  src={item.poster_url}
                  alt={item.title}
                  className="w-16 h-20 object-cover rounded-lg group-hover:scale-105 transition"
                />
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-[#00ed82] transition line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-[10px] text-zinc-400 mt-1">{item.release_year} • {item.genres?.join(', ')}</p>
                  <span className="inline-block mt-1 text-[9px] font-black bg-[#00ed82]/20 text-[#00ed82] px-1.5 py-0.5 rounded">
                    {item.primary_provider ? 'PRIME VIDEO' : 'FREE'}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
