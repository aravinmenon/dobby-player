const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');

router.get('/', movieController.getMovies);
router.get('/trending', movieController.getTrendingMovies);
router.get('/search', movieController.searchMovies);
router.get('/language/:language', movieController.getMoviesByLanguage);
router.get('/stream/:id', movieController.getAuthorizedStream);
router.get('/filters', movieController.getFilters);
router.get('/:id', movieController.getMovieById);
router.get('/:id/providers', movieController.getMovieProviders);

module.exports = router;
