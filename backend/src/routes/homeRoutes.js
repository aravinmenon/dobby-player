const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');

router.get('/feed', homeController.getHomeFeed);
router.get('/search', homeController.globalSearch);

module.exports = router;
