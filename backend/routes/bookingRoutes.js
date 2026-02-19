const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const db = require('../db');

// Update booking status (provider)
router.put('/:id/status', protect(['provider']), (req, res) => {
    const bookingId = req.params.id;
    const { status } = req.body;

    // Validate status
    if (!['pending','confirmed','completed','cancelled'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status value' });
    }

    // Update booking
    const sql = 'UPDATE bookings SET status = ? WHERE id = ?';
    db.query(sql, [status, bookingId], (err, result) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json({ message: 'Booking status updated', bookingId, status });
    });
});

module.exports = router;
