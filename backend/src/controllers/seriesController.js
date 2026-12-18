const { contents } = require('../utils/mockData');
const db = require('../config/db');

// Get all web series
exports.getSeries = async (req, res) => {
  try {
    const { genre, language, search } = req.query;

    let result = contents.filter(c => c.content_type === 'SERIES' && c.status === 'PUBLISHED');

    if (genre) {
      result = result.filter(c => c.genres && c.genres.some(g => g.toLowerCase() === genre.toLowerCase()));
    }
    if (language) {
      result = result.filter(c => c.language_name && c.language_name.toLowerCase() === language.toLowerCase());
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

// Get single web series by ID with seasons & episodes
exports.getSeriesById = async (req, res) => {
  try {
    const { id } = req.params;
    const seriesId = parseInt(id, 10);

    const series = contents.find(c => c.content_id === seriesId && c.content_type === 'SERIES');
    if (!series) {
      return res.status(404).json({ success: false, message: 'Web series not found.' });
    }

    res.json({
      success: true,
      data: series
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
