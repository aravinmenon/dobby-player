import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Plus, Check, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ContentCard({ content, showRank, rank }) {
  const { toggleWatchlist, isItemInWatchlist } = useAuth();
  const inWatchlist = isItemInWatchlist(content.content_id);

  const targetUrl = content.content_type === 'SERIES'
    ? `/series/${content.content_id}`
    : `/watch?id=${content.content_id}`;

  return (
    <div className="relative group flex-shrink-0 w-36 sm:w-44 md:w-52 select-none">
      {/* Rank number for Top 10 */}
      {showRank && (
        <span className="absolute -left-3 bottom-0 text-7xl sm:text-8xl font-black text-white/90 drop-shadow-[-3px_0px_0px_#1f80e0] italic select-none pointer-events-none z-10 leading-none">
          {rank}
        </span>
      )}

      <div className={`overflow-hidden rounded-xl bg-zinc-900 border border-white/5 transition-all duration-300 hotstar-card ${showRank ? 'ml-7 sm:ml-8' : ''}`}>
        {/* Poster Image */}
        <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-800">
          <img
            src={content.poster_url || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500'}
            alt={content.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            <span className="bg-black/60 backdrop-blur-md text-[10px] font-bold px-2 py-0.5 rounded text-white border border-white/10 uppercase">
              {content.content_type}
            </span>
          </div>

          <div className="absolute top-2 right-2">
            {content.primary_provider ? (
              <span
                className="text-white font-extrabold text-[8px] sm:text-[9px] px-1.5 py-0.5 rounded shadow flex items-center gap-0.5 tracking-tight uppercase"
                style={{
                  backgroundColor: content.primary_provider.toLowerCase().includes('netflix')
                    ? '#E50914'
                    : content.primary_provider.toLowerCase().includes('hotstar')
                    ? '#1F80E0'
                    : content.primary_provider.toLowerCase().includes('jio')
                    ? '#D9008D'
                    : '#00A8E1'
                }}
              >
                {content.primary_provider}
              </span>
            ) : (
              <span className="bg-[#00ed82] text-black font-extrabold text-[9px] px-1.5 py-0.5 rounded shadow">
                FREE
              </span>
            )}
          </div>

          {/* Hover overlay with quick actions */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Link
                to={targetUrl}
                className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center hover:bg-[#00ed82] transition-colors shadow-lg"
                title="Watch Now"
              >
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </Link>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  toggleWatchlist(content.content_id);
                }}
                className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${inWatchlist
                    ? 'border-[#00ed82] bg-[#00ed82]/20 text-[#00ed82]'
                    : 'border-white/40 bg-black/40 text-white hover:border-white'
                  }`}
                title={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
              >
                {inWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </button>
            </div>

            <h3 className="text-xs font-bold text-white line-clamp-1">{content.title}</h3>
            <div className="flex items-center space-x-2 text-[10px] text-zinc-300 mt-1">
              <div className="flex items-center text-amber-400 font-bold">
                <Star className="w-3 h-3 fill-amber-400 mr-0.5" />
                <span>{content.rating || '8.5'}</span>
              </div>
              <span>•</span>
              <span>{content.release_year || '2024'}</span>
              <span>•</span>
              <span>{content.age_rating || 'U/A'}</span>
            </div>
          </div>
        </div>

        {/* Minimal Bottom Title Label (visible always) */}
        <div className="p-2 sm:p-2.5">
          <h4 className="text-xs font-semibold text-zinc-200 truncate">{content.title}</h4>
          <p className="text-[10px] text-zinc-400 truncate mt-0.5">
            {content.genres ? content.genres.join(', ') : content.language_name || 'Free Streaming'}
          </p>
        </div>
      </div>
    </div>
  );
}
