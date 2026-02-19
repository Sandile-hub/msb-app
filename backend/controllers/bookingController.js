const db = require('../db');

// GET ALL SERVICES
exports.getServices = (req, res) => {
    db.query('SELECT * FROM services', (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        res.json(results);
    });
};

// CREATE BOOKING
exports.createBooking = (req, res) => {
    const { service_id, booking_date, booking_time } = req.body;
    const user_id = req.user.id;

    if (!service_id || !booking_date || !booking_time) {
        return res.status(400).json({ message: 'All fields required' });
    }

    const sql = `
        INSERT INTO bookings (user_id, service_id, booking_date, booking_time)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [user_id, service_id, booking_date, booking_time], (err) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        res.json({ message: 'Booking created successfully' });
    });
};

// GET MY BOOKINGS
exports.getMyBookings = (req, res) => {
    const user_id = req.user.id;

    const sql = `
        SELECT b.id, s.name AS service_name, b.booking_date, b.booking_time, b.status
        FROM bookings b
        JOIN services s ON b.service_id = s.id
        WHERE b.user_id = ?
    `;

    db.query(sql, [user_id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        res.json(results);
    });
};
