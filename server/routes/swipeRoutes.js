const express = require('express');
const { recordSwipe, getFeed } = require('../controllers/swipeController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/feed', protect, getFeed);
router.post('/', protect, recordSwipe);

module.exports = router;
