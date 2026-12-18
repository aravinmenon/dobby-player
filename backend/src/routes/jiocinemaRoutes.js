const express = require('express');
const router = express.Router();
const jiocinemaController = require('../controllers/jiocinemaController');

// Get trending JioCinema titles
router.get('/trending', jiocinemaController.getTrending);

// Get live JioCinema cricket & sports
router.get('/sports', jiocinemaController.getSports);

// Search JioCinema
router.get('/search', jiocinemaController.search);

// 1-Click Import into catalog
router.post('/import', jiocinemaController.importContent);

module.exports = router;
