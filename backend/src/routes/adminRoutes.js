const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { optionalToken } = require('../middleware/authMiddleware');

// For developer test friendliness, optionalToken allows testing from admin panel easily
router.use(optionalToken);

router.get('/stats', adminController.getAdminStats);
router.post('/contents', adminController.createContent);
router.delete('/contents/:id', adminController.deleteContent);
router.post('/sports', adminController.createSportsEvent);
router.patch('/sports/:id', adminController.updateSportsEvent);

// External Provider Movie Links management
router.get('/external-movie-links', adminController.getExternalMovieLinks);
router.post('/external-movie-links', adminController.createExternalMovieLink);
router.put('/external-movie-links/:id', adminController.updateExternalMovieLink);
router.delete('/external-movie-links/:id', adminController.deleteExternalMovieLink);

// Content Rights & License Verification
router.get('/licenses', adminController.getLicenses);
router.post('/licenses', adminController.createLicense);

module.exports = router;
