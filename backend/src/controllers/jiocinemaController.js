// Controller for JioCinema Integration - Free Movies, Web Series & Live Sports
// JioCinema (now JioStar / JioHotstar ecosystem)

const { contents, sportsEvents, externalProviders, externalMovieLinks } = require('../utils/mockData');

// Official JioCinema Curated Titles with real metadata & deep links
const JIO_CINEMA_CATALOG = [
  {
    id: 'jc_stree2',
    title: 'Stree 2: Sarkate Ka Aatank',
    type: 'MOVIE',
    release_year: 2024,
    language: 'Hindi',
    rating: 8.4,
    duration_minutes: 147,
    genres: ['Comedy', 'Horror'],
    cast: 'Shraddha Kapoor, Rajkummar Rao, Pankaj Tripathi, Abhishek Banerjee',
    director: 'Amar Kaushik',
    overview: 'After defeating Stree, the town of Chanderi faces a new headless terror named Sarkata, forcing Vicky and his gang to seek Stree’s help to save the town.',
    poster_url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    external_url: 'https://www.jiocinema.com/movies/stree-2/3987114',
    is_free: false,
    badge_text: 'Watch on JioCinema'
  },
  {
    id: 'jc_vikramvedha',
    title: 'Vikram Vedha (Hindi Blockbuster)',
    type: 'MOVIE',
    release_year: 2022,
    language: 'Hindi',
    rating: 8.1,
    duration_minutes: 156,
    genres: ['Action', 'Crime', 'Thriller'],
    cast: 'Hrithik Roshan, Saif Ali Khan, Radhika Apte, Rohit Saraf',
    director: 'Pushkar–Gayathri',
    overview: 'Vikram, an uncompromising police inspector, tracks down and kills ruthless criminals. When notorious gangster Vedha surrenders voluntarily, a battle of wits begins.',
    poster_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    external_url: 'https://www.jiocinema.com/movies/vikram-vedha/3750831',
    is_free: true,
    badge_text: 'Watch Free on JioCinema'
  },
  {
    id: 'jc_bhediya',
    title: 'Bhediya',
    type: 'MOVIE',
    release_year: 2022,
    language: 'Hindi',
    rating: 7.7,
    duration_minutes: 156,
    genres: ['Comedy', 'Horror', 'Sci-Fi'],
    cast: 'Varun Dhawan, Kriti Sanon, Deepak Dobriyal, Abhishek Banerjee',
    director: 'Amar Kaushik',
    overview: 'Set in the dense forests of Arunachal Pradesh, Bhaskar finds himself transforming into a mythical werewolf after being bitten by a wild wolf.',
    poster_url: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    external_url: 'https://www.jiocinema.com/movies/bhediya/3750821',
    is_free: true,
    badge_text: 'Watch Free on JioCinema'
  },
  {
    id: 'jc_asur',
    title: 'Asur: Welcome to Your Dark Side',
    type: 'SERIES',
    release_year: 2023,
    language: 'Hindi',
    rating: 8.9,
    duration_minutes: 50,
    genres: ['Crime', 'Drama', 'Mystery'],
    cast: 'Arshad Warsi, Barun Sobti, Anupriya Goenka, Ridhi Dogra',
    director: 'Oni Sen',
    overview: 'A unique psychological thriller that pits two opposing worlds against each other: the forensic sciences and deep mystic Hindu mythology.',
    poster_url: 'https://images.unsplash.com/photo-1514533450685-4493e01d1fdc?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    external_url: 'https://www.jiocinema.com/tv-shows/asur/3500247',
    is_free: true,
    badge_text: 'Watch Free on JioCinema'
  }
];

