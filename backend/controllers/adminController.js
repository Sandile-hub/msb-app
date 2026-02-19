const db = require('../config/db');

// Get all businesses
const getAllBusinesses = (req, res) => {
    const query = 'SELECT * FROM businesses';
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

// Approve or block business
const updateBusinessStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const query = 'UPDATE businesses SET status = ? WHERE business_id = ?';
    db.query(query, [status, id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: `Business status updated to ${status}` });
    });
};

module.exports = { getAllBusinesses, updateBusinessStatus };
