// Controller for JioHotstar API Integration (The unified JioCinema + Disney+ Hotstar streaming ecosystem)
// Features: Blockbuster Movies, Hotstar Specials, ICC Cricket & Premier League

const { contents, sportsEvents, externalProviders, externalMovieLinks } = require('../utils/mockData');

// Official JioHotstar Curated Titles with real metadata & deep links
const JIOHOTSTAR_CATALOG = [
  {
    id: 'jh_vikram',
    title: 'Vikram',
    type: 'MOVIE',
    release_year: 2022,
    language: 'Tamil',
    rating: 8.3,
    duration_minutes: 175,
    genres: ['Action', 'Thriller', 'Mystery'],
    cast: 'Kamal Haasan, Vijay Sethupathi, Fahadh Faasil, Suriya',
    director: 'Lokesh Kanagaraj',
    overview: 'A high-level black-ops squad led by Amar investigates a masked vigilante gang terrorizing the city, leading to an explosive confrontation with drug kingpin Sandhanam and the mysterious Vikram.',
    poster_url: 'https://image.tmdb.org/t/p/w500/gslwFqC7kL22a61eXvW7dYy5J7e.jpg',
    banner_url: 'https://image.tmdb.org/t/p/original/Am1vYg7c413rN5r6H8rD32V2F.jpg',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    external_url: 'https://www.hotstar.com/movies/vikram',
    is_free: false,
    badge_text: 'Watch on JioHotstar'
  },
  {
    id: 'jh_brahmastra',
    title: 'Brahmastra Part One: Shiva',
    type: 'MOVIE',
    release_year: 2022,
    language: 'Hindi',
    rating: 7.2,
    duration_minutes: 167,
    genres: ['Action', 'Adventure', 'Fantasy'],
    cast: 'Ranbir Kapoor, Alia Bhatt, Amitabh Bachchan, Nagarjuna, Shah Rukh Khan',
    director: 'Ayan Mukerji',
    overview: 'Shiva, a young DJ in Mumbai, discovers his secret connection to fire and the ancient secret society of the Brahmānsh guardians.',
    poster_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    external_url: 'https://www.hotstar.com/movies/brahmastra-part-one-shiva',
    is_free: false,
    badge_text: 'Watch on JioHotstar'
  },
  {
    id: 'jh_specialops',
    title: 'Special OPS 1.5: The Himmat Story',
    type: 'SERIES',
    release_year: 2021,
    language: 'Hindi',
    rating: 8.5,
    duration_minutes: 48,
    genres: ['Action', 'Crime', 'Thriller'],
    cast: 'Kay Kay Menon, Aftab Shivdasani, Gautami Kapoor, Vinay Pathak',
    director: 'Neeraj Pandey',
    overview: 'Himmat Singh is called before an audit inquiry, where police officer Abbas Sheikh recounts the formative years and daring international intelligence operations that made Himmat a living legend.',
    poster_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    external_url: 'https://www.hotstar.com/tv/special-ops-15',
    is_free: true,
    badge_text: 'Hotstar Special'
  },
  {
    id: 'jh_hanuman',
    title: 'The Legend of Hanuman',
    type: 'SERIES',
    release_year: 2024,
    language: 'Tamil',
    rating: 9.1,
    duration_minutes: 25,
    genres: ['Animation', 'Action', 'Mythology'],
    cast: 'Sharad Kelkar (Narrator), Daman Baggan',
    director: 'Jeevan J. Kang, Navin John',
    overview: 'When the supreme demon king Ravana terrorizes the cosmic worlds, Mahadev incarnates as Hanuman to awaken his immense celestial powers.',
    poster_url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    external_url: 'https://www.hotstar.com/tv/the-legend-of-hanuman',
    is_free: true,
    badge_text: 'Watch on JioHotstar'
  }
];

