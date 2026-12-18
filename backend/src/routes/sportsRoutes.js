const express = require('express');
const router = express.Router();
const sportsController = require('../controllers/sportsController');

router.get('/live', sportsController.getLiveSports);
router.get('/upcoming', sportsController.getUpcomingSports);
router.get('/category/:category', sportsController.getSportsByCategory);
router.get('/:id', sportsController.getSportsById);

module.exports = router;
