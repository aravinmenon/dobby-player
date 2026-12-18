import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import ContentCard from '../components/ContentCard';
import { Tv, Sparkles } from 'lucide-react';

export default function SeriesPage() {
  const [seriesList, setSeriesList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSeries = async () => {
      try {
        const res = await api.getSeries();
        if (res.success) {
          setSeriesList(res.data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadSeries();
  }, []);

  return (
    <div className="min-h-screen bg-[#0f1014] text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="border-b border-zinc-800 pb-6 mb-8">
        <div className="flex items-center space-x-2 text-[#00ed82] font-bold text-xs uppercase tracking-wider mb-1">
          <Tv className="w-4 h-4" />
          <span>Original Shows</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white">Web Series & Shows</h1>
        <p className="text-xs text-zinc-400 mt-1">
          Binge full seasons, episodes, and exclusive stories with resume playback support.
        </p>
      </div>

      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-zinc-700 border-t-[#00ed82] animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {seriesList.map((series) => (
            <ContentCard key={series.content_id} content={series} />
          ))}
        </div>
      )}
    </div>
  );
}
