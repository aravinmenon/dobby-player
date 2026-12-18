const express = require('express');
const router = express.Router();
const archiveController = require('../controllers/archiveController');

// Search Internet Archive
router.get('/search', archiveController.searchArchive);

// Search Wikimedia Commons
router.get('/commons', archiveController.searchCommons);

// 1-Click Import into OTT platform
router.post('/import', archiveController.importArchiveContent);

module.exports = router;
