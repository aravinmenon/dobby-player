import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import ContentCard from '../components/ContentCard';
import { Filter, Film, Search } from 'lucide-react';

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const res = await api.getFilters();
        if (res.success) {
          setGenres(res.genres || []);
          setLanguages(res.languages || []);
        }
      } catch (e) {
        console.error(e);
      }
    };
    fetchFilters();
  }, []);

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      try {
        const res = await api.getMovies({
          genre: selectedGenre,
          language: selectedLanguage,
          search
        });
        if (res.success) {
          setMovies(res.data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadMovies();
  }, [selectedGenre, selectedLanguage, search]);

  return (
    <div className="min-h-screen bg-[#0f1014] text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-zinc-800 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-[#1f80e0] font-bold text-xs uppercase tracking-wider mb-1">
            <Film className="w-4 h-4" />
            <span>Cinematic Universe</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Free Movies</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Stream all blockbuster movies in HD & 4K for free with zero subscription.
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Genre select */}
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 text-xs rounded-xl px-3 py-2 text-zinc-200 focus:outline-none focus:border-[#1f80e0]"
          >
            <option value="">All Genres</option>
            {genres.map(g => (
              <option key={g.genre_id} value={g.genre_name}>{g.genre_name}</option>
            ))}
          </select>

          {/* Language select */}
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 text-xs rounded-xl px-3 py-2 text-zinc-200 focus:outline-none focus:border-[#1f80e0]"
          >
            <option value="">All Languages</option>
            {languages.map(l => (
              <option key={l.language_id} value={l.language_name}>{l.language_name}</option>
            ))}
          </select>

          {/* Search box */}
          <div className="relative">
            <input
              type="text"
              placeholder="Filter by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-zinc-900 border border-zinc-700 text-xs rounded-xl pl-8 pr-3 py-2 text-zinc-200 focus:outline-none focus:border-[#1f80e0]"
            />
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-2.5" />
          </div>

          {(selectedGenre || selectedLanguage || search) && (
            <button
              onClick={() => { setSelectedGenre(''); setSelectedLanguage(''); setSearch(''); }}
              className="text-xs text-zinc-400 hover:text-white underline px-2 py-1"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-zinc-700 border-t-[#00ed82] animate-spin" />
        </div>
      ) : movies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {movies.map((movie) => (
            <ContentCard key={movie.content_id} content={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <Film className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-zinc-300">No movies found</h3>
          <p className="text-xs text-zinc-500 mt-1">Try resetting the genre or language filter.</p>
        </div>
      )}
    </div>
  );
}
