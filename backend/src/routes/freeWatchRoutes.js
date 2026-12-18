const express = require('express');
const router = express.Router();
const freeWatchController = require('../controllers/freeWatchController');

router.get('/languages', freeWatchController.listLanguages);
router.get('/all', freeWatchController.getAllFreeWatch);
router.get('/search', freeWatchController.searchFreeWatch);
router.get('/:lang', freeWatchController.getFreeByLanguage);

module.exports = router;
