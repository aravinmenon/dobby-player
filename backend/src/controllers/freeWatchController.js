/**
 * Free-to-Watch Multi-Language Aggregator
 * Languages: Tamil (ta), Telugu (te), Kannada (kn), Malayalam (ml), Hindi (hi), English (en)
 *
 * Legal sources only:
 * 1) YouTube Data API  – official free/full movies & trailers (embed)
 * 2) Internet Archive  – public-domain / CC films (direct stream)
 * 3) TMDB Discover     – metadata + free/ads watch providers in India
 * 4) Wikimedia Commons – open-licensed shorts / classics
 *
 * Note: New commercial blockbusters (Netflix/Prime/Hotstar) cannot be
 * re-hosted. TMDB/Watchmode only tell WHERE they are available.
 */

const TMDB_BASE = 'https://api.themoviedb.org/3';
const TMDB_IMG = 'https://image.tmdb.org/t/p/w500';
const YT_BASE = 'https://www.googleapis.com/youtube/v3';

const LANGUAGES = [
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', tmdb: 'ta', archiveQuery: 'tamil movie OR tamil film', youtubeQuery: 'Tamil full movie free' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', tmdb: 'te', archiveQuery: 'telugu movie OR telugu film', youtubeQuery: 'Telugu full movie free' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', tmdb: 'kn', archiveQuery: 'kannada movie OR kannada film', youtubeQuery: 'Kannada full movie free' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', tmdb: 'ml', archiveQuery: 'malayalam movie OR malayalam film', youtubeQuery: 'Malayalam full movie free' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', tmdb: 'hi', archiveQuery: 'hindi movie OR bollywood public domain', youtubeQuery: 'Hindi full movie free' },
  { code: 'en', name: 'English', native: 'English', tmdb: 'en', archiveQuery: 'feature_films public domain', youtubeQuery: 'English full movie free public domain' }
];

