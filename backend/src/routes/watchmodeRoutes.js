const express = require('express');
const router = express.Router();
const watchmodeController = require('../controllers/watchmodeController');

// Search titles
router.get('/search', watchmodeController.searchTitles);

// Get title details
router.get('/title/:id/details', watchmodeController.getTitleDetails);

// Get streaming sources & deep links (Netflix, Prime, Hotstar, Freevee, Tubi, etc.)
router.get('/title/:id/sources', watchmodeController.getTitleSources);

// 1-Click Import title & sources into OTT catalog
router.post('/import', watchmodeController.importWatchmodeTitle);

module.exports = router;
