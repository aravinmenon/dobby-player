let { watchlist, watchHistory, contents } = require('../utils/mockData');
const db = require('../config/db');

// Watchlist endpoints
exports.getWatchlist = (req, res) => {
  const userId = req.user ? req.user.user_id : 2;
  const userList = watchlist.filter(w => w.user_id === userId);
  res.json({
    success: true,
    count: userList.length,
    data: userList
  });
};

exports.addToWatchlist = (req, res) => {
  const userId = req.user ? req.user.user_id : 2;
  const { content_id } = req.body;

  if (!content_id) {
    return res.status(400).json({ success: false, message: 'content_id is required' });
  }

  const existing = watchlist.find(w => w.user_id === userId && w.content_id === parseInt(content_id, 10));
  if (existing) {
    return res.json({ success: true, message: 'Item is already in your watchlist.', inWatchlist: true });
  }

  const content = contents.find(c => c.content_id === parseInt(content_id, 10));
  const newItem = {
    watchlist_id: watchlist.length + 1,
    user_id: userId,
    content_id: parseInt(content_id, 10),
    content_title: content ? content.title : 'Movie',
    poster_url: content ? content.poster_url : '',
    created_at: new Date().toISOString()
  };

  watchlist.push(newItem);
  res.status(201).json({
    success: true,
    message: 'Added to Watchlist!',
    inWatchlist: true,
    item: newItem
  });
};

exports.removeFromWatchlist = (req, res) => {
  const userId = req.user ? req.user.user_id : 2;
  const { content_id } = req.params;

  watchlist = watchlist.filter(w => !(w.user_id === userId && w.content_id === parseInt(content_id, 10)));

  res.json({
    success: true,
    message: 'Removed from Watchlist.',
    inWatchlist: false
  });
};

// Watch history & resume playback position
exports.getWatchHistory = (req, res) => {
  const userId = req.user ? req.user.user_id : 2;
  const userHistory = watchHistory.filter(w => w.user_id === userId);
  res.json({
    success: true,
    count: userHistory.length,
    data: userHistory
  });
};

exports.updateWatchProgress = (req, res) => {
  const userId = req.user ? req.user.user_id : 2;
  const { content_id, episode_id, playback_seconds, duration_seconds } = req.body;

  if (!content_id) {
    return res.status(400).json({ success: false, message: 'content_id is required.' });
  }

  const content = contents.find(c => c.content_id === parseInt(content_id, 10));
  let existingIndex = watchHistory.findIndex(
    w => w.user_id === userId && w.content_id === parseInt(content_id, 10) && (episode_id ? w.episode_id === episode_id : true)
  );

  const completed = playback_seconds && duration_seconds && (playback_seconds / duration_seconds > 0.95);

  if (existingIndex >= 0) {
    watchHistory[existingIndex].playback_seconds = playback_seconds || 0;
    watchHistory[existingIndex].duration_seconds = duration_seconds || 0;
    watchHistory[existingIndex].completed = completed;
    watchHistory[existingIndex].updated_at = new Date().toISOString();
  } else {
    watchHistory.unshift({
      history_id: watchHistory.length + 1,
      user_id: userId,
      content_id: parseInt(content_id, 10),
      episode_id: episode_id || null,
      playback_seconds: playback_seconds || 0,
      duration_seconds: duration_seconds || 0,
      completed,
      content_title: content ? content.title : 'Content',
      poster_url: content ? content.poster_url : '',
      updated_at: new Date().toISOString()
    });
  }

  res.json({
    success: true,
    message: 'Playback progress updated successfully.'
  });
};
