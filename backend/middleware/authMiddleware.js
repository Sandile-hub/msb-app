// backend/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const db = require('../db');

exports.protect = (roles = []) => {
    return (req, res, next) => {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const token = authHeader.split(' ')[1];

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
            req.user = decoded; // { id, role, name }

            // Check roles
            if (roles.length && !roles.includes(req.user.role)) {
                return res.status(403).json({ message: 'Forbidden: Access denied' });
            }

            next();
        } catch (err) {
            return res.status(401).json({ message: 'Token invalid' });
        }
    };
};