/** Curated legal free titles. Direct streams = Archive/Commons; Indian langs open via YouTube search until YOUTUBE_API_KEY is set. */
const CURATED_FREE = {
  ta: [
    {
      id: 'fw_ta_1',
      title: 'Tamil Free Full Movies (Official YouTube)',
      language: 'Tamil',
      language_code: 'ta',
      year: 2024,
      rating: 8.0,
      genres: ['Action', 'Drama'],
      description: 'Browse free Tamil full movies from rights-holder YouTube channels. Add YOUTUBE_API_KEY for in-app embeds.',
      poster_url: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&auto=format&fit=crop',
      stream_type: 'youtube_hub',
      stream_url: null,
      watch_url: 'https://www.youtube.com/results?search_query=Tamil+full+movie+free',
      source: 'YouTube (Free / Official channels)',
      is_free: true,
      license: 'Platform free / rights-holder upload'
    },
    {
      id: 'fw_ta_2',
      title: 'Tamil Films on Internet Archive',
      language: 'Tamil',
      language_code: 'ta',
      year: 1960,
      rating: 7.2,
      genres: ['Classic', 'Drama'],
      description: 'Search Archive.org for older Tamil cinema. Always verify license before commercial use.',
      poster_url: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&auto=format&fit=crop',
      stream_type: 'archive_hub',
      stream_url: null,
      watch_url: 'https://archive.org/search?query=tamil+film',
      source: 'Internet Archive',
      is_free: true,
      license: 'Public Domain / Review required'
    }
  ],
  te: [
    {
      id: 'fw_te_1',
      title: 'Telugu Free Full Movies (Official YouTube)',
      language: 'Telugu',
      language_code: 'te',
      year: 2024,
      rating: 7.8,
      genres: ['Action', 'Drama'],
      description: 'Free Telugu full movies from official YouTube distributors. Set YOUTUBE_API_KEY for live catalog.',
      poster_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop',
      stream_type: 'youtube_hub',
      stream_url: null,
      watch_url: 'https://www.youtube.com/results?search_query=Telugu+full+movie+free',
      source: 'YouTube (Free / Official channels)',
      is_free: true,
      license: 'Platform free / rights-holder upload'
    }
  ],
  kn: [
    {
      id: 'fw_kn_1',
      title: 'Kannada Free Full Movies (Official YouTube)',
      language: 'Kannada',
      language_code: 'kn',
      year: 2024,
      rating: 7.6,
      genres: ['Drama', 'Action'],
      description: 'Free Kannada movies from official YouTube channels. Set YOUTUBE_API_KEY for live embeds.',
      poster_url: 'https://images.unsplash.com/photo-1440404653325-ab127d49abb1?w=600&auto=format&fit=crop',
      stream_type: 'youtube_hub',
      stream_url: null,
      watch_url: 'https://www.youtube.com/results?search_query=Kannada+full+movie+free',
      source: 'YouTube (Free / Official channels)',
      is_free: true,
      license: 'Platform free / rights-holder upload'
    }
  ],
  ml: [
    {
      id: 'fw_ml_1',
      title: 'Malayalam Free Full Movies (Official YouTube)',
      language: 'Malayalam',
      language_code: 'ml',
      year: 2024,
      rating: 7.9,
      genres: ['Thriller', 'Drama'],
      description: 'Free Malayalam films from official YouTube movie channels.',
      poster_url: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600&auto=format&fit=crop',
      stream_type: 'youtube_hub',
      stream_url: null,
      watch_url: 'https://www.youtube.com/results?search_query=Malayalam+full+movie+free',
      source: 'YouTube (Free / Official channels)',
      is_free: true,
      license: 'Platform free / rights-holder upload'
    }
  ],
  hi: [
    {
      id: 'fw_hi_1',
      title: 'Hindi Free Full Movies (Official YouTube)',
      language: 'Hindi',
      language_code: 'hi',
      year: 2024,
      rating: 7.7,
      genres: ['Drama', 'Action'],
      description: 'Free Hindi full movies from Goldmines, Ultra and other official YouTube channels.',
      poster_url: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&auto=format&fit=crop',
      stream_type: 'youtube_hub',
      stream_url: null,
      watch_url: 'https://www.youtube.com/results?search_query=Hindi+full+movie+free',
      source: 'YouTube (Free / Official channels)',
      is_free: true,
      license: 'Platform free / rights-holder upload'
    }
  ],
  en: [
    {
      id: 'fw_en_1',
      title: 'Night of the Living Dead',
      language: 'English',
      language_code: 'en',
      year: 1968,
      rating: 7.9,
      genres: ['Horror', 'Classic'],
      description: 'Verified public-domain feature — free to stream worldwide.',
      poster_url: 'https://archive.org/services/img/night_of_the_living_dead',
      stream_type: 'archive',
      stream_url: 'https://archive.org/download/night_of_the_living_dead/night_of_the_living_dead_512kb.mp4',
      watch_url: 'https://archive.org/details/night_of_the_living_dead',
      source: 'Internet Archive',
      is_free: true,
      license: 'Public Domain'
    },
    {
      id: 'fw_en_2',
      title: 'Big Buck Bunny',
      language: 'English',
      language_code: 'en',
      year: 2008,
      rating: 8.2,
      genres: ['Animation', 'Family'],
      description: 'Blender Foundation open movie — Creative Commons.',
      poster_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Big_buck_bunny_poster_big.jpg/640px-Big_buck_bunny_poster_big.jpg',
      stream_type: 'commons',
      stream_url: 'https://upload.wikimedia.org/wikipedia/commons/c/c0/Big_Buck_Bunny_4K.webm',
      watch_url: 'https://commons.wikimedia.org/wiki/File:Big_Buck_Bunny_4K.webm',
      source: 'Wikimedia Commons',
      is_free: true,
      license: 'CC BY 3.0'
    },
    {
      id: 'fw_en_3',
      title: 'His Girl Friday',
      language: 'English',
      language_code: 'en',
      year: 1940,
      rating: 7.9,
      genres: ['Comedy', 'Romance'],
      description: 'Public-domain screwball comedy classic.',
      poster_url: 'https://archive.org/services/img/his_girl_friday',
      stream_type: 'archive',
      stream_url: 'https://archive.org/download/his_girl_friday/his_girl_friday_512kb.mp4',
      watch_url: 'https://archive.org/details/his_girl_friday',
      source: 'Internet Archive',
      is_free: true,
      license: 'Public Domain'
    },
    {
      id: 'fw_en_4',
      title: 'Charade',
      language: 'English',
      language_code: 'en',
      year: 1963,
      rating: 7.9,
      genres: ['Mystery', 'Thriller'],
      description: 'Cary Grant & Audrey Hepburn public-domain classic.',
      poster_url: 'https://archive.org/services/img/Charade_1963',
      stream_type: 'archive',
      stream_url: 'https://archive.org/download/Charade_1963/Charade_1963_512kb.mp4',
      watch_url: 'https://archive.org/details/Charade_1963',
      source: 'Internet Archive',
      is_free: true,
      license: 'Public Domain'
    }
  ]
};

