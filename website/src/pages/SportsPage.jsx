import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import SportsCard from '../components/SportsCard';
import { Trophy, Radio, Calendar } from 'lucide-react';

export default function SportsPage() {
  const [liveSports, setLiveSports] = useState([]);
  const [upcomingSports, setUpcomingSports] = useState([]);
  const [category, setCategory] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSports = async () => {
      try {
        const [liveRes, upcomingRes] = await Promise.all([
          api.getLiveSports(),
          api.getUpcomingSports()
        ]);
        if (liveRes.success) setLiveSports(liveRes.data);
        if (upcomingRes.success) setUpcomingSports(upcomingRes.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchSports();
  }, []);

  const categories = ['ALL', 'Cricket', 'Football', 'Kabaddi', 'Tennis'];

  const filterList = (list) => {
    if (category === 'ALL') return list;
    return list.filter(item => item.category.toLowerCase() === category.toLowerCase());
  };

  return (
    <div className="min-h-screen bg-[#0f1014] text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Page Title */}
      <div className="border-b border-zinc-800 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-red-500 font-bold text-xs uppercase tracking-wider mb-1">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>Stadium Atmosphere</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Live Sports Hub</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Stream live ball-by-ball cricket, football, kabaddi and tennis matches at zero cost.
          </p>
        </div>

        {/* Categories Tab */}
        <div className="flex space-x-2 bg-zinc-900 p-1 rounded-xl text-xs font-semibold overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
                category === cat
                  ? 'bg-gradient-to-r from-[#1f80e0] to-[#00ed82] text-black font-extrabold shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-zinc-700 border-t-[#00ed82] animate-spin" />
        </div>
      ) : (
        <>
          {/* Live Matches Section */}
          <section>
            <div className="flex items-center space-x-2 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
              <h2 className="text-xl font-bold text-white">Currently Live ({filterList(liveSports).length})</h2>
            </div>

            {filterList(liveSports).length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterList(liveSports).map((sport) => (
                  <SportsCard key={sport.event_id} sport={sport} />
                ))}
              </div>
            ) : (
              <p className="text-zinc-500 text-xs italic">No matches currently live in this category.</p>
            )}
          </section>

          {/* Upcoming Matches Section */}
          <section className="pt-6">
            <div className="flex items-center space-x-2 mb-4">
              <Calendar className="w-4 h-4 text-[#1f80e0]" />
              <h2 className="text-xl font-bold text-white">Upcoming Fixtures</h2>
            </div>

            {filterList(upcomingSports).length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterList(upcomingSports).map((sport) => (
                  <SportsCard key={sport.event_id} sport={sport} />
                ))}
              </div>
            ) : (
              <p className="text-zinc-500 text-xs italic">No upcoming matches found.</p>
            )}
          </section>
        </>
      )}
    </div>
  );
}
