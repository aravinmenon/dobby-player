const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/$/, '');

const getHeaders = () => {
  const token = localStorage.getItem('ott_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const api = {
  // Health
  checkHealth: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/health`);
      return await res.json();
    } catch (e) {
      return { status: 'offline' };
    }
  },

  // Auth
  login: async (loginIdentifier, password) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ loginIdentifier, password })
    });
    return await res.json();
  },

  register: async (data) => {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  requestOtp: async (mobile) => {
    const res = await fetch(`${API_BASE_URL}/auth/request-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile })
    });
    return await res.json();
  },

  verifyOtp: async (mobile, otp) => {
    const res = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile, otp })
    });
    return await res.json();
  },

  // Home & Content Feed
  getHomeFeed: async () => {
    const res = await fetch(`${API_BASE_URL}/home/feed`);
    return await res.json();
  },

  search: async (query, type) => {
    const url = new URL(`${API_BASE_URL}/home/search`);
    url.searchParams.append('q', query);
    if (type) url.searchParams.append('type', type);
    const res = await fetch(url.toString());
    return await res.json();
  },

  // Movies
  getMovies: async (params = {}) => {
    const url = new URL(`${API_BASE_URL}/movies`);
    Object.keys(params).forEach(k => {
      if (params[k]) url.searchParams.append(k, params[k]);
    });
    const res = await fetch(url.toString());
    return await res.json();
  },

  getMovieById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/movies/${id}`);
    return await res.json();
  },

  getFilters: async () => {
    const res = await fetch(`${API_BASE_URL}/movies/filters`);
    return await res.json();
  },

  // Series
  getSeries: async (params = {}) => {
    const url = new URL(`${API_BASE_URL}/series`);
    Object.keys(params).forEach(k => {
      if (params[k]) url.searchParams.append(k, params[k]);
    });
    const res = await fetch(url.toString());
    return await res.json();
  },

  getSeriesById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/series/${id}`);
    return await res.json();
  },

  // Sports
  getLiveSports: async () => {
    const res = await fetch(`${API_BASE_URL}/sports/live`);
    return await res.json();
  },

  getUpcomingSports: async () => {
    const res = await fetch(`${API_BASE_URL}/sports/upcoming`);
    return await res.json();
  },

  getSportsById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/sports/${id}`);
    return await res.json();
  },

  // Watchlist & History
  getWatchlist: async () => {
    const res = await fetch(`${API_BASE_URL}/user/watchlist`, { headers: getHeaders() });
    return await res.json();
  },

  addToWatchlist: async (content_id) => {
    const res = await fetch(`${API_BASE_URL}/user/watchlist`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ content_id })
    });
    return await res.json();
  },

  removeFromWatchlist: async (content_id) => {
    const res = await fetch(`${API_BASE_URL}/user/watchlist/${content_id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return await res.json();
  },

  getWatchHistory: async () => {
    const res = await fetch(`${API_BASE_URL}/user/history`, { headers: getHeaders() });
    return await res.json();
  },

  savePlaybackProgress: async (data) => {
    const res = await fetch(`${API_BASE_URL}/user/history/progress`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  // External Streaming Providers (Amazon Prime Video, Netflix, etc.)
  getExternalProviders: async () => {
    const res = await fetch(`${API_BASE_URL}/external-providers`);
    return await res.json();
  },

  getMovieProviders: async (movieId) => {
    const res = await fetch(`${API_BASE_URL}/movies/${movieId}/providers`);
    return await res.json();
  },

  getExternalMovieLinks: async () => {
    const res = await fetch(`${API_BASE_URL}/admin/external-movie-links`);
    return await res.json();
  },

  createExternalMovieLink: async (data) => {
    const res = await fetch(`${API_BASE_URL}/admin/external-movie-links`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  updateExternalMovieLink: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/admin/external-movie-links/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  deleteExternalMovieLink: async (id) => {
    const res = await fetch(`${API_BASE_URL}/admin/external-movie-links/${id}`, {
      method: 'DELETE'
    });
    return await res.json();
  },

  // TMDB (The Movie Database) Integration
  getTmdbTrending: async () => {
    const res = await fetch(`${API_BASE_URL}/tmdb/trending`);
    return await res.json();
  },

  searchTmdb: async (query) => {
    const res = await fetch(`${API_BASE_URL}/tmdb/search?query=${encodeURIComponent(query)}`);
    return await res.json();
  },

  getTmdbMovie: async (tmdbId) => {
    const res = await fetch(`${API_BASE_URL}/tmdb/movie/${tmdbId}`);
    return await res.json();
  },

  importTmdbMovie: async (movieData) => {
    const res = await fetch(`${API_BASE_URL}/tmdb/import`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(movieData)
    });
    return await res.json();
  },

  // Internet Archive & Wikimedia Commons Public Video Discovery
  searchArchive: async (query = 'feature_films', page = 1) => {
    const res = await fetch(`${API_BASE_URL}/archive/search?q=${encodeURIComponent(query)}&page=${page}`);
    return await res.json();
  },

  searchCommons: async (query = 'film') => {
    const res = await fetch(`${API_BASE_URL}/archive/commons?q=${encodeURIComponent(query)}`);
    return await res.json();
  },

  importArchiveContent: async (data) => {
    const res = await fetch(`${API_BASE_URL}/archive/import`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  // JioCinema Integration
  getJioCinemaTrending: async () => {
    const res = await fetch(`${API_BASE_URL}/jiocinema/trending`);
    return await res.json();
  },

  getJioCinemaSports: async () => {
    const res = await fetch(`${API_BASE_URL}/jiocinema/sports`);
    return await res.json();
  },

  searchJioCinema: async (query) => {
    const res = await fetch(`${API_BASE_URL}/jiocinema/search?query=${encodeURIComponent(query)}`);
    return await res.json();
  },

  importJioCinemaContent: async (data) => {
    const res = await fetch(`${API_BASE_URL}/jiocinema/import`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  // JioHotstar Integration
  getJioHotstarTrending: async () => {
    const res = await fetch(`${API_BASE_URL}/jiohotstar/trending`);
    return await res.json();
  },

  getJioHotstarSports: async () => {
    const res = await fetch(`${API_BASE_URL}/jiohotstar/sports`);
    return await res.json();
  },

  searchJioHotstar: async (query) => {
    const res = await fetch(`${API_BASE_URL}/jiohotstar/search?query=${encodeURIComponent(query)}`);
    return await res.json();
  },

  importJioHotstarContent: async (data) => {
    const res = await fetch(`${API_BASE_URL}/jiohotstar/import`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  // Free-to-watch: Tamil, Telugu, Kannada, Malayalam, Hindi, English
  getFreeWatchLanguages: async () => {
    const res = await fetch(`${API_BASE_URL}/free-watch/languages`);
    return await res.json();
  },

  getFreeWatchAll: async () => {
    const res = await fetch(`${API_BASE_URL}/free-watch/all`);
    return await res.json();
  },

  getFreeWatchByLanguage: async (lang) => {
    const res = await fetch(`${API_BASE_URL}/free-watch/${encodeURIComponent(lang)}`);
    return await res.json();
  },

  searchFreeWatch: async (query, lang) => {
    const url = new URL(`${API_BASE_URL}/free-watch/search`);
    url.searchParams.append('q', query);
    if (lang) url.searchParams.append('lang', lang);
    const res = await fetch(url.toString());
    return await res.json();
  },

  // Mobile → TV cast
  createCastSession: async (data) => {
    const res = await fetch(`${API_BASE_URL}/cast/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  getCastSession: async (code) => {
    const res = await fetch(`${API_BASE_URL}/cast/${encodeURIComponent(code)}`);
    return await res.json();
  },

  updateCastSession: async (code, data) => {
    const res = await fetch(`${API_BASE_URL}/cast/${encodeURIComponent(code)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  endCastSession: async (code) => {
    const res = await fetch(`${API_BASE_URL}/cast/${encodeURIComponent(code)}`, {
      method: 'DELETE'
    });
    return await res.json();
  }
};
