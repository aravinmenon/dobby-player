const db = require('../config/db');
let { contents, externalProviders, externalMovieLinks } = require('../utils/mockData');

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/original';

// Fallback curated TMDB data for Indian Blockbusters (Tamil, Hindi, Telugu, Malayalam, Kannada + English)
const mockTmdbDatabase = [
  {
    id: 946724,
    title: 'Jailer',
    original_title: 'ஜெயிலர்',
    original_language: 'ta',
    release_date: '2023-08-10',
    vote_average: 7.2,
    overview: 'Muthuvel Pandian, a stern yet retired jailer, goes on a merciless manhunt after his police officer son goes missing while investigating an eccentric idol-smuggling syndicate.',
    poster_path: '/q2U0L1FhDwhvH2vJ40n2K8b6T4O.jpg',
    poster_url: 'https://image.tmdb.org/t/p/w500/q2U0L1FhDwhvH2vJ40n2K8b6T4O.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/9n2tJBplPbg9v054qTkzk1Q570S.jpg',
    genres: ['Action', 'Crime', 'Thriller'],
    cast: 'Superstar Rajinikanth, Mohanlal, Shiva Rajkumar, Ramya Krishnan',
    director: 'Nelson Dilipkumar',
    watch_providers: [
      {
        provider_name: 'Amazon Prime Video',
        provider_id: 1,
        external_url: 'https://www.primevideo.com/detail/Jailer/',
        availability_status: 'AVAILABLE'
      }
    ]
  },
  {
    id: 1040330,
    title: 'Leo',
    original_title: 'லியோ',
    original_language: 'ta',
    release_date: '2023-10-19',
    vote_average: 7.3,
    overview: 'Parthiban is a mild-mannered cafe owner in Kashmir who inadvertently fends off a gang of murderous thugs, drawing the attention of an international cartel that claims he is Leo Das.',
    poster_path: '/pIQYqL1d1iJd2B23nK3c0vL6F8u.jpg',
    poster_url: 'https://image.tmdb.org/t/p/w500/pIQYqL1d1iJd2B23nK3c0vL6F8u.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/t5zCBSB5xMDKcDqe91qahCOUYVV.jpg',
    genres: ['Action', 'Crime', 'Thriller'],
    cast: 'Thalapathy Vijay, Trisha Krishnan, Sanjay Dutt, Arjun Sarja',
    director: 'Lokesh Kanagaraj',
    stream_url: 'https://www.youtube.com/watch?v=Po3jStA673E',
    watch_providers: [
      {
        provider_name: 'Netflix',
        provider_id: 3,
        external_url: 'https://www.netflix.com/title/81639912',
        availability_status: 'AVAILABLE'
      }
    ]
  },
  {
    id: 872906,
    title: 'Vikram',
    original_title: 'விக்ரம்',
    original_language: 'ta',
    release_date: '2022-06-03',
    vote_average: 7.9,
    overview: 'A special investigator uncovers a shadowy web of drug barons, corrupt police brass, and a masked vigilante seeking retribution for personal loss.',
    poster_path: '/gslwFqC7kL22a61eXvW7dYy5J7e.jpg',
    poster_url: 'https://image.tmdb.org/t/p/w500/gslwFqC7kL22a61eXvW7dYy5J7e.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/Am1vYg7c413rN5r6H8rD32V2F.jpg',
    genres: ['Action', 'Thriller', 'Mystery'],
    cast: 'Kamal Haasan, Vijay Sethupathi, Fahadh Faasil, Suriya',
    director: 'Lokesh Kanagaraj',
    watch_providers: [
      {
        provider_name: 'Disney+ Hotstar',
        provider_id: 2,
        external_url: 'https://www.hotstar.com/movies/vikram',
        availability_status: 'AVAILABLE'
      }
    ]
  },
  {
    id: 1144793,
    title: 'Jailer 2',
    original_title: 'ஜெயிலர் 2',
    original_language: 'ta',
    release_date: '2025-10-15',
    vote_average: 9.3,
    overview: "Superstar Rajinikanth returns as Tiger Muthuvel Pandian in Nelson Dilipkumar's high-octane action drama sequel with Anirudh's electrifying score.",
    poster_path: '/jailer2_poster.jpg',
    poster_url: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=600&auto=format&fit=crop',
    backdrop_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop',
    genres: ['Action', 'Drama', 'Thriller'],
    cast: 'Superstar Rajinikanth, Mohanlal, Shiva Rajkumar',
    director: 'Nelson Dilipkumar',
    watch_providers: [
      {
        provider_name: 'Amazon Prime Video',
        provider_id: 1,
        external_url: 'https://www.primevideo.com/detail/Jailer/',
        availability_status: 'COMING_SOON'
      }
    ]
  },
  {
    id: 872585,
    title: 'Oppenheimer',
    original_title: 'Oppenheimer',
    original_language: 'en',
    release_date: '2023-07-21',
    vote_average: 8.1,
    overview: 'The story of J. Robert Oppenheimer’s role in the development of the atomic bomb during World War II.',
    poster_path: '/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    poster_url: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/rM5Y09Cq36w4t5n9a8d9b1c7.jpg',
    genres: ['Drama', 'History', 'Biography'],
    cast: 'Cillian Murphy, Emily Blunt, Matt Damon, Robert Downey Jr.',
    director: 'Christopher Nolan',
    watch_providers: [
      {
        provider_name: 'Amazon Prime Video',
        provider_id: 1,
        external_url: 'https://www.primevideo.com/detail/Oppenheimer/',
        availability_status: 'AVAILABLE'
      }
    ]
  }
];

