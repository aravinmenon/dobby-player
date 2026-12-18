import React, { useState, useEffect } from 'react';
import {
  Film,
  Tv,
  Trophy,
  Users,
  Plus,
  Trash2,
  Radio,
  Sparkles,
  TrendingUp,
  Layers,
  CheckCircle2,
  ExternalLink,
  Edit3,
  Globe,
  ShieldCheck,
  Link2,
  Search,
  DownloadCloud,
  Star,
  FileCheck,
  Award
} from 'lucide-react';

const API_BASE = 'http://localhost:5000/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'tmdb' | 'content' | 'sports' | 'external' | 'licenses'
  const [stats, setStats] = useState({
    totalMovies: 6,
    totalSeries: 2,
    activeLiveSports: 3,
    totalUsers: 2,
    platformStatus: 'Operational - 100% Free OTT Tier'
  });
  const [contents, setContents] = useState([]);
  const [sports, setSports] = useState([]);
  const [notification, setNotification] = useState('');

  // External providers & links
  const [externalProviders, setExternalProviders] = useState([]);
  const [externalLinks, setExternalLinks] = useState([]);
  const [linkForm, setLinkForm] = useState({
    content_id: '',
    provider_id: '1',
    external_movie_url: '',
    availability_status: 'AVAILABLE',
    badge_text: 'Watch on Amazon Prime',
    notes: 'Official Streaming Partner: Amazon Prime Video'
  });

  // Content Rights & Licenses
  const [licenses, setLicenses] = useState([]);
  const [licenseForm, setLicenseForm] = useState({
    content_id: '',
    license_type: 'CREATIVE_COMMONS',
    rights_holder: 'Blender Foundation / Studio Partner',
    authorized_stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    source_api: 'INTERNAL',
    verification_notes: '100% free streaming rights verified under Creative Commons / Public Domain license.',
    expiry_date: '2035-12-31'
  });

  // TMDB Importer State
  const [tmdbQuery, setTmdbQuery] = useState('');
  const [tmdbResults, setTmdbResults] = useState([]);
  const [tmdbLoading, setTmdbLoading] = useState(false);
  const [importedIds, setImportedIds] = useState(new Set());

  // Archive & Wikimedia State
  const [archiveSource, setArchiveSource] = useState('internet_archive'); // 'internet_archive' | 'wikimedia'
  const [archiveQuery, setArchiveQuery] = useState('');
  const [archiveResults, setArchiveResults] = useState([]);
  const [archiveLoading, setArchiveLoading] = useState(false);

  // New content form
  const [contentForm, setContentForm] = useState({
    title: '',
    description: '',
    content_type: 'MOVIE',
    language_name: 'English',
    release_year: 2024,
    duration_minutes: 110,
    rating: 8.5,
    genres: 'Action, Thriller',
    poster_url: '',
    banner_url: '',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'
  });

  // Sports Score updater modal / state
  const [editingSport, setEditingSport] = useState(null);
  const [sportScore, setSportScore] = useState('');
  const [sportStatus, setSportStatus] = useState('LIVE');

  useEffect(() => {
    fetchStats();
    fetchContents();
    fetchSports();
    fetchExternalProviders();
    fetchExternalLinks();
    fetchLicenses();
    fetchTmdbInitial();
  }, []);

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  const fetchStats = async () => {
    try {
      const res = await fetch(`${API_BASE}/admin/stats`);
      const data = await res.json();
      if (data.success) setStats(data.stats);
    } catch (e) {
      console.warn('API offline, using cached stats');
    }
  };

  const fetchContents = async () => {
    try {
      const res = await fetch(`${API_BASE}/movies`);
      const data = await res.json();
      if (data.success) {
        setContents(data.data || []);
        if (data.data && data.data.length > 0 && !linkForm.content_id) {
          setLinkForm(prev => ({ ...prev, content_id: data.data[0].content_id }));
          setLicenseForm(prev => ({ ...prev, content_id: data.data[0].content_id }));
        }
      }
    } catch (e) {}
  };

  const fetchSports = async () => {
    try {
      const res = await fetch(`${API_BASE}/sports/live`);
      const data = await res.json();
      if (data.success) setSports(data.data || []);
    } catch (e) {}
  };

  const fetchExternalProviders = async () => {
    try {
      const res = await fetch(`${API_BASE}/external-providers`);
      const data = await res.json();
      if (data.success) setExternalProviders(data.data || []);
    } catch (e) {}
  };

  const fetchExternalLinks = async () => {
    try {
      const res = await fetch(`${API_BASE}/admin/external-movie-links`);
      const data = await res.json();
      if (data.success) setExternalLinks(data.data || []);
    } catch (e) {}
  };

  const fetchLicenses = async () => {
    try {
      const res = await fetch(`${API_BASE}/admin/licenses`);
      const data = await res.json();
      if (data.success) setLicenses(data.data || []);
    } catch (e) {}
  };

  const fetchTmdbInitial = async () => {
    try {
      const res = await fetch(`${API_BASE}/tmdb/trending`);
      const data = await res.json();
      if (data.success && data.data) {
        setTmdbResults(data.data);
      }
    } catch (e) {}
  };

  const handleSearchTmdb = async (q) => {
    const query = q !== undefined ? q : tmdbQuery;
    setTmdbLoading(true);
    try {
      const res = await fetch(`${API_BASE}/tmdb/search?query=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (data.success && data.data) {
        setTmdbResults(data.data);
      }
    } catch (e) {
      showToast('Error querying TMDB API');
    } finally {
      setTmdbLoading(false);
    }
  };

  const handleImportMovie = async (movie) => {
    try {
      const provider = movie.watch_providers && movie.watch_providers.length > 0 ? movie.watch_providers[0] : null;
      const payload = {
        title: movie.title,
        description: movie.overview,
        release_year: movie.release_date ? parseInt(movie.release_date.split('-')[0], 10) : 2024,
        rating: movie.vote_average ? parseFloat(movie.vote_average.toFixed(1)) : 8.0,
        genres: movie.genres || ['Action', 'Thriller'],
        poster_url: movie.poster_url,
        banner_url: movie.backdrop_url,
        director: movie.director || 'Director',
        cast: movie.cast || '',
        language_name: movie.original_language === 'ta' ? 'Tamil' : (movie.original_language === 'hi' ? 'Hindi' : 'English'),
        provider_name: provider ? provider.provider_name : (movie.title === 'Leo' ? 'Netflix' : 'Amazon Prime Video'),
        external_movie_url: provider ? provider.external_url : `https://www.primevideo.com/search?k=${encodeURIComponent(movie.title)}`,
        stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'
      };

      const res = await fetch(`${API_BASE}/tmdb/import`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        showToast(`"${movie.title}" imported from TMDB to StreamStar catalog!`);
        setImportedIds(prev => new Set([...prev, movie.id]));
        fetchContents();
        fetchExternalLinks();
        fetchStats();
      }
    } catch (e) {
      showToast('Import failed');
    }
  };

  const handleSearchArchive = async (e) => {
    if (e) e.preventDefault();
    setArchiveLoading(true);
    try {
      const endpoint = archiveSource === 'internet_archive'
        ? `${API_BASE}/archive/search?q=${encodeURIComponent(archiveQuery || 'feature_films')}`
        : `${API_BASE}/archive/commons?q=${encodeURIComponent(archiveQuery || 'film')}`;
      
      const res = await fetch(endpoint);
      const data = await res.json();
      if (data.success) {
        setArchiveResults(data.results || []);
      }
    } catch (e) {
      showToast('Failed to search public archives');
    } finally {
      setArchiveLoading(false);
    }
  };

  const handleImportArchive = async (item) => {
    try {
      const payload = {
        title: item.title,
        description: item.description || `Public Domain / Open Source film (${item.year || 2024}).`,
        contentType: 'MOVIE',
        languageCode: item.language_code || 'en',
        releaseYear: item.year || item.releaseYear || 2024,
        posterUrl: item.poster_url || item.thumbnailUrl,
        sourceName: archiveSource === 'internet_archive' ? 'Internet Archive' : 'Wikimedia Commons',
        sourceIdentifier: item.identifier || item.title,
        videoUrl: item.stream_url || item.fileUrl,
        videoFormat: (item.stream_url || item.fileUrl)?.includes('.m3u8') ? 'HLS' : 'MP4',
        licenseName: item.license_name || item.license || 'Public Domain',
        licenseUrl: item.licenseUrl || 'https://creativecommons.org/publicdomain/mark/1.0/'
      };

      const res = await fetch(`${API_BASE}/archive/import`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        showToast(`"${item.title}" successfully imported as 100% FREE stream!`);
        fetchContents();
        fetchLicenses();
        fetchStats();
      }
    } catch (e) {
      showToast('Archive import failed');
    }
  };

  const handleCreateContent = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...contentForm,
        genres: contentForm.genres.split(',').map(s => s.trim())
      };
      const res = await fetch(`${API_BASE}/admin/contents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        showToast('Content published successfully to live OTT catalog!');
        fetchContents();
        fetchStats();
        setContentForm({
          title: '',
          description: '',
          content_type: 'MOVIE',
          language_name: 'English',
          release_year: 2024,
          duration_minutes: 110,
          rating: 8.5,
          genres: 'Action, Thriller',
          poster_url: '',
          banner_url: '',
          stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'
        });
      }
    } catch (e) {
      showToast('Error publishing content.');
    }
  };

  const handleDeleteContent = async (id) => {
    if (!confirm('Are you sure you want to remove this title?')) return;
    try {
      const res = await fetch(`${API_BASE}/admin/contents/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showToast('Title deleted.');
        fetchContents();
        fetchStats();
      }
    } catch (e) {
      showToast('Failed to delete title');
    }
  };

  const handleUpdateSports = async (e) => {
    e.preventDefault();
    if (!editingSport) return;
    try {
      const res = await fetch(`${API_BASE}/admin/sports/${editingSport.event_id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          score_info: sportScore,
          event_status: sportStatus
        })
      });
      const data = await res.json();
      if (data.success) {
        showToast(`Match scores updated in real time!`);
        setEditingSport(null);
        fetchSports();
      }
    } catch (e) {
      showToast('Error updating sports event');
    }
  };

  const handleCreateExternalLink = async (e) => {
    e.preventDefault();
    if (!linkForm.content_id || !linkForm.external_movie_url) {
      showToast('Please select a movie and enter official movie URL.');
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/admin/external-movie-links`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(linkForm)
      });
      const data = await res.json();
      if (data.success) {
        showToast('External streaming movie link registered!');
        fetchExternalLinks();
        fetchContents();
      }
    } catch (e) {
      showToast('Failed to register external movie link');
    }
  };

  const handleDeleteExternalLink = async (id) => {
    if (!confirm('Remove this external streaming link?')) return;
    try {
      const res = await fetch(`${API_BASE}/admin/external-movie-links/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showToast('External movie link removed.');
        fetchExternalLinks();
      }
    } catch (e) {
      showToast('Error removing link');
    }
  };

  const handleCreateLicense = async (e) => {
    e.preventDefault();
    if (!licenseForm.content_id) {
      showToast('Please select a movie to verify license.');
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/admin/licenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(licenseForm)
      });
      const data = await res.json();
      if (data.success) {
        showToast('Content rights verified and license recorded!');
        fetchLicenses();
      }
    } catch (e) {
      showToast('Error recording license');
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0d12] flex flex-col md:flex-row text-zinc-100">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-5 right-5 z-50 bg-[#00ed82] text-black font-extrabold px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-2 border border-black/20 animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span>{notification}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#12131a] border-r border-zinc-800/80 p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-8">
          {/* Brand Logo */}
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#1f80e0] to-[#00ed82] flex items-center justify-center font-black text-black text-lg shadow-lg">
              ★
            </div>
            <div>
              <h1 className="text-lg font-black tracking-wider text-white">STREAMSTAR</h1>
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Admin Studio</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'overview' ? 'bg-[#1f80e0] text-white shadow' : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('tmdb')}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'tmdb' ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg' : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>TMDB Movie Importer</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('archive');
                if (archiveResults.length === 0) handleSearchArchive();
              }}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'archive' ? 'bg-amber-600 text-white shadow-lg' : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <DownloadCloud className="w-4 h-4 text-amber-400" />
              <span>Free Public Archives</span>
            </button>

            <button
              onClick={() => setActiveTab('licenses')}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'licenses' ? 'bg-indigo-600 text-white shadow' : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <Award className="w-4 h-4 text-indigo-400" />
              <span>Content Rights & Licenses</span>
            </button>

            <button
              onClick={() => setActiveTab('content')}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'content' ? 'bg-[#1f80e0] text-white shadow' : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <Film className="w-4 h-4" />
              <span>Movies & Series Manager</span>
            </button>

            <button
              onClick={() => setActiveTab('sports')}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'sports' ? 'bg-[#1f80e0] text-white shadow' : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Live Sports Broadcaster</span>
            </button>

            <button
              onClick={() => setActiveTab('external')}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === 'external' ? 'bg-[#00A8E1] text-white shadow' : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <Globe className="w-4 h-4 text-[#00A8E1]" />
              <span>External Providers</span>
            </button>
          </nav>
        </div>

        <div className="pt-6 border-t border-zinc-800/80 text-[11px] text-zinc-500">
          <p className="font-semibold text-zinc-400">Clever Cloud MySQL</p>
          <p className="truncate mt-0.5">DB: ott_platform (Active)</p>
          <a
            href="http://localhost:3000"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-1 text-[#00ed82] mt-3 hover:underline"
          >
            <span>Open Viewer Website</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-10 max-w-6xl overflow-y-auto">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-black text-white">Platform Dashboard</h2>
              <p className="text-xs text-zinc-400 mt-1">Real-time statistics for StreamStar Free OTT Network.</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-5">
                <div className="flex items-center justify-between text-zinc-400 mb-2">
                  <span className="text-xs font-semibold">Total Movies</span>
                  <Film className="w-4 h-4 text-[#1f80e0]" />
                </div>
                <p className="text-3xl font-black text-white">{contents.length}</p>
                <p className="text-[11px] text-emerald-400 mt-1">Option C Hybrid Catalogue</p>
              </div>

              <div className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-5">
                <div className="flex items-center justify-between text-zinc-400 mb-2">
                  <span className="text-xs font-semibold">Verified Licenses</span>
                  <Award className="w-4 h-4 text-indigo-400" />
                </div>
                <p className="text-3xl font-black text-white">{licenses.length}</p>
                <p className="text-[11px] text-indigo-400 mt-1">100% Legally Verified</p>
              </div>

              <div className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-5">
                <div className="flex items-center justify-between text-zinc-400 mb-2">
                  <span className="text-xs font-semibold">Live Sports Streams</span>
                  <Radio className="w-4 h-4 text-red-500 animate-pulse" />
                </div>
                <p className="text-3xl font-black text-white">{stats.activeLiveSports}</p>
                <p className="text-[11px] text-red-400 mt-1">Cricket & Football LIVE</p>
              </div>

              <div className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-5">
                <div className="flex items-center justify-between text-zinc-400 mb-2">
                  <span className="text-xs font-semibold">External Links</span>
                  <Globe className="w-4 h-4 text-[#00A8E1]" />
                </div>
                <p className="text-3xl font-black text-white">{externalLinks.length}</p>
                <p className="text-[11px] text-[#00A8E1] mt-1">Prime / Netflix / Hotstar</p>
              </div>
            </div>

            {/* Quick Catalog Preview */}
            <div className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-6">
              <h3 className="text-base font-bold text-white mb-4">Published Streaming Catalog ({contents.length} Titles)</h3>
              <div className="divide-y divide-zinc-800/60 max-h-96 overflow-y-auto">
                {contents.map((c) => (
                  <div key={c.content_id} className="py-3 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-3">
                      <img src={c.poster_url} alt={c.title} className="w-9 h-12 object-cover rounded shadow" />
                      <div>
                        <p className="font-bold text-white">{c.title}</p>
                        <p className="text-zinc-400 text-[11px]">{c.release_year} • {c.language_name} • {c.content_type}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                        {c.primary_provider || 'Free Stream'}
                      </span>
                      <span className="text-amber-400 font-bold">★ {c.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TMDB MOVIE IMPORTER */}
        {activeTab === 'tmdb' && (
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2">
                <Sparkles className="w-6 h-6 text-amber-400" />
                <h2 className="text-2xl font-black text-white">The Movie Database (TMDB) Sync & Importer</h2>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                Search millions of Indian & International movies on TMDB, preview posters, cast & synopsis, and import them with 1 click into MySQL & StreamStar catalog.
              </p>
            </div>

            {/* Search Input Bar */}
            <div className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-5 space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={tmdbQuery}
                    onChange={(e) => setTmdbQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearchTmdb()}
                    placeholder="Search movie title (e.g., Jailer, Leo, Vikram, Oppenheimer)..."
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <button
                  onClick={() => handleSearchTmdb()}
                  disabled={tmdbLoading}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-extrabold text-xs shadow-lg hover:from-emerald-600 hover:to-teal-700 transition flex items-center justify-center space-x-1.5"
                >
                  <Search className="w-4 h-4" />
                  <span>{tmdbLoading ? 'Searching...' : 'Search TMDB'}</span>
                </button>
              </div>

              {/* Quick suggestion chips */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-zinc-400">
                <span>Try Quick Searches:</span>
                {['Jailer', 'Leo', 'Vikram', 'Jailer 2', 'Oppenheimer'].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => {
                      setTmdbQuery(chip);
                      handleSearchTmdb(chip);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 border border-white/5 transition"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Grid */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-zinc-300">
                TMDB Results ({tmdbResults.length} Movies Available)
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tmdbResults.map((movie) => {
                  const alreadyInCatalog = contents.some(c => c.title.toLowerCase() === movie.title.toLowerCase()) || importedIds.has(movie.id);
                  const provider = movie.watch_providers && movie.watch_providers.length > 0 ? movie.watch_providers[0] : null;

                  return (
                    <div
                      key={movie.id}
                      className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-4 flex gap-4 transition hover:border-zinc-700"
                    >
                      <img
                        src={movie.poster_url || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400'}
                        alt={movie.title}
                        className="w-24 h-36 object-cover rounded-xl shadow shrink-0 bg-zinc-900"
                      />

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="text-sm font-extrabold text-white line-clamp-1">{movie.title}</h4>
                              <p className="text-[11px] text-zinc-400">
                                {movie.release_date?.split('-')[0] || '2024'} • {movie.genres ? movie.genres.join(', ') : 'Action, Drama'}
                              </p>
                            </div>
                            <span className="flex items-center gap-1 text-amber-400 text-xs font-bold shrink-0">
                              <Star className="w-3.5 h-3.5 fill-amber-400" />
                              <span>{movie.vote_average ? movie.vote_average.toFixed(1) : '8.0'}</span>
                            </span>
                          </div>

                          <p className="text-[11px] text-zinc-300 line-clamp-2 mt-2 leading-relaxed">
                            {movie.overview}
                          </p>

                          {movie.cast && (
                            <p className="text-[10px] text-zinc-400 mt-1 line-clamp-1">
                              <strong>Cast:</strong> {movie.cast}
                            </p>
                          )}
                        </div>

                        <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#00A8E1]/20 text-[#00A8E1]">
                            {provider ? provider.provider_name : (movie.title === 'Leo' ? 'Netflix' : 'Prime Video')}
                          </span>

                          <button
                            onClick={() => handleImportMovie(movie)}
                            disabled={alreadyInCatalog}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 transition ${
                              alreadyInCatalog
                                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                                : 'bg-[#00ed82] text-black hover:bg-[#00d674] shadow'
                            }`}
                          >
                            <DownloadCloud className="w-3.5 h-3.5" />
                            <span>{alreadyInCatalog ? 'In Catalog' : 'Import Movie'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2B: PUBLIC MOVIE ARCHIVES (Internet Archive & Wikimedia Commons) */}
        {activeTab === 'archive' && (
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2">
                <DownloadCloud className="w-6 h-6 text-amber-400" />
                <h2 className="text-xl font-black text-white">Free Public Movie Archives & Open Sources</h2>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                Discover, verify licenses, and 1-click import 100% free playable public-domain movies & open-licensed video files from Internet Archive and Wikimedia Commons.
              </p>
            </div>

            {/* Source Switcher & Search Bar */}
            <div className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-5 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setArchiveSource('internet_archive');
                    setArchiveQuery('');
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                    archiveSource === 'internet_archive'
                      ? 'bg-amber-600 text-white shadow-lg'
                      : 'bg-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Internet Archive (Public Domain Feature Films)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setArchiveSource('wikimedia');
                    setArchiveQuery('');
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                    archiveSource === 'wikimedia'
                      ? 'bg-amber-600 text-white shadow-lg'
                      : 'bg-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Wikimedia Commons (Open Video Content)</span>
                </button>
              </div>

              <form onSubmit={handleSearchArchive} className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={archiveQuery}
                    onChange={(e) => setArchiveQuery(e.target.value)}
                    placeholder={archiveSource === 'internet_archive' ? "Search classic movies (e.g., horror, scifi, comedy, feature_films)..." : "Search Wikimedia video titles (e.g., film, animation, nature)..."}
                    className="w-full bg-[#0d0e15] border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition"
                  />
                </div>
                <button
                  type="submit"
                  disabled={archiveLoading}
                  className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-xs rounded-xl shadow transition shrink-0"
                >
                  {archiveLoading ? 'Searching Archive...' : 'Search Movies'}
                </button>
              </form>
            </div>

            {/* Results Grid */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>Available Free Video Results</span>
                  <span className="text-[11px] font-semibold text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded-full">
                    {archiveResults.length} Titles
                  </span>
                </h3>
                <span className="text-xs text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Includes Direct Playable Video Stream</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {archiveResults.map((item, idx) => {
                  const alreadyInCatalog = contents.some(c => c.title.toLowerCase() === item.title.toLowerCase());
                  const poster = item.poster_url || item.thumbnailUrl || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400';
                  const videoUrl = item.stream_url || item.fileUrl;
                  const license = item.license_name || item.license || 'Public Domain';

                  return (
                    <div
                      key={idx}
                      className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-4 flex gap-4 transition hover:border-zinc-700"
                    >
                      <img
                        src={poster}
                        alt={item.title}
                        className="w-24 h-36 object-cover rounded-xl shadow shrink-0 bg-zinc-900"
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400'; }}
                      />

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="text-sm font-extrabold text-white line-clamp-1">{item.title}</h4>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 shrink-0">
                              FREE
                            </span>
                          </div>

                          <p className="text-[11px] text-zinc-400 mt-0.5">
                            {item.year || item.releaseYear || 'Classic'} • {item.language || 'English'}
                          </p>

                          <p className="text-[11px] text-zinc-300 line-clamp-2 mt-2 leading-relaxed">
                            {item.description || 'Verified free video available on public digital archives.'}
                          </p>

                          <div className="mt-2 text-[10px] text-amber-400 font-semibold flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span className="truncate">License: {license}</span>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between gap-2">
                          {item.detailsUrl || item.descriptionUrl ? (
                            <a
                              href={item.detailsUrl || item.descriptionUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[10px] text-zinc-400 hover:text-white flex items-center gap-1"
                            >
                              <span>Verify</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ) : <span />}

                          <button
                            onClick={() => handleImportArchive(item)}
                            disabled={alreadyInCatalog}
                            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 transition ${
                              alreadyInCatalog
                                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                                : 'bg-[#00ed82] text-black hover:bg-[#00d674] shadow'
                            }`}
                          >
                            <DownloadCloud className="w-3.5 h-3.5" />
                            <span>{alreadyInCatalog ? 'In Catalog' : 'Publish Free Stream'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CONTENT RIGHTS & LICENSES (Strict Verification) */}
        {activeTab === 'licenses' && (
          <div className="space-y-8">
            <div>
              <div className="flex items-center space-x-2">
                <Award className="w-6 h-6 text-indigo-400" />
                <h2 className="text-2xl font-black text-white">Content Rights & Licence Verification</h2>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                Before publishing any movie or stream, verify its distribution rights (Public Domain, Creative Commons, Studio-Authorized, or External Provider).
              </p>
            </div>

            {/* License Registration Form */}
            <form onSubmit={handleCreateLicense} className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-6 space-y-4">
              <div className="flex items-center space-x-2 text-sm font-bold text-white border-b border-zinc-800 pb-3">
                <FileCheck className="w-4 h-4 text-indigo-400" />
                <span>Verify & Record Movie Licence</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Select Movie</label>
                  <select
                    value={licenseForm.content_id}
                    onChange={(e) => setLicenseForm({ ...licenseForm, content_id: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  >
                    {contents.map((m) => (
                      <option key={m.content_id} value={m.content_id}>
                        {m.title} ({m.release_year})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Licence Type</label>
                  <select
                    value={licenseForm.license_type}
                    onChange={(e) => setLicenseForm({ ...licenseForm, license_type: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="PUBLIC_DOMAIN">PUBLIC DOMAIN (100% Free / Archive.org)</option>
                    <option value="CREATIVE_COMMONS">CREATIVE COMMONS (Open Source Cinema)</option>
                    <option value="STUDIO_AUTHORIZED">STUDIO AUTHORIZED (Ad-Supported AVOD)</option>
                    <option value="EXTERNAL_PROVIDER">EXTERNAL PROVIDER (Option C Hybrid)</option>
                    <option value="OPEN_SOURCE">OPEN SOURCE MEDIA</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Rights Holder / Distributor</label>
                  <input
                    type="text"
                    value={licenseForm.rights_holder}
                    onChange={(e) => setLicenseForm({ ...licenseForm, rights_holder: e.target.value })}
                    placeholder="e.g. Blender Foundation / Sun Pictures"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Licence Expiry Date</label>
                  <input
                    type="date"
                    value={licenseForm.expiry_date}
                    onChange={(e) => setLicenseForm({ ...licenseForm, expiry_date: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Authorized Video Stream URL (.m3u8 / .mp4)</label>
                <input
                  type="url"
                  value={licenseForm.authorized_stream_url}
                  onChange={(e) => setLicenseForm({ ...licenseForm, authorized_stream_url: e.target.value })}
                  placeholder="https://test-streams.mux.dev/... or https://archive.org/..."
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Verification Legal Notes</label>
                <input
                  type="text"
                  value={licenseForm.verification_notes}
                  onChange={(e) => setLicenseForm({ ...licenseForm, verification_notes: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-lg transition flex items-center justify-center space-x-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Verify & Record Content Licence</span>
              </button>
            </form>

            {/* List of Registered Licenses */}
            <div className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-6">
              <h3 className="text-base font-bold text-white mb-4">Verified Content Licences ({licenses.length})</h3>
              <div className="divide-y divide-zinc-800/60">
                {licenses.map((lic) => (
                  <div key={lic.license_id} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-bold text-white text-sm">{lic.movie_title || `Content #${lic.content_id}`}</h4>
                        <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 uppercase">
                          {lic.license_status || 'VERIFIED'}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 uppercase">
                          {lic.license_type}
                        </span>
                      </div>
                      <p className="text-zinc-400 mt-1">Rights Holder: <strong className="text-zinc-200">{lic.rights_holder}</strong> • Expiry: {lic.expiry_date || 'No Expiry'}</p>
                      <p className="text-zinc-500 text-[11px] mt-0.5">{lic.verification_notes}</p>
                    </div>

                    <div className="shrink-0">
                      <span className="text-[10px] text-zinc-400 font-mono bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
                        Source: {lic.source_api || 'INTERNAL'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CONTENT PUBLISHER */}
        {activeTab === 'content' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-black text-white">Movie & Web Series Publisher</h2>
              <p className="text-xs text-zinc-400 mt-1">Add movies or full series with HLS multi-bitrate streams.</p>
            </div>

            <form onSubmit={handleCreateContent} className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Title</label>
                  <input
                    type="text"
                    required
                    value={contentForm.title}
                    onChange={(e) => setContentForm({ ...contentForm, title: e.target.value })}
                    placeholder="e.g. Leo: Bloody Sweet"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#1f80e0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Content Type</label>
                  <select
                    value={contentForm.content_type}
                    onChange={(e) => setContentForm({ ...contentForm, content_type: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#1f80e0]"
                  >
                    <option value="MOVIE">Movie</option>
                    <option value="SERIES">Web Series</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Description</label>
                <textarea
                  rows="3"
                  value={contentForm.description}
                  onChange={(e) => setContentForm({ ...contentForm, description: e.target.value })}
                  placeholder="Plot summary..."
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#1f80e0]"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Language</label>
                  <input
                    type="text"
                    value={contentForm.language_name}
                    onChange={(e) => setContentForm({ ...contentForm, language_name: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#1f80e0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Release Year</label>
                  <input
                    type="number"
                    value={contentForm.release_year}
                    onChange={(e) => setContentForm({ ...contentForm, release_year: parseInt(e.target.value) })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#1f80e0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Duration (Mins)</label>
                  <input
                    type="number"
                    value={contentForm.duration_minutes}
                    onChange={(e) => setContentForm({ ...contentForm, duration_minutes: parseInt(e.target.value) })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#1f80e0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Rating</label>
                  <input
                    type="number"
                    step="0.1"
                    value={contentForm.rating}
                    onChange={(e) => setContentForm({ ...contentForm, rating: parseFloat(e.target.value) })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#1f80e0]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Genres (comma separated)</label>
                <input
                  type="text"
                  value={contentForm.genres}
                  onChange={(e) => setContentForm({ ...contentForm, genres: e.target.value })}
                  placeholder="Action, Sci-Fi, Thriller"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#1f80e0]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Poster Image URL</label>
                  <input
                    type="url"
                    value={contentForm.poster_url}
                    onChange={(e) => setContentForm({ ...contentForm, poster_url: e.target.value })}
                    placeholder="https://..."
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#1f80e0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">HLS Stream URL (.m3u8)</label>
                  <input
                    type="url"
                    value={contentForm.stream_url}
                    onChange={(e) => setContentForm({ ...contentForm, stream_url: e.target.value })}
                    placeholder="https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#1f80e0]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#1f80e0] hover:bg-[#1864b0] text-white font-extrabold text-xs shadow-lg transition flex items-center justify-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Publish to Free Streaming Catalog</span>
              </button>
            </form>

            {/* List & Delete content */}
            <div className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-6">
              <h3 className="text-base font-bold text-white mb-4">Existing Catalog ({contents.length} Titles)</h3>
              <div className="divide-y divide-zinc-800/60">
                {contents.map((c) => (
                  <div key={c.content_id} className="py-3 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img src={c.poster_url} alt={c.title} className="w-10 h-14 object-cover rounded-lg shadow" />
                      <div>
                        <h4 className="text-xs font-bold text-white">{c.title}</h4>
                        <p className="text-[11px] text-zinc-400">{c.content_type} • {c.release_year} • {c.language_name}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteContent(c.content_id)}
                      className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition"
                      title="Delete Content"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SPORTS BROADCASTER */}
        {activeTab === 'sports' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-black text-white">Live Sports Broadcaster & Score Updater</h2>
              <p className="text-xs text-zinc-400 mt-1">Update scores live ball-by-ball for viewers watching the broadcast.</p>
            </div>

            <div className="space-y-4">
              {sports.map((match) => (
                <div key={match.event_id} className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center p-2">
                      <img src={match.team_one_logo} alt={match.team_one} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase text-red-500 tracking-wider">● {match.event_status}</span>
                      <h4 className="text-sm font-bold text-white">{match.event_title}</h4>
                      <p className="text-xs text-amber-400 font-semibold mt-0.5">{match.score_info}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setEditingSport(match);
                      setSportScore(match.score_info);
                      setSportStatus(match.event_status);
                    }}
                    className="bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold px-4 py-2 rounded-xl border border-zinc-700 flex items-center space-x-1.5 self-start sm:self-auto"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Update Scores</span>
                  </button>
                </div>
              ))}
            </div>

            {/* Score Edit Modal */}
            {editingSport && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                <div className="w-full max-w-md bg-[#161822] border border-zinc-800 rounded-2xl p-6 space-y-4">
                  <h3 className="text-lg font-bold text-white">Update Match: {editingSport.event_title}</h3>
                  
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">Live Score / Status Info</label>
                    <input
                      type="text"
                      value={sportScore}
                      onChange={(e) => setSportScore(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#1f80e0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">Event Status</label>
                    <select
                      value={sportStatus}
                      onChange={(e) => setSportStatus(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#1f80e0]"
                    >
                      <option value="LIVE">LIVE</option>
                      <option value="UPCOMING">UPCOMING</option>
                      <option value="COMPLETED">COMPLETED</option>
                    </select>
                  </div>

                  <div className="flex space-x-3 pt-2">
                    <button
                      type="button"
                      onClick={handleUpdateSports}
                      className="flex-1 bg-[#00ed82] text-black font-extrabold text-xs py-2 rounded-xl"
                    >
                      Save Live Score
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingSport(null)}
                      className="px-4 bg-zinc-800 text-zinc-400 text-xs py-2 rounded-xl"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 6: EXTERNAL PROVIDERS & MOVIE LINKS */}
        {activeTab === 'external' && (
          <div className="space-y-8">
            <div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-6 h-6 text-[#00A8E1]" />
                <h2 className="text-2xl font-black text-white">External Streaming Providers Integration</h2>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                Configure official external streaming links for Amazon Prime Video, Disney+ Hotstar, Netflix, ZEE5, and SonyLIV without hosting copyrighted videos.
              </p>
            </div>

            {/* Supported Providers Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {externalProviders.map((p) => (
                <div key={p.provider_id} className="bg-[#161822] border border-zinc-800/80 rounded-xl p-3 flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-lg bg-black/60 p-1.5 flex items-center justify-center mb-2 border border-white/5">
                    <img src={p.provider_logo} alt={p.provider_name} className="w-full h-full object-contain" />
                  </div>
                  <h4 className="text-xs font-bold text-white line-clamp-1">{p.provider_name}</h4>
                  <span className="text-[9px] font-black text-emerald-400 uppercase mt-1">ACTIVE</span>
                </div>
              ))}
            </div>

            {/* Register External Movie Link Form */}
            <form onSubmit={handleCreateExternalLink} className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-6 space-y-4">
              <div className="flex items-center space-x-2 text-sm font-bold text-white border-b border-zinc-800 pb-3">
                <Link2 className="w-4 h-4 text-[#00A8E1]" />
                <span>Link Movie to External Streaming Partner (e.g. Jailer on Amazon Prime Video)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Select Movie From Catalog</label>
                  <select
                    value={linkForm.content_id}
                    onChange={(e) => setLinkForm({ ...linkForm, content_id: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00A8E1]"
                  >
                    {contents.map((m) => (
                      <option key={m.content_id} value={m.content_id}>
                        {m.title} ({m.release_year})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">External Provider</label>
                  <select
                    value={linkForm.provider_id}
                    onChange={(e) => {
                      const pid = e.target.value;
                      const prov = externalProviders.find(p => p.provider_id === parseInt(pid, 10));
                      setLinkForm({
                        ...linkForm,
                        provider_id: pid,
                        badge_text: prov ? `Watch on ${prov.provider_name}` : 'Watch on External Provider',
                        notes: prov ? `Official Streaming Partner: ${prov.provider_name}` : ''
                      });
                    }}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00A8E1]"
                  >
                    {externalProviders.map((p) => (
                      <option key={p.provider_id} value={p.provider_id}>
                        {p.provider_name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Official Streaming Page URL</label>
                <input
                  type="url"
                  required
                  value={linkForm.external_movie_url}
                  onChange={(e) => setLinkForm({ ...linkForm, external_movie_url: e.target.value })}
                  placeholder="https://www.primevideo.com/detail/Jailer/..."
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00A8E1]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Availability Status</label>
                  <select
                    value={linkForm.availability_status}
                    onChange={(e) => setLinkForm({ ...linkForm, availability_status: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00A8E1]"
                  >
                    <option value="AVAILABLE">AVAILABLE (Included with Subscription)</option>
                    <option value="COMING_SOON">COMING SOON (Official Announcement)</option>
                    <option value="RENTAL">RENTAL / BUY</option>
                    <option value="SUBSCRIPTION">SUBSCRIPTION ONLY</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Watch Button Label</label>
                  <input
                    type="text"
                    value={linkForm.badge_text}
                    onChange={(e) => setLinkForm({ ...linkForm, badge_text: e.target.value })}
                    placeholder="Watch on Amazon Prime"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00A8E1]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#00A8E1] hover:bg-[#0092c7] text-white font-extrabold text-xs shadow-lg transition flex items-center justify-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Save External Movie Link</span>
              </button>
            </form>

            {/* List Active External Movie Links */}
            <div className="bg-[#161822] border border-zinc-800/80 rounded-2xl p-6">
              <h3 className="text-base font-bold text-white mb-4">Active External Provider Links ({externalLinks.length})</h3>
              <div className="divide-y divide-zinc-800/60">
                {externalLinks.map((link) => (
                  <div key={link.link_id} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-black/60 p-2 border border-white/5 flex items-center justify-center shrink-0">
                        <img src={link.provider_logo} alt={link.provider_name} className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="text-sm font-bold text-white">{link.movie_title}</h4>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#00A8E1]/20 text-[#00A8E1] border border-[#00A8E1]/30 uppercase">
                            {link.availability_status}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 mt-0.5">Partner: <strong className="text-white">{link.provider_name}</strong></p>
                        <a
                          href={link.external_movie_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center space-x-1 text-[11px] text-[#00A8E1] hover:underline mt-1"
                        >
                          <span className="truncate max-w-xs">{link.external_movie_url}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 self-end sm:self-auto">
                      <button
                        onClick={() => window.open(link.external_movie_url, '_blank')}
                        className="px-3.5 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold flex items-center space-x-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Test Link</span>
                      </button>
                      <button
                        onClick={() => handleDeleteExternalLink(link.link_id)}
                        className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition"
                        title="Remove Link"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
