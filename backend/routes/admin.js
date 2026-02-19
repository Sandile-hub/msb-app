const express = require('express');
const router = express.Router();
const { getAllBusinesses, updateBusinessStatus } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');

// Admin only routes
router.get('/businesses', protect(['admin']), getAllBusinesses);
router.put('/businesses/:id', protect(['admin']), updateBusinessStatus);

module.exports = router;
