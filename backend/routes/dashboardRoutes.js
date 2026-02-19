const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const db = require('../db');

// Get all businesses (Admin)
router.get('/businesses', protect(['admin']), (req, res) => {
    const sql = 'SELECT * FROM businesses';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json(results);
    });
});

module.exports = router;
