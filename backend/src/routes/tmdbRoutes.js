const express = require('express');
const router = express.Router();
const tmdbController = require('../controllers/tmdbController');

router.get('/trending', tmdbController.getTrending);
router.get('/search', tmdbController.searchMovies);
router.get('/movie/:id', tmdbController.getMovieDetails);
router.get('/omdb', tmdbController.getOmdbDetails);
router.get('/tvmaze', tmdbController.getTvmazeSeries);
router.get('/archive', tmdbController.getArchiveMovies);
router.post('/import', tmdbController.importMovie);

module.exports = router;
