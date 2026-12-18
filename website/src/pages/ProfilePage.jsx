import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Bookmark, Clock, User, LogOut, Film, Trash2, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProfilePage() {
  const { user, logoutUser } = useAuth();
  const [activeTab, setActiveTab] = useState('watchlist'); // 'watchlist' | 'history'
  const [watchlist, setWatchlist] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [wlRes, histRes] = await Promise.all([
          api.getWatchlist(),
          api.getWatchHistory()
        ]);
        if (wlRes.success) setWatchlist(wlRes.data);
        if (histRes.success) setHistory(histRes.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleRemoveWatchlist = async (contentId) => {
    try {
      await api.removeFromWatchlist(contentId);
      setWatchlist(prev => prev.filter(item => item.content_id !== contentId));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1014] text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Profile Card Header */}
      <div className="bg-[#16181f] border border-zinc-800 rounded-3xl p-6 sm:p-8 mb-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <img
            src={user?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
            alt={user?.full_name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#00ed82] object-cover shadow-xl"
          />
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-black text-white">{user?.full_name || 'StreamStar Viewer'}</h1>
              <span className="bg-[#00ed82]/20 text-[#00ed82] text-[10px] font-black px-2 py-0.5 rounded border border-[#00ed82]/40">
                FREE OTT TIER
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-1">{user?.email || user?.mobile || 'viewer@ottstream.com'}</p>
            <p className="text-[11px] text-zinc-500 mt-0.5">Role: {user?.role || 'USER'} • Active Lifetime Access</p>
          </div>
        </div>

        <button
          onClick={logoutUser}
          className="flex items-center space-x-2 bg-zinc-800/80 hover:bg-red-950/60 hover:text-red-300 text-zinc-300 px-4 py-2 rounded-xl text-xs font-semibold border border-zinc-700/60 transition"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-zinc-800 pb-4 mb-6">
        <button
          onClick={() => setActiveTab('watchlist')}
          className={`flex items-center space-x-2 text-sm font-bold pb-2 transition ${
            activeTab === 'watchlist'
              ? 'text-[#00ed82] border-b-2 border-[#00ed82]'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>My Watchlist ({watchlist.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center space-x-2 text-sm font-bold pb-2 transition ${
            activeTab === 'history'
              ? 'text-[#00ed82] border-b-2 border-[#00ed82]'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Continue Watching ({history.length})</span>
        </button>
      </div>

      {/* Tab Content */}
      {loading ? (
        <div className="h-40 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-zinc-700 border-t-[#00ed82] animate-spin" />
        </div>
      ) : activeTab === 'watchlist' ? (
        watchlist.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {watchlist.map((item) => (
              <div key={item.watchlist_id} className="relative group bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800">
                <img
                  src={item.poster_url || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500'}
                  alt={item.content_title}
                  className="w-full aspect-[2/3] object-cover"
                />
                <div className="p-2.5">
                  <h4 className="text-xs font-bold text-white truncate">{item.content_title}</h4>
                  <div className="flex items-center justify-between mt-2">
                    <Link
                      to={`/watch?id=${item.content_id}`}
                      className="text-[11px] font-bold text-[#00ed82] hover:underline flex items-center space-x-1"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Watch</span>
                    </Link>
                    <button
                      onClick={() => handleRemoveWatchlist(item.content_id)}
                      className="text-zinc-500 hover:text-red-400 p-1"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-zinc-500 text-xs">
            Your watchlist is empty. Browse movies and series to add them here!
          </div>
        )
      ) : (
        history.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {history.map((item) => (
              <div key={item.history_id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex space-x-4 items-center">
                <img
                  src={item.poster_url || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500'}
                  alt={item.content_title}
                  className="w-16 h-20 object-cover rounded-xl"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-white truncate">{item.content_title}</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Watched {Math.floor((item.playback_seconds || 0) / 60)} mins
                  </p>
                  <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden mt-2">
                    <div
                      className="bg-[#00ed82] h-full"
                      style={{
                        width: `${Math.min(100, ((item.playback_seconds || 1) / (item.duration_seconds || 100)) * 100)}%`
                      }}
                    />
                  </div>
                  <Link
                    to={`/watch?id=${item.content_id}`}
                    className="inline-block mt-2 text-xs font-bold text-[#1f80e0] hover:underline"
                  >
                    Resume Playback →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-zinc-500 text-xs">
            No watch history recorded yet. Start streaming your favorite titles!
          </div>
        )
      )}
    </div>
  );
}
