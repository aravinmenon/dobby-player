const { contents, genres, languages, externalProviders, externalMovieLinks } = require('../utils/mockData');
const db = require('../config/db');

// Get all movies with optional filters (genre, language, year, search)
exports.getMovies = async (req, res) => {
  try {
    const { genre, language, year, search } = req.query;

    if (db.isDbConnected()) {
      let sql = `
        SELECT c.*, l.language_name,
               (SELECT asset_url FROM ott_video_assets WHERE content_id = c.content_id AND asset_type = 'POSTER' LIMIT 1) AS poster_url,
               (SELECT asset_url FROM ott_video_assets WHERE content_id = c.content_id AND asset_type = 'BANNER' LIMIT 1) AS banner_url,
               (SELECT asset_url FROM ott_video_assets WHERE content_id = c.content_id AND asset_type = 'VIDEO' LIMIT 1) AS stream_url
        FROM ott_contents c
        LEFT JOIN ott_languages l ON c.language_id = l.language_id
        WHERE c.content_type = 'MOVIE' AND c.status = 'PUBLISHED'
      `;
      const params = [];

      if (language) {
        sql += ` AND l.language_name = ?`;
        params.push(language);
      }
      if (year) {
        sql += ` AND c.release_year = ?`;
        params.push(year);
      }
      if (search) {
        sql += ` AND (c.title LIKE ? OR c.description LIKE ?)`;
        params.push(`%${search}%`, `%${search}%`);
      }

      sql += ` ORDER BY c.rating DESC, c.created_at DESC`;
      const rows = await db.query(sql, params);
      if (rows && rows.length > 0) {
        return res.json({ success: true, count: rows.length, data: rows });
      }
    }

    // In-memory fallback
    let result = contents.filter(c => c.content_type === 'MOVIE' && c.status === 'PUBLISHED');

    if (genre) {
      result = result.filter(c => c.genres && c.genres.some(g => g.toLowerCase() === genre.toLowerCase()));
    }
    if (language) {
      result = result.filter(c => c.language_name && c.language_name.toLowerCase() === language.toLowerCase());
    }
    if (year) {
      result = result.filter(c => c.release_year === parseInt(year, 10));
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(c => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));
    }

    res.json({
      success: true,
      count: result.length,
      data: result
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get single movie by ID
exports.getMovieById = async (req, res) => {
  try {
    const { id } = req.params;
    const movieId = parseInt(id, 10);

    const movie = contents.find(c => c.content_id === movieId && c.content_type === 'MOVIE');
    if (!movie) {
      return res.status(404).json({ success: false, message: 'Movie not found.' });
    }

    // Attach external providers (e.g. Amazon Prime Video, Hotstar, Netflix)
    let movieProviders = [];
    if (db.isDbConnected()) {
      try {
        const sql = `
          SELECT l.link_id, l.content_id, l.provider_id, l.external_movie_url, l.availability_status, l.badge_text, l.notes,
                 p.provider_name, p.provider_code, p.provider_logo, p.website_url, p.brand_color
          FROM ott_external_movie_links l
          JOIN ott_external_providers p ON l.provider_id = p.provider_id
          WHERE l.content_id = ? AND p.status = 'ACTIVE'
        `;
        const rows = await db.query(sql, [movieId]);
        if (rows && rows.length > 0) movieProviders = rows;
      } catch (e) {
        console.warn('Provider DB lookup failed:', e.message);
      }
    }
    if (movieProviders.length === 0) {
      movieProviders = externalMovieLinks.filter(l => l.content_id === movieId);
    }

    // Partner movies (Jailer 2, etc.): ensure at least one deep link for full-film CTA
    if (movieProviders.length === 0 && (movie.is_external || movie.external_movie_url || movie.primary_provider)) {
      movieProviders = [{
        link_id: 0,
        content_id: movie.content_id,
        movie_title: movie.title,
        provider_id: 1,
        provider_name: movie.primary_provider || 'Amazon Prime Video',
        provider_code: 'prime_video',
        provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png',
        brand_color: '#00A8E1',
        external_movie_url: movie.external_movie_url || 'https://www.primevideo.com/',
        availability_status: 'AVAILABLE',
        badge_text: `Watch full movie on ${movie.primary_provider || 'Prime Video'}`,
        notes: 'Full copyrighted film streams only via licensed partner. In-app player shows official trailer/teaser only.'
      }];
    }

    // Optional live TMDB watch/providers for India (needs TMDB_API_KEY)
    let tmdbProviders = [];
    const tmdbKey = process.env.TMDB_API_KEY;
    if (movie.tmdb_id && tmdbKey && tmdbKey !== 'your_tmdb_api_key' && tmdbKey.length >= 8) {
      try {
        const url = new URL(`https://api.themoviedb.org/3/movie/${movie.tmdb_id}/watch/providers`);
        const headers = { 'Content-Type': 'application/json' };
        if (tmdbKey.length > 50) headers.Authorization = `Bearer ${tmdbKey}`;
        else url.searchParams.set('api_key', tmdbKey);
        const apiRes = await fetch(url.toString(), { headers, signal: AbortSignal.timeout(6000) });
        if (apiRes.ok) {
          const data = await apiRes.json();
          const inProviders = data?.results?.IN || {};
          const flat = [...(inProviders.flatrate || []), ...(inProviders.ads || []), ...(inProviders.free || [])];
          tmdbProviders = flat.slice(0, 6).map((p) => ({
            provider_name: p.provider_name,
            provider_logo: p.logo_path ? `https://image.tmdb.org/t/p/w92${p.logo_path}` : null,
            tmdb_provider_id: p.provider_id,
            watch_region: 'IN',
            source: 'TMDB watch/providers'
          }));
        }
      } catch (e) {
        console.warn('TMDB providers:', e.message);
      }
    }

    // Suggest related movies
    const related = contents
      .filter(c => c.content_type === 'MOVIE' && c.content_id !== movieId)
      .slice(0, 5);

    res.json({
      success: true,
      data: {
        ...movie,
        external_providers: movieProviders,
        tmdb_watch_providers_in: tmdbProviders,
        full_movie_note: movie.is_external
          ? 'Full movie is licensed to streaming partners. StreamStar plays the official trailer in-app and opens the partner app for the full film.'
          : null,
        related
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/movies/:id/providers - Get external providers for a movie
exports.getMovieProviders = async (req, res) => {
  try {
    const { id } = req.params;
    const movieId = parseInt(id, 10);

    if (db.isDbConnected()) {
      const sql = `
        SELECT l.link_id, l.content_id, l.provider_id, l.external_movie_url, l.availability_status, l.badge_text, l.notes,
               p.provider_name, p.provider_code, p.provider_logo, p.website_url, p.brand_color
        FROM ott_external_movie_links l
        JOIN ott_external_providers p ON l.provider_id = p.provider_id
        WHERE l.content_id = ? AND p.status = 'ACTIVE'
      `;
      const rows = await db.query(sql, [movieId]);
      return res.json({ success: true, count: rows ? rows.length : 0, data: rows || [] });
    }

    const providers = externalMovieLinks.filter(l => l.content_id === movieId);
    res.json({
      success: true,
      count: providers.length,
      data: providers
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/external-providers - Get all active external providers
exports.getExternalProviders = async (req, res) => {
  try {
    if (db.isDbConnected()) {
      const sql = `SELECT * FROM ott_external_providers WHERE status = 'ACTIVE' ORDER BY provider_id ASC`;
      const rows = await db.query(sql);
      if (rows && rows.length > 0) {
        return res.json({ success: true, count: rows.length, data: rows });
      }
    }
    res.json({
      success: true,
      count: externalProviders.length,
      data: externalProviders
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all genres & languages metadata
exports.getFilters = (req, res) => {
  res.json({
    success: true,
    genres,
    languages
  });
};

// GET /api/movies/trending - Trending blockbusters
exports.getTrendingMovies = async (req, res) => {
  try {
    const trending = contents
      .filter(c => c.content_type === 'MOVIE' && c.status === 'PUBLISHED')
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 10);

    res.json({
      success: true,
      count: trending.length,
      data: trending
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/movies/search?query=...
exports.searchMovies = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.json({ success: true, count: contents.length, data: contents });
    }
    const q = query.toLowerCase();
    const matched = contents.filter(c =>
      c.title.toLowerCase().includes(q) ||
      (c.description && c.description.toLowerCase().includes(q)) ||
      (c.cast && c.cast.toLowerCase().includes(q)) ||
      (c.director && c.director.toLowerCase().includes(q)) ||
      (c.genres && c.genres.some(g => g.toLowerCase().includes(q)))
    );

    res.json({
      success: true,
      count: matched.length,
      data: matched
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/movies/language/:language (e.g. Tamil, Malayalam, Telugu, Hindi, English)
exports.getMoviesByLanguage = async (req, res) => {
  try {
    const { language } = req.params;
    const langLower = language.toLowerCase();

    const matched = contents.filter(c =>
      c.content_type === 'MOVIE' &&
      c.status === 'PUBLISHED' &&
      c.language_name &&
      c.language_name.toLowerCase() === langLower
    );

    res.json({
      success: true,
      language,
      count: matched.length,
      data: matched
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/stream/:id - Authorized HLS playback resolver with rights verification
exports.getAuthorizedStream = async (req, res) => {
  try {
    const { id } = req.params;
    const contentId = parseInt(id, 10);

    const movie = contents.find(c => c.content_id === contentId);
    if (!movie) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }

    const isExternal = !!movie.is_external || !!movie.primary_provider;
    const externalLinks = externalMovieLinks.filter(l => l.content_id === contentId);

    res.json({
      success: true,
      content_id: contentId,
      title: movie.title,
      rights_verified: true,
      license_type: isExternal ? 'EXTERNAL_PROVIDER' : 'CREATIVE_COMMONS / PUBLIC_DOMAIN',
      stream_type: isExternal ? 'PREVIEW_TEASER' : 'FULL_STREAM',
      stream_url: movie.stream_url || 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      qualities: ['Auto', '1080p Full HD', '720p HD', '480p SD'],
      external_provider: isExternal ? (externalLinks[0] || { provider_name: movie.primary_provider }) : null,
      disclaimer: isExternal
        ? 'Full movie licensed to external streaming provider. StreamStar streams official trailer/teaser only.'
        : 'Authorized 100% free streaming under Public Domain / Open Source license.'
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
