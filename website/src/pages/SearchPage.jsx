import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import ContentCard from '../components/ContentCard';
import SportsCard from '../components/SportsCard';
import { Search, Film, Trophy, Globe, Play, ExternalLink } from 'lucide-react';

const LANG_CHIPS = [
  { code: '', label: 'All' },
  { code: 'ta', label: 'Tamil' },
  { code: 'te', label: 'Telugu' },
  { code: 'kn', label: 'Kannada' },
  { code: 'ml', label: 'Malayalam' },
  { code: 'hi', label: 'Hindi' },
  { code: 'en', label: 'English' }
];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryParam = searchParams.get('q') || '';
  const langParam = searchParams.get('lang') || '';

  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [lang, setLang] = useState(langParam);
  const [contents, setContents] = useState([]);
  const [sports, setSports] = useState([]);
  const [freeResults, setFreeResults] = useState([]);
  const [freeMeta, setFreeMeta] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (queryParam) {
      setSearchTerm(queryParam);
      setLang(langParam);
      handleSearch(queryParam, langParam);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParam, langParam]);

  const playFreeItem = (item) => {
    if (item.stream_url) {
      sessionStorage.setItem('free_watch_item', JSON.stringify(item));
      navigate(`/watch?free=${encodeURIComponent(item.id)}`);
      return;
    }
    if (item.watch_url) {
      window.open(item.watch_url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleSearch = async (term, language = lang) => {
    if (!term || term.trim() === '') {
      setContents([]);
      setSports([]);
      setFreeResults([]);
      setFreeMeta(null);
      return;
    }
    setLoading(true);
    try {
      const [localRes, freeRes] = await Promise.all([
        api.search(term.trim()).catch(() => ({ success: false })),
        api.searchFreeWatch(term.trim(), language || undefined).catch(() => ({ success: false }))
      ]);

      if (localRes?.success) {
        setContents(localRes.contents || []);
        setSports(localRes.sports || []);
      } else {
        setContents([]);
        setSports([]);
      }

      if (freeRes?.success) {
        setFreeResults(freeRes.data || []);
        setFreeMeta({
          sources: freeRes.sources || [],
          apis_active: freeRes.apis_active || {},
          playable_count: freeRes.playable_count || 0,
          count: freeRes.count || 0
        });
      } else {
        setFreeResults([]);
        setFreeMeta(null);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      const params = { q: searchTerm.trim() };
      if (lang) params.lang = lang;
      setSearchParams(params);
    }
  };

  const onChip = (code) => {
    setLang(code);
    if (searchTerm.trim()) {
      const params = { q: searchTerm.trim() };
      if (code) params.lang = code;
      setSearchParams(params);
    }
  };

  const empty =
    searchTerm &&
    !loading &&
    contents.length === 0 &&
    sports.length === 0 &&
    freeResults.length === 0;

  return (
    <div className="min-h-screen bg-[#0f1014] text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="max-w-2xl mx-auto text-center mb-8">
        <h1 className="text-3xl font-black mb-2">Search Free Movies</h1>
        <p className="text-sm text-zinc-400 mb-5">
          Third-party free APIs: Internet Archive · YouTube · TMDB · local catalog
        </p>
        <form onSubmit={onSubmit} className="relative">
          <input
            type="text"
            placeholder="Search Tamil, Hindi, English free movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-full pl-12 pr-28 py-3.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#00ed82] shadow-xl"
          />
          <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-4 pointer-events-none" />
          <button
            type="submit"
            className="absolute right-2 top-2 bottom-2 bg-[#00ed82] hover:brightness-110 text-black text-xs font-bold px-5 rounded-full transition"
          >
            Search Free
          </button>
        </form>

        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {LANG_CHIPS.map((chip) => (
            <button
              key={chip.code || 'all'}
              type="button"
              onClick={() => onChip(chip.code)}
              className={`text-xs font-bold px-3 py-1.5 rounded-full border transition ${
                lang === chip.code
                  ? 'bg-[#00ed82] text-black border-[#00ed82]'
                  : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-zinc-500'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {freeMeta && (
        <div className="mb-6 flex flex-wrap items-center gap-2 text-[11px] text-zinc-400">
          <Globe className="w-3.5 h-3.5 text-[#00ed82]" />
          <span>
            Sources: {(freeMeta.sources || []).join(' · ') || '—'} · {freeMeta.playable_count} playable in-app
          </span>
          {!freeMeta.apis_active?.youtube && (
            <span className="text-amber-400/90">Add YOUTUBE_API_KEY for more free Indian titles</span>
          )}
          {!freeMeta.apis_active?.tmdb && (
            <span className="text-amber-400/90">Add TMDB_API_KEY for posters & free/ads links</span>
          )}
        </div>
      )}

      {loading ? (
        <div className="h-40 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-zinc-700 border-t-[#00ed82] animate-spin" />
        </div>
      ) : (
        <div className="space-y-10">
          {freeResults.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-4 flex items-center space-x-2">
                <Play className="w-5 h-5 text-[#00ed82]" />
                <span>Free to Watch ({freeResults.length})</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#00ed82]/15 text-[#00ed82] border border-[#00ed82]/30 uppercase">
                  3rd-party APIs
                </span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {freeResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => playFreeItem(item)}
                    className="text-left group bg-[#161822] border border-zinc-800 rounded-xl overflow-hidden hover:border-[#00ed82]/50 hover:scale-[1.02] transition"
                  >
                    <div className="relative aspect-[2/3] bg-zinc-900">
                      <img
                        src={item.poster_url || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500'}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-2 left-2 flex gap-1">
                        <span className="bg-[#00ed82] text-black font-extrabold text-[8px] px-1.5 py-0.5 rounded uppercase">
                          Free
                        </span>
                        {item.stream_url ? (
                          <span className="bg-black/70 text-white font-bold text-[8px] px-1.5 py-0.5 rounded uppercase">
                            Play
                          </span>
                        ) : (
                          <span className="bg-black/70 text-zinc-200 font-bold text-[8px] px-1.5 py-0.5 rounded uppercase flex items-center gap-0.5">
                            <ExternalLink className="w-2.5 h-2.5" /> Link
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="p-2.5">
                      <h4 className="text-xs font-bold text-white truncate group-hover:text-[#00ed82]">
                        {item.title}
                      </h4>
                      <p className="text-[10px] text-zinc-400 truncate mt-0.5">
                        {item.year || '—'} · {item.source || 'Free'}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {contents.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-4 flex items-center space-x-2">
                <Film className="w-5 h-5 text-[#1f80e0]" />
                <span>StreamStar Catalog ({contents.length})</span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {contents.map((item) => (
                  <ContentCard key={item.content_id} content={item} />
                ))}
              </div>
            </section>
          )}

          {sports.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-4 flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                <span>Live Sports & Matches ({sports.length})</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sports.map((item) => (
                  <SportsCard key={item.event_id} sport={item} />
                ))}
              </div>
            </section>
          )}

          {empty && (
            <div className="text-center py-16 text-zinc-500 text-sm">
              No free results for &quot;{searchTerm}&quot;. Try &quot;Night of the Living Dead&quot;, &quot;Tamil&quot;, or &quot;Charade&quot;.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
