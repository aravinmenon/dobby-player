const express = require('express');
const router = express.Router();
const jiohotstarController = require('../controllers/jiohotstarController');

// Get trending JioHotstar blockbusters & series
router.get('/trending', jiohotstarController.getTrending);

// Get live JioHotstar sports & ICC cricket
router.get('/sports', jiohotstarController.getSports);

// Search JioHotstar
router.get('/search', jiohotstarController.search);

// 1-Click Import into catalog
router.post('/import', jiohotstarController.importContent);

module.exports = router;
