const db = require('../config/db');

// Get all services
const getAllServices = (req, res) => {
    const query = `
        SELECT s.*, b.business_name, b.service_type
        FROM services s
        JOIN businesses b ON s.business_id = b.business_id
        WHERE b.status = 'active'
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

// Add a service (Provider only)
const addService = (req, res) => {
    const { business_id, service_name, price, duration } = req.body;

    const query = 'INSERT INTO services (business_id, service_name, price, duration) VALUES (?, ?, ?, ?)';
    db.query(query, [business_id, service_name, price, duration], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Service added successfully', serviceId: result.insertId });
    });
};

// Update service
const updateService = (req, res) => {
    const { service_name, price, duration } = req.body;
    const { id } = req.params;

    const query = 'UPDATE services SET service_name = ?, price = ?, duration = ? WHERE service_id = ?';
    db.query(query, [service_name, price, duration, id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Service updated successfully' });
    });
};

module.exports = { getAllServices, addService, updateService };