// JioHotstar Live Sports Events (Cricket World Cup & Premier League)
const JIOHOTSTAR_SPORTS = [
  {
    event_id: 201,
    event_title: 'ICC Men’s T20 World Cup Final: India vs South Africa',
    sport_name: 'Cricket',
    category: 'Cricket',
    tournament: 'ICC World Cup Live on JioHotstar',
    team_one: 'India',
    team_two: 'South Africa',
    team_one_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=IND',
    team_two_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=SA',
    score_info: 'IND: 176/7 (20 ov) | SA: 169/8 (20 ov) - IND won by 7 runs!',
    event_status: 'LIVE',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    multi_cam_available: true,
    quality: '4K Dolby Vision',
    poster_url: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1200',
    external_url: 'https://www.hotstar.com/sports/cricket'
  },
  {
    event_id: 202,
    event_title: 'Premier League Super Sunday: Arsenal vs Chelsea',
    sport_name: 'Football',
    category: 'Football',
    tournament: 'Premier League on JioHotstar',
    team_one: 'Arsenal',
    team_two: 'Chelsea',
    team_one_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=ARS',
    team_two_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=CHE',
    score_info: 'ARS 2 - 1 CHE (72\')',
    event_status: 'LIVE',
    stream_url: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8',
    multi_cam_available: true,
    quality: '1080p 50fps',
    poster_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200',
    external_url: 'https://www.hotstar.com/sports/football'
  }
];

// GET /api/jiohotstar/trending
exports.getTrending = async (req, res) => {
  try {
    res.json({
      success: true,
      provider: 'JioHotstar',
      brand_color: '#0A1A3A',
      accent_color: '#1F80E0',
      website: 'https://www.hotstar.com',
      count: JIOHOTSTAR_CATALOG.length,
      data: JIOHOTSTAR_CATALOG
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/jiohotstar/sports
exports.getSports = async (req, res) => {
  try {
    res.json({
      success: true,
      provider: 'JioHotstar Sports',
      count: JIOHOTSTAR_SPORTS.length,
      data: JIOHOTSTAR_SPORTS
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/jiohotstar/search?query=...
exports.search = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.json({ success: true, count: JIOHOTSTAR_CATALOG.length, data: JIOHOTSTAR_CATALOG });
    }
    const q = query.toLowerCase();
    const results = JIOHOTSTAR_CATALOG.filter(item =>
      item.title.toLowerCase().includes(q) ||
      item.genres.some(g => g.toLowerCase().includes(q)) ||
      (item.cast && item.cast.toLowerCase().includes(q))
    );
    res.json({
      success: true,
      query,
      count: results.length,
      data: results
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/jiohotstar/import - 1-Click Import JioHotstar title into active catalog
exports.importContent = async (req, res) => {
  try {
    const { id } = req.body;
    const item = JIOHOTSTAR_CATALOG.find(c => c.id === id) || req.body;

    if (!item.title) {
      return res.status(400).json({ success: false, message: 'Title is required.' });
    }

    const newId = contents.length > 0 ? Math.max(...contents.map(c => c.content_id)) + 1 : 1;
    const newContent = {
      content_id: newId,
      title: item.title,
      description: item.overview || item.description || 'Streaming on JioHotstar.',
      content_type: item.type || 'MOVIE',
      language_name: item.language || 'Tamil',
      release_year: item.release_year || 2024,
      duration_minutes: item.duration_minutes || 150,
      age_rating: 'U/A 16+',
      rating: item.rating || 8.0,
      featured: true,
      status: 'PUBLISHED',
      genres: item.genres || ['Action', 'Thriller'],
      cast: item.cast || '',
      director: item.director || '',
      is_external: true,
      primary_provider: 'JioHotstar',
      poster_url: item.poster_url,
      banner_url: item.banner_url || item.poster_url,
      stream_url: item.stream_url || 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'
    };

    contents.unshift(newContent);

    // Register link
    const newLinkId = externalMovieLinks.length > 0 ? Math.max(...externalMovieLinks.map(l => l.link_id)) + 1 : 1;
    externalMovieLinks.unshift({
      link_id: newLinkId,
      content_id: newId,
      movie_title: item.title,
      provider_id: 2,
      provider_name: 'JioHotstar',
      provider_code: 'jiohotstar',
      provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Disney%2B_Hotstar_logo.svg',
      brand_color: '#1F80E0',
      external_movie_url: item.external_url || 'https://www.hotstar.com',
      availability_status: 'AVAILABLE',
      badge_text: item.badge_text || 'Watch on JioHotstar',
      notes: 'Official Streaming Partner: JioHotstar (Disney+ Hotstar).',
      created_at: new Date().toISOString()
    });

    res.status(201).json({
      success: true,
      message: `"${item.title}" successfully imported from JioHotstar into StreamStar catalog!`,
      data: newContent
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
