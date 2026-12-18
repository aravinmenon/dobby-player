const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { optionalToken } = require('../middleware/authMiddleware');

router.use(optionalToken);

// Watchlist
router.get('/watchlist', userController.getWatchlist);
router.post('/watchlist', userController.addToWatchlist);
router.delete('/watchlist/:content_id', userController.removeFromWatchlist);

// Watch History & Resume
router.get('/history', userController.getWatchHistory);
router.post('/history/progress', userController.updateWatchProgress);

module.exports = router;
