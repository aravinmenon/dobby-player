const express = require('express');
const router = express.Router();
const castController = require('../controllers/castController');

router.post('/session', castController.createSession);
router.get('/:code', castController.getSession);
router.patch('/:code', castController.updateSession);
router.delete('/:code', castController.endSession);

module.exports = router;