// Curated JioCinema Live Sports (IPL & T20 Cricket)
const JIO_CINEMA_SPORTS = [
  {
    event_id: 101,
    event_title: 'T20 Premier League: Chennai Super Kings vs Mumbai Indians',
    sport_name: 'Cricket',
    category: 'Cricket',
    tournament: 'JioCinema Live Cricket',
    team_one: 'Chennai Super Kings',
    team_two: 'Mumbai Indians',
    team_one_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=CSK',
    team_two_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=MI',
    score_info: 'CSK: 198/4 (19.1 ov) | Need 4 runs in 5 balls',
    event_status: 'LIVE',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    multi_cam_available: true,
    quality: '4K Ultra HD',
    poster_url: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1200',
    external_url: 'https://www.jiocinema.com/sports'
  },
  {
    event_id: 102,
    event_title: 'Indian Super League (ISL): Kerala Blasters vs Mohun Bagan',
    sport_name: 'Football',
    category: 'Football',
    tournament: 'JioCinema Sports Football',
    team_one: 'Kerala Blasters',
    team_two: 'Mohun Bagan',
    team_one_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=KBFC',
    team_two_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=MBFC',
    score_info: 'KBFC 2 - 2 MBFC (85\')',
    event_status: 'LIVE',
    stream_url: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8',
    multi_cam_available: true,
    quality: '1080p Full HD',
    poster_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200',
    external_url: 'https://www.jiocinema.com/sports'
  }
];

// GET /api/jiocinema/trending - Get trending JioCinema free movies & originals
exports.getTrending = async (req, res) => {
  try {
    res.json({
      success: true,
      provider: 'JioCinema',
      brand_color: '#D9008D',
      website: 'https://www.jiocinema.com',
      count: JIO_CINEMA_CATALOG.length,
      data: JIO_CINEMA_CATALOG
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/jiocinema/sports - Get live JioCinema cricket & sports streams
exports.getSports = async (req, res) => {
  try {
    res.json({
      success: true,
      provider: 'JioCinema Sports',
      count: JIO_CINEMA_SPORTS.length,
      data: JIO_CINEMA_SPORTS
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/jiocinema/search?query=...
exports.search = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.json({ success: true, count: JIO_CINEMA_CATALOG.length, data: JIO_CINEMA_CATALOG });
    }
    const q = query.toLowerCase();
    const results = JIO_CINEMA_CATALOG.filter(item =>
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

// POST /api/jiocinema/import - 1-Click Import a JioCinema movie into the active catalog
exports.importContent = async (req, res) => {
  try {
    const { id } = req.body;
    const item = JIO_CINEMA_CATALOG.find(c => c.id === id) || req.body;

    if (!item.title) {
      return res.status(400).json({ success: false, message: 'Movie title is required.' });
    }

    const newId = contents.length > 0 ? Math.max(...contents.map(c => c.content_id)) + 1 : 1;
    const newContent = {
      content_id: newId,
      title: item.title,
      description: item.overview || item.description || 'Streaming on JioCinema.',
      content_type: item.type || 'MOVIE',
      language_name: item.language || 'Hindi',
      release_year: item.release_year || 2024,
      duration_minutes: item.duration_minutes || 140,
      age_rating: 'U/A 16+',
      rating: item.rating || 8.0,
      featured: true,
      status: 'PUBLISHED',
      genres: item.genres || ['Action', 'Thriller'],
      cast: item.cast || '',
      director: item.director || '',
      is_external: true,
      primary_provider: 'JioCinema',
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
      provider_id: 6,
      provider_name: 'JioCinema',
      provider_code: 'jiocinema',
      provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/JioCinema_logo.svg',
      brand_color: '#D9008D',
      external_movie_url: item.external_url || 'https://www.jiocinema.com',
      availability_status: 'AVAILABLE',
      badge_text: item.is_free ? 'Watch Free on JioCinema' : 'Watch on JioCinema',
      notes: 'Official Streaming Partner: JioCinema.',
      created_at: new Date().toISOString()
    });

    res.status(201).json({
      success: true,
      message: `"${item.title}" successfully imported from JioCinema into StreamStar catalog!`,
      data: newContent
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
