const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const {
    getServices,
    createBooking,
    getMyBookings
} = require('../controllers/bookingController');

// Public
router.get('/services', getServices);

// Protected
router.post('/', authMiddleware, createBooking);
router.get('/my', authMiddleware, getMyBookings);

module.exports = router;