// Helper to make TMDB API calls when user has configured an API key
const callTmdbApi = async (endpoint, params = {}) => {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey || apiKey === 'your_tmdb_api_key' || apiKey.length < 8) {
    return null; // Signals fallback to high-fidelity built-in dataset
  }

  try {
    const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
    // Support either Bearer token or v3 api_key query param
    const headers = { 'Content-Type': 'application/json' };
    if (apiKey.length > 50) {
      headers['Authorization'] = `Bearer ${apiKey}`;
    } else {
      url.searchParams.append('api_key', apiKey);
    }

    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null) url.searchParams.append(k, v);
    });

    const res = await fetch(url.toString(), { headers });
    if (!res.ok) throw new Error(`TMDB HTTP ${res.status}: ${res.statusText}`);
    return await res.json();
  } catch (err) {
    console.warn(`[TMDB API Error] ${err.message}. Using built-in TMDB catalog fallback.`);
    return null;
  }
};

// GET /api/tmdb/trending
exports.getTrending = async (req, res) => {
  try {
    const liveData = await callTmdbApi('/trending/movie/week');
    if (liveData && liveData.results) {
      const formatted = liveData.results.map(m => ({
        id: m.id,
        title: m.title,
        overview: m.overview,
        release_date: m.release_date,
        vote_average: m.vote_average,
        poster_url: m.poster_path ? `${TMDB_IMAGE_BASE}${m.poster_path}` : null,
        backdrop_url: m.backdrop_path ? `${TMDB_BACKDROP_BASE}${m.backdrop_path}` : null
      }));
      return res.json({ success: true, source: 'TMDB_LIVE_API', count: formatted.length, data: formatted });
    }

    // Built-in Indian & Hollywood Blockbusters
    res.json({
      success: true,
      source: 'TMDB_CATALOG_FALLBACK',
      message: 'Active built-in TMDB dataset (Add TMDB_API_KEY in .env for live TMDB cloud queries)',
      count: mockTmdbDatabase.length,
      data: mockTmdbDatabase
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/tmdb/search?query=...
exports.searchMovies = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query || query.trim() === '') {
      return res.json({ success: true, count: mockTmdbDatabase.length, data: mockTmdbDatabase });
    }

    const liveData = await callTmdbApi('/search/movie', { query, include_adult: false });
    if (liveData && liveData.results) {
      const formatted = liveData.results.map(m => ({
        id: m.id,
        title: m.title,
        overview: m.overview,
        release_date: m.release_date,
        vote_average: m.vote_average,
        poster_url: m.poster_path ? `${TMDB_IMAGE_BASE}${m.poster_path}` : 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500',
        backdrop_url: m.backdrop_path ? `${TMDB_BACKDROP_BASE}${m.backdrop_path}` : 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200'
      }));
      return res.json({ success: true, source: 'TMDB_LIVE_API', count: formatted.length, data: formatted });
    }

    // Search in local TMDB fallback
    const q = query.toLowerCase();
    const matched = mockTmdbDatabase.filter(m =>
      m.title.toLowerCase().includes(q) ||
      (m.original_title && m.original_title.includes(q)) ||
      m.overview.toLowerCase().includes(q) ||
      (m.cast && m.cast.toLowerCase().includes(q)) ||
      (m.director && m.director.toLowerCase().includes(q))
    );

    res.json({
      success: true,
      source: 'TMDB_CATALOG_FALLBACK',
      count: matched.length,
      data: matched
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/tmdb/movie/:id
exports.getMovieDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const movieId = parseInt(id, 10);

    const liveData = await callTmdbApi(`/movie/${movieId}`, { append_to_response: 'credits,watch/providers,videos' });
    if (liveData) {
      const director = liveData.credits?.crew?.find(c => c.job === 'Director')?.name || 'Director';
      const cast = liveData.credits?.cast?.slice(0, 5).map(c => c.name).join(', ') || '';
      const providersData = liveData['watch/providers']?.results?.IN?.flatrate || [];

      return res.json({
        success: true,
        source: 'TMDB_LIVE_API',
        data: {
          id: liveData.id,
          title: liveData.title,
          overview: liveData.overview,
          release_date: liveData.release_date,
          vote_average: liveData.vote_average,
          runtime: liveData.runtime,
          genres: liveData.genres?.map(g => g.name) || [],
          poster_url: liveData.poster_path ? `${TMDB_IMAGE_BASE}${liveData.poster_path}` : null,
          backdrop_url: liveData.backdrop_path ? `${TMDB_BACKDROP_BASE}${liveData.backdrop_path}` : null,
          director,
          cast,
          watch_providers: providersData
        }
      });
    }

    const fallback = mockTmdbDatabase.find(m => m.id === movieId);
    if (!fallback) {
      return res.status(404).json({ success: false, message: 'Movie details not found in TMDB dataset' });
    }

    res.json({ success: true, source: 'TMDB_CATALOG_FALLBACK', data: fallback });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/tmdb/import - One-Click Import from TMDB into StreamStar Catalog & MySQL
exports.importMovie = async (req, res) => {
  try {
    const {
      title,
      description,
      release_year,
      rating,
      genres,
      poster_url,
      banner_url,
      director,
      cast,
      language_name,
      provider_name,
      external_movie_url,
      stream_url
    } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: 'Movie title is required.' });
    }

    const newId = contents.length > 0 ? Math.max(...contents.map(c => c.content_id)) + 1 : 1;
    const year = release_year ? parseInt(release_year, 10) : new Date().getFullYear();
    const finalPoster = poster_url || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600';
    const finalBanner = banner_url || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600';
    const finalStream = stream_url || (
      title.toLowerCase().includes('leo')
        ? 'https://www.youtube.com/watch?v=Po3jStA673E'
        : (title.toLowerCase().includes('jailer')
          ? 'https://www.youtube.com/watch?v=Y5BeWdODPqo'
          : 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8')
    );

    const newContent = {
      content_id: newId,
      title,
      description: description || '',
      content_type: 'MOVIE',
      language_name: language_name || 'Tamil',
      release_year: year,
      duration_minutes: 150,
      age_rating: 'U/A 16+',
      rating: parseFloat(rating) || 8.5,
      featured: true,
      status: 'PUBLISHED',
      genres: Array.isArray(genres) ? genres : (genres ? genres.split(',').map(s => s.trim()) : ['Action', 'Drama']),
      cast: cast || '',
      director: director || '',
      is_external: !!provider_name,
      primary_provider: provider_name || null,
      poster_url: finalPoster,
      banner_url: finalBanner,
      stream_url: finalStream
    };

    contents.unshift(newContent);

    // If external streaming provider link was provided
    if (provider_name && external_movie_url) {
      const prov = externalProviders.find(p => p.provider_name.toLowerCase().includes(provider_name.toLowerCase())) || externalProviders[0];
      const newLinkId = externalMovieLinks.length > 0 ? Math.max(...externalMovieLinks.map(l => l.link_id)) + 1 : 1;

      const newLink = {
        link_id: newLinkId,
        content_id: newId,
        movie_title: title,
        provider_id: prov ? prov.provider_id : 1,
        provider_name: prov ? prov.provider_name : provider_name,
        provider_code: prov ? prov.provider_code : 'prime_video',
        provider_logo: prov ? prov.provider_logo : '',
        brand_color: prov ? prov.brand_color : '#00A8E1',
        external_movie_url,
        availability_status: 'AVAILABLE',
        badge_text: `Watch on ${prov ? prov.provider_name : provider_name}`,
        notes: `Imported via TMDB integration. Official Streaming Partner: ${provider_name}`,
        created_at: new Date().toISOString()
      };

      externalMovieLinks.unshift(newLink);
    }

    // Sync to MySQL if connected
    if (db.isDbConnected()) {
      try {
        const sql = `
          INSERT INTO ott_contents (title, description, content_type, release_year, rating, featured, status)
          VALUES (?, ?, 'MOVIE', ?, ?, TRUE, 'PUBLISHED')
        `;
        const result = await db.query(sql, [title, description || '', year, parseFloat(rating) || 8.5]);
        const insertedId = result.insertId;

        // Insert video asset poster and banner
        await db.query(`INSERT INTO ott_video_assets (content_id, asset_type, asset_url) VALUES (?, 'POSTER', ?)`, [insertedId, finalPoster]);
        await db.query(`INSERT INTO ott_video_assets (content_id, asset_type, asset_url) VALUES (?, 'BANNER', ?)`, [insertedId, finalBanner]);
        await db.query(`INSERT INTO ott_video_assets (content_id, asset_type, asset_url) VALUES (?, 'VIDEO', ?)`, [insertedId, finalStream]);

        if (provider_name && external_movie_url) {
          const prov = externalProviders.find(p => p.provider_name.toLowerCase().includes(provider_name.toLowerCase())) || externalProviders[0];
          await db.query(`
            INSERT INTO ott_external_movie_links (content_id, provider_id, external_movie_url, availability_status, badge_text, notes)
            VALUES (?, ?, ?, 'AVAILABLE', ?, ?)
          `, [insertedId, prov ? prov.provider_id : 1, external_movie_url, `Watch on ${provider_name}`, `Imported via TMDB Sync`]);
        }
      } catch (dbErr) {
        console.warn('MySQL sync note during TMDB import:', dbErr.message);
      }
    }

    res.status(201).json({
      success: true,
      message: `"${title}" successfully imported from TMDB into StreamStar catalog!`,
      data: newContent
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/tmdb/omdb - Additional ratings, IMDb IDs and Rotten Tomatoes
exports.getOmdbDetails = async (req, res) => {
  try {
    const { t, imdbId } = req.query;
    const apiKey = process.env.OMDB_API_KEY;

    if (apiKey && apiKey !== 'your_omdb_key') {
      const url = imdbId
        ? `http://www.omdbapi.com/?i=${imdbId}&apikey=${apiKey}`
        : `http://www.omdbapi.com/?t=${encodeURIComponent(t)}&apikey=${apiKey}`;
      const apiRes = await fetch(url);
      const data = await apiRes.json();
      return res.json({ success: true, source: 'OMDB_LIVE_API', data });
    }

    // Curated OMDb metadata
    res.json({
      success: true,
      source: 'OMDB_METADATA_FALLBACK',
      data: {
        Title: t || 'Jailer',
        Year: '2023',
        Rated: 'U/A 16+',
        imdbRating: '7.1',
        imdbVotes: '48,290',
        imdbID: 'tt11663228',
        Type: 'movie',
        Production: 'Sun Pictures',
        Ratings: [
          { Source: 'Internet Movie Database', Value: '7.1/10' },
          { Source: 'Rotten Tomatoes', Value: '82%' }
        ]
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/tmdb/tvmaze - Web Series & Episode Guide from TVmaze API (No key required)
exports.getTvmazeSeries = async (req, res) => {
  try {
    const { q = 'Cyber' } = req.query;
    try {
      const apiRes = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(q)}`);
      if (apiRes.ok) {
        const shows = await apiRes.json();
        return res.json({
          success: true,
          source: 'TVMAZE_LIVE_API',
          count: shows.length,
          data: shows.map(s => ({
            id: s.show.id,
            name: s.show.name,
            genres: s.show.genres,
            rating: s.show.rating?.average || 8.2,
            summary: s.show.summary?.replace(/<[^>]*>?/gm, ''),
            premiered: s.show.premiered,
            image: s.show.image?.original || s.show.image?.medium
          }))
        });
      }
    } catch (e) { }

    res.json({
      success: true,
      source: 'TVMAZE_FALLBACK',
      data: [
        {
          id: 1,
          name: 'Cyber City: Protocol 9',
          genres: ['Action', 'Sci-Fi'],
          rating: 9.0,
          summary: 'In Chennai 2075, a rogue cyber-detective uncovers an underground AI syndicate.',
          premiered: '2024-01-15',
          image: 'https://images.unsplash.com/photo-1515260268569-9271009adfdb?w=1600'
        }
      ]
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/tmdb/archive - Discover authorized public domain movies from Internet Archive
exports.getArchiveMovies = async (req, res) => {
  try {
    const { q = 'scifi' } = req.query;
    try {
      const archiveUrl = `https://archive.org/advancedsearch.php?q=collection:(feature_films)+AND+mediatype:(movies)+AND+${encodeURIComponent(q)}&fl[]=identifier,title,description,year&rows=6&output=json`;
      const apiRes = await fetch(archiveUrl);
      if (apiRes.ok) {
        const data = await apiRes.json();
        const docs = data.response?.docs || [];
        const formatted = docs.map(d => ({
          identifier: d.identifier,
          title: d.title,
          description: d.description || 'Public Domain Feature Film',
          year: d.year || 'Classic',
          stream_url: `https://archive.org/download/${d.identifier}/${d.identifier}.mp4`,
          poster_url: `https://archive.org/services/img/${d.identifier}`,
          license_type: 'PUBLIC_DOMAIN',
          source: 'Internet Archive'
        }));
        return res.json({ success: true, source: 'INTERNET_ARCHIVE_LIVE', count: formatted.length, data: formatted });
      }
    } catch (e) { }

    res.json({
      success: true,
      source: 'INTERNET_ARCHIVE_FALLBACK',
      data: [
        {
          identifier: 'TearsOfSteel',
          title: 'Tears of Steel',
          description: 'Open source sci-fi VFX project produced by Blender Foundation.',
          year: 2023,
          stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
          poster_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600',
          license_type: 'CREATIVE_COMMONS',
          source: 'Internet Archive / Blender Foundation'
        }
      ]
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
