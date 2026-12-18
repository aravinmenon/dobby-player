let { contents, sportsEvents, banners, users, externalProviders, externalMovieLinks } = require('../utils/mockData');
const db = require('../config/db');

// Get overall platform stats
exports.getAdminStats = (req, res) => {
  const moviesCount = contents.filter(c => c.content_type === 'MOVIE').length;
  const seriesCount = contents.filter(c => c.content_type === 'SERIES').length;
  const liveSportsCount = sportsEvents.filter(s => s.event_status === 'LIVE').length;
  const totalUsers = users.length;

  res.json({
    success: true,
    stats: {
      totalMovies: moviesCount,
      totalSeries: seriesCount,
      activeLiveSports: liveSportsCount,
      totalUsers,
      totalStreamsAvailable: moviesCount + seriesCount + sportsEvents.length,
      platformStatus: 'Operational - 100% Free OTT Tier'
    }
  });
};

// Add new movie or series
exports.createContent = (req, res) => {
  const {
    title,
    description,
    content_type,
    language_name,
    release_year,
    duration_minutes,
    age_rating,
    rating,
    genres,
    poster_url,
    banner_url,
    stream_url
  } = req.body;

  if (!title || !content_type) {
    return res.status(400).json({ success: false, message: 'Title and content_type are required.' });
  }

  const newId = contents.length > 0 ? Math.max(...contents.map(c => c.content_id)) + 1 : 1;
  const newContent = {
    content_id: newId,
    title,
    description: description || '',
    content_type: content_type.toUpperCase(),
    language_name: language_name || 'English',
    release_year: release_year || new Date().getFullYear(),
    duration_minutes: duration_minutes || (content_type === 'MOVIE' ? 120 : null),
    age_rating: age_rating || 'U/A 13+',
    rating: parseFloat(rating) || 8.0,
    featured: true,
    status: 'PUBLISHED',
    genres: Array.isArray(genres) ? genres : ['Action'],
    poster_url: poster_url || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600',
    banner_url: banner_url || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600',
    stream_url: stream_url || 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'
  };

  contents.unshift(newContent);
  res.status(201).json({
    success: true,
    message: 'Content published successfully!',
    data: newContent
  });
};

// Delete content
exports.deleteContent = (req, res) => {
  const { id } = req.params;
  const contentId = parseInt(id, 10);
  contents = contents.filter(c => c.content_id !== contentId);

  res.json({
    success: true,
    message: `Content ID ${contentId} removed from platform.`
  });
};

// Update live match scores & status
exports.updateSportsEvent = (req, res) => {
  const { id } = req.params;
  const { score_info, event_status, stream_url } = req.body;

  const match = sportsEvents.find(s => s.event_id === parseInt(id, 10));
  if (!match) {
    return res.status(404).json({ success: false, message: 'Sports event not found.' });
  }

  if (score_info !== undefined) match.score_info = score_info;
  if (event_status !== undefined) match.event_status = event_status;
  if (stream_url !== undefined) match.stream_url = stream_url;

  res.json({
    success: true,
    message: 'Match details updated in real time.',
    data: match
  });
};

// Add new sports event
exports.createSportsEvent = (req, res) => {
  const {
    event_title,
    sport_name,
    category,
    team_one,
    team_two,
    score_info,
    event_status,
    stream_url,
    poster_url
  } = req.body;

  const newId = sportsEvents.length > 0 ? Math.max(...sportsEvents.map(s => s.event_id)) + 1 : 1;
  const newEvent = {
    event_id: newId,
    event_title,
    sport_name: sport_name || 'Cricket',
    category: category || sport_name || 'Cricket',
    team_one: team_one || 'Team 1',
    team_two: team_two || 'Team 2',
    team_one_logo: `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(team_one || 'T1')}`,
    team_two_logo: `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(team_two || 'T2')}`,
    score_info: score_info || 'Match will begin shortly',
    event_status: event_status || 'LIVE',
    start_time: new Date().toISOString(),
    stream_url: stream_url || 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    poster_url: poster_url || 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1200'
  };

  sportsEvents.unshift(newEvent);
  res.status(201).json({
    success: true,
    message: 'Sports broadcast live stream registered!',
    data: newEvent
  });
};

