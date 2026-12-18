const { banners, contents, sportsEvents, watchHistory } = require('../utils/mockData');

// Curated JioHotstar style feed (fast — free-watch loads separately on client)
exports.getHomeFeed = async (req, res) => {
  try {
    const movies = contents.filter(c => c.content_type === 'MOVIE');
    const series = contents.filter(c => c.content_type === 'SERIES');
    const liveSports = sportsEvents.filter(s => s.event_status === 'LIVE');
    const upcomingSports = sportsEvents.filter(s => s.event_status === 'UPCOMING');

    const trending = [...contents].sort((a, b) => b.rating - a.rating).slice(0, 8);

    const top10 = [...contents]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 10)
      .map((item, index) => ({
        ...item,
        rank: index + 1
      }));

    const actionBlockbusters = contents.filter(c => c.genres && c.genres.includes('Action'));
    const sciFiCollection = contents.filter(c => c.genres && c.genres.includes('Sci-Fi'));

    const tamilMovies = contents.filter(c => c.content_type === 'MOVIE' && c.language_name === 'Tamil');
    const hindiMovies = contents.filter(c => c.content_type === 'MOVIE' && c.language_name === 'Hindi');
    const englishMovies = contents.filter(c => c.content_type === 'MOVIE' && c.language_name === 'English');
    const teluguMovies = contents.filter(c => c.content_type === 'MOVIE' && c.language_name === 'Telugu');
    const malayalamMovies = contents.filter(c => c.content_type === 'MOVIE' && c.language_name === 'Malayalam');
    const kannadaMovies = contents.filter(c => c.content_type === 'MOVIE' && c.language_name === 'Kannada');

    res.json({
      success: true,
      data: {
        heroBanners: banners.filter(b => b.is_active),
        liveSports,
        continueWatching: watchHistory,
        top10,
        trending,
        latestMovies: movies,
        tamilMovies,
        hindiMovies,
        englishMovies,
        teluguMovies,
        malayalamMovies,
        kannadaMovies,
        freeWatchByLanguage: {},
        popularSeries: series,
        actionBlockbusters,
        sciFiCollection,
        upcomingSports
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Global unified search
exports.globalSearch = async (req, res) => {
  try {
    const { q, type, language, genre } = req.query;
    if (!q || q.trim() === '') {
      return res.json({ success: true, count: 0, results: [] });
    }

    const query = q.toLowerCase();
    let matches = contents.filter(c =>
      c.title.toLowerCase().includes(query) ||
      c.description.toLowerCase().includes(query) ||
      (c.genres && c.genres.some(g => g.toLowerCase().includes(query)))
    );

    if (type) {
      matches = matches.filter(c => c.content_type.toLowerCase() === type.toLowerCase());
    }

    // Also search sports events
    let sportsMatches = sportsEvents.filter(s =>
      s.event_title.toLowerCase().includes(query) ||
      s.sport_name.toLowerCase().includes(query) ||
      (s.team_one && s.team_one.toLowerCase().includes(query)) ||
      (s.team_two && s.team_two.toLowerCase().includes(query))
    );

    res.json({
      success: true,
      query: q,
      totalCount: matches.length + sportsMatches.length,
      contents: matches,
      sports: sportsMatches
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
