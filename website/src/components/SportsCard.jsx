import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Radio, Calendar, Trophy } from 'lucide-react';

export default function SportsCard({ sport }) {
  const isLive = sport.event_status === 'LIVE';

  return (
    <div className="relative group flex-shrink-0 w-72 sm:w-80 md:w-96 select-none">
      <div className="overflow-hidden rounded-2xl bg-zinc-900 border border-white/5 transition-all duration-300 hotstar-card">
        {/* Banner with stadium backdrop */}
        <div className="relative aspect-video w-full overflow-hidden bg-zinc-800">
          <img
            src={sport.poster_url || 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=800'}
            alt={sport.event_title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 brightness-90"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#16181f] via-black/40 to-black/20" />

          {/* Status Badge */}
          <div className="absolute top-3 left-3 flex items-center space-x-2">
            {isLive ? (
              <span className="flex items-center space-x-1.5 bg-red-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider animate-pulse shadow-lg">
                <Radio className="w-3 h-3 animate-spin" />
                <span>LIVE</span>
              </span>
            ) : (
              <span className="flex items-center space-x-1 bg-zinc-800/80 backdrop-blur-md text-zinc-300 text-[10px] font-semibold px-2 py-0.5 rounded border border-white/10">
                <Calendar className="w-3 h-3 text-[#1f80e0]" />
                <span>UPCOMING</span>
              </span>
            )}
            <span className="bg-black/60 text-white text-[10px] font-bold px-2 py-0.5 rounded border border-white/10 uppercase">
              {sport.sport_name}
            </span>
          </div>

          <div className="absolute top-3 right-3">
            <span className="bg-[#00ed82] text-black font-extrabold text-[10px] px-2 py-0.5 rounded shadow">
              FREE LIVE
            </span>
          </div>

          {/* Teams / Scorecard overlay */}
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex items-center justify-between bg-black/70 backdrop-blur-md p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center space-x-2 truncate">
                {sport.team_one_logo && (
                  <img src={sport.team_one_logo} alt={sport.team_one} className="w-6 h-6 rounded-full bg-white/10 p-0.5" />
                )}
                <span className="text-xs font-bold text-white truncate">{sport.team_one}</span>
              </div>
              <span className="text-[11px] font-bold text-[#00ed82] px-2">VS</span>
              <div className="flex items-center space-x-2 truncate justify-end">
                <span className="text-xs font-bold text-white truncate">{sport.team_two}</span>
                {sport.team_two_logo && (
                  <img src={sport.team_two_logo} alt={sport.team_two} className="w-6 h-6 rounded-full bg-white/10 p-0.5" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Details & Live Watch Button */}
        <div className="p-3 sm:p-4 bg-[#16181f]">
          <h4 className="text-sm font-bold text-zinc-100 truncate mb-1">{sport.event_title}</h4>
          <p className="text-xs font-semibold text-amber-400 truncate mb-3">
            {sport.score_info || 'Match will begin shortly'}
          </p>

          <Link
            to={`/watch?sport_id=${sport.event_id}`}
            className={`w-full flex items-center justify-center space-x-2 py-2 rounded-xl text-xs font-bold transition shadow-md ${
              isLive
                ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white'
                : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200'
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isLive ? 'Watch Live Stream' : 'Set Reminder'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