const getTmdbKey = () => {
  const key = process.env.TMDB_API_KEY;
  return key && key !== 'your_tmdb_api_key' && key.length >= 8 ? key : null;
};

const getYoutubeKey = () => {
  const key = process.env.YOUTUBE_API_KEY;
  return key && key !== 'your_youtube_api_key' && key.length >= 8 ? key : null;
};

const findLanguage = (codeOrName) => {
  const q = String(codeOrName || '').toLowerCase().trim();
  return LANGUAGES.find(
    (l) => l.code === q || l.name.toLowerCase() === q || l.tmdb === q
  ) || null;
};

async function fetchTmdbFreeByLanguage(lang) {
  const apiKey = getTmdbKey();
  if (!apiKey) return [];

  try {
    const url = new URL(`${TMDB_BASE}/discover/movie`);
    const headers = { 'Content-Type': 'application/json' };
    if (apiKey.length > 50) {
      headers.Authorization = `Bearer ${apiKey}`;
    } else {
      url.searchParams.set('api_key', apiKey);
    }
    url.searchParams.set('with_original_language', lang.tmdb);
    url.searchParams.set('watch_region', 'IN');
    url.searchParams.set('with_watch_monetization_types', 'free|ads');
    url.searchParams.set('sort_by', 'popularity.desc');
    url.searchParams.set('page', '1');

    const res = await fetch(url.toString(), { headers, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.results || []).slice(0, 12).map((m) => ({
      id: `tmdb_${m.id}`,
      tmdb_id: m.id,
      title: m.title,
      language: lang.name,
      language_code: lang.code,
      year: m.release_date ? Number(m.release_date.slice(0, 4)) : null,
      rating: m.vote_average || 0,
      genres: [],
      description: m.overview || '',
      poster_url: m.poster_path ? `${TMDB_IMG}${m.poster_path}` : null,
      stream_type: 'tmdb_free_ads',
      stream_url: null,
      watch_url: `https://www.themoviedb.org/movie/${m.id}/watch?locale=IN`,
      source: 'TMDB (Free / Ads in India)',
      is_free: true,
      license: 'Free-with-ads via listed providers — open partner link'
    }));
  } catch (err) {
    console.warn('[FreeWatch] TMDB:', err.message);
    return [];
  }
}

async function fetchYoutubeFreeByLanguage(lang) {
  const apiKey = getYoutubeKey();
  if (!apiKey) return [];

  try {
    const url = new URL(`${YT_BASE}/search`);
    url.searchParams.set('part', 'snippet');
    url.searchParams.set('q', lang.youtubeQuery);
    url.searchParams.set('type', 'video');
    url.searchParams.set('videoEmbeddable', 'true');
    url.searchParams.set('videoSyndicated', 'true');
    url.searchParams.set('maxResults', '10');
    url.searchParams.set('regionCode', 'IN');
    url.searchParams.set('relevanceLanguage', lang.tmdb);
    url.searchParams.set('key', apiKey);

    const res = await fetch(url.toString(), { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.items || []).map((item) => {
      const vid = item.id?.videoId;
      return {
        id: `yt_${vid}`,
        youtube_id: vid,
        title: item.snippet?.title || 'YouTube Free Movie',
        language: lang.name,
        language_code: lang.code,
        year: item.snippet?.publishedAt ? Number(item.snippet.publishedAt.slice(0, 4)) : null,
        rating: 7.5,
        genres: ['Free', 'YouTube'],
        description: item.snippet?.description || '',
        poster_url: item.snippet?.thumbnails?.high?.url || item.snippet?.thumbnails?.medium?.url,
        stream_type: 'youtube',
        stream_url: `https://www.youtube.com/embed/${vid}`,
        watch_url: `https://www.youtube.com/watch?v=${vid}`,
        source: `YouTube · ${item.snippet?.channelTitle || 'Channel'}`,
        is_free: true,
        license: 'YouTube free embed (uploader rights)'
      };
    });
  } catch (err) {
    console.warn('[FreeWatch] YouTube:', err.message);
    return [];
  }
}

async function fetchArchiveByLanguage(lang) {
  try {
    const q = `(${lang.archiveQuery}) AND mediatype:movies`;
    const searchUrl =
      `https://archive.org/advancedsearch.php?q=${encodeURIComponent(q)}` +
      `&fl[]=identifier,title,description,year,language&rows=8&page=1&output=json`;
    const res = await fetch(searchUrl, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return [];
    const data = await res.json();
    const docs = data?.response?.docs || [];
    return docs.map((d) => ({
      id: `ia_${d.identifier}`,
      identifier: d.identifier,
      title: d.title || d.identifier,
      language: lang.name,
      language_code: lang.code,
      year: d.year ? Number(d.year) : null,
      rating: 7.0,
      genres: ['Archive', 'Classic'],
      description: (typeof d.description === 'string' ? d.description : 'Archive.org movie').slice(0, 280),
      poster_url: `https://archive.org/services/img/${d.identifier}`,
      stream_type: 'archive',
      stream_url: `https://archive.org/download/${d.identifier}/${d.identifier}.mp4`,
      watch_url: `https://archive.org/details/${d.identifier}`,
      source: 'Internet Archive',
      is_free: true,
      license: 'Uploader-declared — review before commercial use',
      requiresRightsReview: true
    }));
  } catch (err) {
    console.warn('[FreeWatch] Archive:', err.message);
    return [];
  }
}

async function buildLanguageCatalog(lang) {
  const [tmdb, youtube, archive] = await Promise.all([
    fetchTmdbFreeByLanguage(lang),
    fetchYoutubeFreeByLanguage(lang),
    fetchArchiveByLanguage(lang)
  ]);

  const curated = CURATED_FREE[lang.code] || [];
  const merged = [...youtube, ...archive, ...tmdb];
  const seen = new Set();
  const unique = [];
  for (const item of merged) {
    const key = (item.title || '').toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
  }

  const data = unique.length > 0 ? unique : curated;
  const sources = [];
  if (youtube.length) sources.push('YouTube Data API');
  if (archive.length) sources.push('Internet Archive');
  if (tmdb.length) sources.push('TMDB Free/Ads');
  if (!sources.length) sources.push('Curated Free Catalog');

  return {
    language: lang,
    count: data.length,
    sources,
    data: unique.length > 0 ? [...unique.slice(0, 20), ...curated.filter((c) => !seen.has(c.title.toLowerCase()))].slice(0, 24) : curated
  };
}

// GET /api/free-watch/languages
exports.listLanguages = async (_req, res) => {
  res.json({
    success: true,
    message: 'Supported free-to-watch languages for StreamStar',
    recommended_apis: [
      { name: 'YouTube Data API v3', role: 'Free / official full movies & trailers (embed)', env: 'YOUTUBE_API_KEY', signup: 'https://console.cloud.google.com/apis/library/youtube.googleapis.com' },
      { name: 'TMDB API', role: 'Metadata + free/ads providers in India by language', env: 'TMDB_API_KEY', signup: 'https://www.themoviedb.org/settings/api' },
      { name: 'Internet Archive', role: 'Public-domain direct MP4 streams (no key)', env: null, signup: 'https://archive.org/developers' },
      { name: 'Wikimedia Commons', role: 'Open-licensed videos (no key)', env: null, signup: 'https://commons.wikimedia.org' },
      { name: 'Watchmode / JustWatch via TMDB', role: 'Where to watch paid titles legally', env: 'WATCHMODE_API_KEY', signup: 'https://api.watchmode.com/' }
    ],
    count: LANGUAGES.length,
    data: LANGUAGES.map((l) => ({
      code: l.code,
      name: l.name,
      native: l.native,
      curated_count: (CURATED_FREE[l.code] || []).length
    }))
  });
};

// GET /api/free-watch/all
exports.getAllFreeWatch = async (_req, res) => {
  try {
    const catalogs = await Promise.all(LANGUAGES.map((l) => buildLanguageCatalog(l)));
    const byLanguage = {};
    catalogs.forEach((c) => {
      byLanguage[c.language.code] = {
        name: c.language.name,
        native: c.language.native,
        count: c.count,
        sources: c.sources,
        items: c.data
      };
    });

    res.json({
      success: true,
      message: 'Free-to-watch catalog for Tamil, Telugu, Kannada, Malayalam, Hindi & English',
      apis_active: {
        tmdb: !!getTmdbKey(),
        youtube: !!getYoutubeKey(),
        archive: true,
        commons: true
      },
      languages: LANGUAGES.map((l) => l.code),
      byLanguage
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/free-watch/:lang  (ta|te|kn|ml|hi|en or Tamil|...)
exports.getFreeByLanguage = async (req, res) => {
  try {
    const lang = findLanguage(req.params.lang);
    if (!lang) {
      return res.status(400).json({
        success: false,
        message: 'Unsupported language. Use: ta, te, kn, ml, hi, en (or Tamil, Telugu, Kannada, Malayalam, Hindi, English)'
      });
    }

    const catalog = await buildLanguageCatalog(lang);
    res.json({
      success: true,
      language: {
        code: lang.code,
        name: lang.name,
        native: lang.native
      },
      sources: catalog.sources,
      apis_active: {
        tmdb: !!getTmdbKey(),
        youtube: !!getYoutubeKey(),
        archive: true
      },
      count: catalog.data.length,
      data: catalog.data
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

async function searchArchiveLive(query) {
  try {
    const q = `(${query}) AND mediatype:movies`;
    const searchUrl =
      `https://archive.org/advancedsearch.php?q=${encodeURIComponent(q)}` +
      `&fl[]=identifier,title,description,year,language&rows=16&page=1&output=json`;
    const res = await fetch(searchUrl, { signal: AbortSignal.timeout(7000) });
    if (!res.ok) return [];
    const data = await res.json();
    return (data?.response?.docs || []).map((d) => ({
      id: `ia_${d.identifier}`,
      identifier: d.identifier,
      title: d.title || d.identifier,
      language: Array.isArray(d.language) ? d.language[0] : (d.language || 'Unknown'),
      language_code: 'en',
      year: d.year ? Number(d.year) : null,
      rating: 7.2,
      genres: ['Free', 'Archive'],
      description: (typeof d.description === 'string' ? d.description : 'Free film on Internet Archive').slice(0, 280),
      poster_url: `https://archive.org/services/img/${d.identifier}`,
      stream_type: 'archive',
      stream_url: `https://archive.org/download/${d.identifier}/${d.identifier}.mp4`,
      watch_url: `https://archive.org/details/${d.identifier}`,
      source: 'Internet Archive',
      is_free: true,
      license: 'Uploader-declared — review before commercial use',
      playable: true
    }));
  } catch (err) {
    console.warn('[FreeSearch] Archive:', err.message);
    return [];
  }
}

async function searchYoutubeLive(query, langCode) {
  const apiKey = getYoutubeKey();
  if (!apiKey) return [];
  try {
    const url = new URL(`${YT_BASE}/search`);
    url.searchParams.set('part', 'snippet');
    url.searchParams.set('q', `${query} full movie free`);
    url.searchParams.set('type', 'video');
    url.searchParams.set('videoEmbeddable', 'true');
    url.searchParams.set('videoSyndicated', 'true');
    url.searchParams.set('maxResults', '12');
    url.searchParams.set('regionCode', 'IN');
    if (langCode) url.searchParams.set('relevanceLanguage', langCode);
    url.searchParams.set('key', apiKey);

    const res = await fetch(url.toString(), { signal: AbortSignal.timeout(7000) });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.items || []).map((item) => {
      const vid = item.id?.videoId;
      return {
        id: `yt_${vid}`,
        youtube_id: vid,
        title: item.snippet?.title || 'YouTube Free Movie',
        language: langCode || 'multi',
        language_code: langCode || 'en',
        year: item.snippet?.publishedAt ? Number(item.snippet.publishedAt.slice(0, 4)) : null,
        rating: 7.5,
        genres: ['Free', 'YouTube'],
        description: item.snippet?.description || '',
        poster_url: item.snippet?.thumbnails?.high?.url || item.snippet?.thumbnails?.medium?.url,
        stream_type: 'youtube',
        stream_url: `https://www.youtube.com/embed/${vid}`,
        watch_url: `https://www.youtube.com/watch?v=${vid}`,
        source: `YouTube · ${item.snippet?.channelTitle || 'Channel'}`,
        is_free: true,
        license: 'YouTube free embed (uploader rights)',
        playable: true
      };
    });
  } catch (err) {
    console.warn('[FreeSearch] YouTube:', err.message);
    return [];
  }
}

async function searchTmdbLive(query) {
  const apiKey = getTmdbKey();
  if (!apiKey) return [];
  try {
    const url = new URL(`${TMDB_BASE}/search/movie`);
    const headers = { 'Content-Type': 'application/json' };
    if (apiKey.length > 50) headers.Authorization = `Bearer ${apiKey}`;
    else url.searchParams.set('api_key', apiKey);
    url.searchParams.set('query', query);
    url.searchParams.set('include_adult', 'false');
    url.searchParams.set('region', 'IN');

    const res = await fetch(url.toString(), { headers, signal: AbortSignal.timeout(7000) });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.results || []).slice(0, 12).map((m) => ({
      id: `tmdb_${m.id}`,
      tmdb_id: m.id,
      title: m.title,
      language: m.original_language || 'en',
      language_code: m.original_language || 'en',
      year: m.release_date ? Number(m.release_date.slice(0, 4)) : null,
      rating: m.vote_average || 0,
      genres: ['TMDB'],
      description: m.overview || '',
      poster_url: m.poster_path ? `${TMDB_IMG}${m.poster_path}` : null,
      stream_type: 'tmdb_free_ads',
      stream_url: null,
      watch_url: `https://www.themoviedb.org/movie/${m.id}/watch?locale=IN`,
      source: 'TMDB (find free/ads providers in India)',
      is_free: true,
      license: 'Metadata + partner free/ads links',
      playable: false
    }));
  } catch (err) {
    console.warn('[FreeSearch] TMDB:', err.message);
    return [];
  }
}

function searchCuratedFallback(query) {
  const q = query.toLowerCase();
  const all = Object.values(CURATED_FREE).flat();
  return all.filter(
    (item) =>
      (item.title && item.title.toLowerCase().includes(q)) ||
      (item.description && item.description.toLowerCase().includes(q)) ||
      (item.language && item.language.toLowerCase().includes(q))
  );
}

// GET /api/free-watch/search?q=...&lang=ta
// Live third-party free movie search: Archive + YouTube + TMDB
exports.searchFreeWatch = async (req, res) => {
  try {
    const raw = String(req.query.q || '').trim();
    if (!raw) {
      return res.status(400).json({ success: false, message: 'Query q is required' });
    }

    const langFilter = req.query.lang ? findLanguage(req.query.lang) : null;
    const langCode = langFilter?.tmdb || undefined;
    const archiveQuery = langFilter
      ? `${raw} ${langFilter.archiveQuery}`
      : `${raw} movie OR film`;

    const [archive, youtube, tmdb] = await Promise.all([
      searchArchiveLive(archiveQuery),
      searchYoutubeLive(raw, langCode),
      searchTmdbLive(raw)
    ]);

    const curated = searchCuratedFallback(raw);
    const merged = [...youtube, ...archive, ...tmdb, ...curated];
    const seen = new Set();
    const data = [];
    for (const item of merged) {
      const key = `${(item.title || '').toLowerCase()}|${item.source || ''}`;
      if (!item.title || seen.has(key)) continue;
      seen.add(key);
      data.push(item);
    }

    const sourcesUsed = [];
    if (youtube.length) sourcesUsed.push('YouTube Data API');
    if (archive.length) sourcesUsed.push('Internet Archive');
    if (tmdb.length) sourcesUsed.push('TMDB');
    if (curated.length) sourcesUsed.push('Curated Free Catalog');
    if (!sourcesUsed.length) sourcesUsed.push('No live hits — try another title');

    res.json({
      success: true,
      query: raw,
      language: langFilter
        ? { code: langFilter.code, name: langFilter.name }
        : null,
      apis_active: {
        tmdb: !!getTmdbKey(),
        youtube: !!getYoutubeKey(),
        archive: true
      },
      sources: sourcesUsed,
      count: data.length,
      playable_count: data.filter((d) => d.playable || d.stream_url).length,
      data: data.slice(0, 40)
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.LANGUAGES = LANGUAGES;
exports.buildLanguageCatalog = buildLanguageCatalog;