// GET /api/admin/external-movie-links - Get all external provider movie links
exports.getExternalMovieLinks = async (req, res) => {
  try {
    if (db.isDbConnected()) {
      const sql = `
        SELECT l.*, c.title AS movie_title, p.provider_name, p.provider_logo, p.brand_color
        FROM ott_external_movie_links l
        JOIN ott_contents c ON l.content_id = c.content_id
        JOIN ott_external_providers p ON l.provider_id = p.provider_id
        ORDER BY l.created_at DESC
      `;
      const rows = await db.query(sql);
      if (rows) return res.json({ success: true, count: rows.length, data: rows });
    }
    res.json({
      success: true,
      count: externalMovieLinks.length,
      data: externalMovieLinks
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/admin/external-movie-links - Link movie to external provider
exports.createExternalMovieLink = async (req, res) => {
  try {
    const { content_id, provider_id, external_movie_url, availability_status, badge_text, notes } = req.body;
    if (!content_id || !provider_id || !external_movie_url) {
      return res.status(400).json({ success: false, message: 'content_id, provider_id and external_movie_url are required.' });
    }

    const movie = contents.find(c => c.content_id === parseInt(content_id, 10));
    const provider = externalProviders.find(p => p.provider_id === parseInt(provider_id, 10));

    if (db.isDbConnected()) {
      const sql = `
        INSERT INTO ott_external_movie_links (content_id, provider_id, external_movie_url, availability_status, badge_text, notes)
        VALUES (?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE external_movie_url = VALUES(external_movie_url), availability_status = VALUES(availability_status), badge_text = VALUES(badge_text), notes = VALUES(notes)
      `;
      const result = await db.query(sql, [content_id, provider_id, external_movie_url, availability_status || 'AVAILABLE', badge_text || `Watch on ${provider?.provider_name || 'Provider'}`, notes || '']);
      return res.status(201).json({ success: true, message: 'External movie link saved successfully!', link_id: result.insertId });
    }

    const newId = externalMovieLinks.length > 0 ? Math.max(...externalMovieLinks.map(l => l.link_id)) + 1 : 1;
    const newLink = {
      link_id: newId,
      content_id: parseInt(content_id, 10),
      movie_title: movie ? movie.title : `Movie #${content_id}`,
      provider_id: parseInt(provider_id, 10),
      provider_name: provider ? provider.provider_name : 'External Provider',
      provider_code: provider ? provider.provider_code : 'provider',
      provider_logo: provider ? provider.provider_logo : '',
      brand_color: provider ? provider.brand_color : '#00A8E1',
      external_movie_url,
      availability_status: availability_status || 'AVAILABLE',
      badge_text: badge_text || (provider ? `Watch on ${provider.provider_name}` : 'Watch on External Provider'),
      notes: notes || `Official Streaming Partner: ${provider?.provider_name || 'Provider'}`,
      created_at: new Date().toISOString()
    };

    externalMovieLinks.unshift(newLink);
    res.status(201).json({
      success: true,
      message: 'External movie link saved successfully!',
      data: newLink
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/admin/external-movie-links/:id - Update link / status
exports.updateExternalMovieLink = async (req, res) => {
  try {
    const { id } = req.params;
    const linkId = parseInt(id, 10);
    const { external_movie_url, availability_status, badge_text, notes } = req.body;

    if (db.isDbConnected()) {
      const sql = `
        UPDATE ott_external_movie_links
        SET external_movie_url = COALESCE(?, external_movie_url),
            availability_status = COALESCE(?, availability_status),
            badge_text = COALESCE(?, badge_text),
            notes = COALESCE(?, notes)
        WHERE link_id = ?
      `;
      await db.query(sql, [external_movie_url, availability_status, badge_text, notes, linkId]);
      return res.json({ success: true, message: 'External movie link updated.' });
    }

    const link = externalMovieLinks.find(l => l.link_id === linkId);
    if (!link) {
      return res.status(404).json({ success: false, message: 'External movie link not found.' });
    }

    if (external_movie_url) link.external_movie_url = external_movie_url;
    if (availability_status) link.availability_status = availability_status;
    if (badge_text) link.badge_text = badge_text;
    if (notes) link.notes = notes;

    res.json({ success: true, message: 'External movie link updated.', data: link });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/admin/external-movie-links/:id - Delete link
exports.deleteExternalMovieLink = async (req, res) => {
  try {
    const { id } = req.params;
    const linkId = parseInt(id, 10);

    if (db.isDbConnected()) {
      await db.query(`DELETE FROM ott_external_movie_links WHERE link_id = ?`, [linkId]);
      return res.json({ success: true, message: 'External movie link removed.' });
    }

    const idx = externalMovieLinks.findIndex(l => l.link_id === linkId);
    if (idx !== -1) {
      externalMovieLinks.splice(idx, 1);
    }
    res.json({ success: true, message: 'External movie link removed.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// In-memory fallback licenses
let contentLicenses = [
  {
    license_id: 1,
    content_id: 1,
    movie_title: 'Tears of Steel',
    license_type: 'CREATIVE_COMMONS',
    rights_holder: 'Blender Foundation',
    license_status: 'VERIFIED',
    authorized_stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    source_api: 'INTERNAL',
    verification_notes: 'Creative Commons Attribution 3.0. Full free public streaming permitted.',
    expiry_date: '2035-12-31'
  },
  {
    license_id: 2,
    content_id: 2,
    movie_title: 'Sintel',
    license_type: 'CREATIVE_COMMONS',
    rights_holder: 'Blender Foundation',
    license_status: 'VERIFIED',
    authorized_stream_url: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8',
    source_api: 'INTERNAL',
    verification_notes: 'Open source cinema license verified.',
    expiry_date: '2035-12-31'
  },
  {
    license_id: 3,
    content_id: 8,
    movie_title: 'Jailer 2',
    license_type: 'EXTERNAL_PROVIDER',
    rights_holder: 'Sun Pictures / Amazon Prime Video',
    license_status: 'VERIFIED',
    authorized_stream_url: 'https://www.primevideo.com/detail/Jailer/',
    source_api: 'TMDB',
    verification_notes: 'Option C Hybrid catalog: Trailer preview + official Prime Video deep link.',
    expiry_date: '2030-12-31'
  }
];

// GET /api/admin/licenses - List all content rights & licenses
exports.getLicenses = async (req, res) => {
  try {
    if (db.isDbConnected()) {
      const sql = `
        SELECT l.*, c.title AS movie_title
        FROM ott_content_licenses l
        JOIN ott_contents c ON l.content_id = c.content_id
        ORDER BY l.created_at DESC
      `;
      const rows = await db.query(sql);
      if (rows) return res.json({ success: true, count: rows.length, data: rows });
    }
    res.json({
      success: true,
      count: contentLicenses.length,
      data: contentLicenses
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/admin/licenses - Add verified content license before publishing
exports.createLicense = async (req, res) => {
  try {
    const { content_id, license_type, rights_holder, authorized_stream_url, source_api, verification_notes, expiry_date } = req.body;
    if (!content_id || !license_type) {
      return res.status(400).json({ success: false, message: 'content_id and license_type are required.' });
    }

    const movie = contents.find(c => c.content_id === parseInt(content_id, 10));

    if (db.isDbConnected()) {
      const sql = `
        INSERT INTO ott_content_licenses (content_id, license_type, rights_holder, license_status, authorized_stream_url, source_api, verification_notes, expiry_date)
        VALUES (?, ?, ?, 'VERIFIED', ?, ?, ?, ?)
      `;
      const result = await db.query(sql, [content_id, license_type, rights_holder || 'Studio Rights Holder', authorized_stream_url || '', source_api || 'INTERNAL', verification_notes || 'Verified', expiry_date || '2035-12-31']);
      return res.status(201).json({ success: true, message: 'Content license verified and registered.', license_id: result.insertId });
    }

    const newLicense = {
      license_id: contentLicenses.length + 1,
      content_id: parseInt(content_id, 10),
      movie_title: movie ? movie.title : `Movie #${content_id}`,
      license_type,
      rights_holder: rights_holder || 'Studio Rights Holder',
      license_status: 'VERIFIED',
      authorized_stream_url: authorized_stream_url || '',
      source_api: source_api || 'INTERNAL',
      verification_notes: verification_notes || 'Content rights verified for 100% free streaming.',
      expiry_date: expiry_date || '2035-12-31'
    };

    contentLicenses.unshift(newLicense);
    res.status(201).json({
      success: true,
      message: 'Content license verified and registered.',
      data: newLicense
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
