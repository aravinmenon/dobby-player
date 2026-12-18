const { sportsEvents } = require('../utils/mockData');
const db = require('../config/db');

// Get all live sports matches
exports.getLiveSports = async (req, res) => {
  try {
    const liveMatches = sportsEvents.filter(s => s.event_status === 'LIVE');
    res.json({
      success: true,
      count: liveMatches.length,
      data: liveMatches
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get upcoming sports matches
exports.getUpcomingSports = async (req, res) => {
  try {
    const upcomingMatches = sportsEvents.filter(s => s.event_status === 'UPCOMING');
    res.json({
      success: true,
      count: upcomingMatches.length,
      data: upcomingMatches
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get sports by category (Cricket, Football, Kabaddi, Tennis)
exports.getSportsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const filtered = sportsEvents.filter(s => s.category.toLowerCase() === category.toLowerCase());
    res.json({
      success: true,
      category,
      count: filtered.length,
      data: filtered
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get single sport match details
exports.getSportsById = async (req, res) => {
  try {
    const { id } = req.params;
    const match = sportsEvents.find(s => s.event_id === parseInt(id, 10));
    if (!match) {
      return res.status(404).json({ success: false, message: 'Sports event not found.' });
    }
    res.json({
      success: true,
      data: match
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
