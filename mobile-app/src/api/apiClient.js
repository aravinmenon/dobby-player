// Mobile API client → Express backend
// Android emulator: 10.0.2.2 | Physical phone: your PC LAN IP (e.g. 192.168.1.10)
const API_BASE_URL = 'http://10.0.2.2:5000/api';

export const apiClient = {
  getHomeFeed: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/home/feed`);
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  getMovies: async (genre) => {
    try {
      const url = genre ? `${API_BASE_URL}/movies?genre=${genre}` : `${API_BASE_URL}/movies`;
      const res = await fetch(url);
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  getSports: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/sports/live`);
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  search: async (query) => {
    try {
      const res = await fetch(`${API_BASE_URL}/home/search?q=${encodeURIComponent(query)}`);
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  getExternalProviders: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/external-providers`);
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  getMovieProviders: async (movieId) => {
    try {
      const res = await fetch(`${API_BASE_URL}/movies/${movieId}/providers`);
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  // Free multi-language catalog (ta, te, kn, ml, hi, en)
  getFreeWatchAll: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/free-watch/all`);
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  getFreeWatchByLanguage: async (lang) => {
    try {
      const res = await fetch(`${API_BASE_URL}/free-watch/${encodeURIComponent(lang)}`);
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  searchFreeWatch: async (query, lang) => {
    try {
      const url = new URL(`${API_BASE_URL}/free-watch/search`);
      url.searchParams.append('q', query);
      if (lang) url.searchParams.append('lang', lang);
      const res = await fetch(url.toString());
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  // Mobile → TV cast
  createCastSession: async ({ stream_url, title, poster_url, position_seconds }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/cast/session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stream_url, title, poster_url, position_seconds })
      });
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  getCastSession: async (code) => {
    try {
      const res = await fetch(`${API_BASE_URL}/cast/${encodeURIComponent(code)}`);
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  updateCastSession: async (code, body) => {
    try {
      const res = await fetch(`${API_BASE_URL}/cast/${encodeURIComponent(code)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  endCastSession: async (code) => {
    try {
      const res = await fetch(`${API_BASE_URL}/cast/${encodeURIComponent(code)}`, {
        method: 'DELETE'
      });
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  }
};
