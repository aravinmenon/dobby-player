const jwt = require('jsonwebtoken');
const { users } = require('../utils/mockData');
const db = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_ott_key_2026_change_in_production';

// Verify JWT token for authenticated routes
const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!token) {
    return res.status(401).json({ success: false, message: 'Access denied. Authentication token required.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Check in database or mockData
    if (db.isDbConnected()) {
      const rows = await db.query('SELECT user_id, full_name, email, mobile, role, status FROM ott_users WHERE user_id = ?', [decoded.user_id]);
      if (rows && rows.length > 0) {
        req.user = rows[0];
        return next();
      }
    }
    
    // Fallback to mockData
    const user = users.find(u => u.user_id === decoded.user_id);
    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found or session invalid.' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(403).json({ success: false, message: 'Invalid or expired token.' });
  }
};

// Optional token extraction (for guest viewers)
const optionalToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = users.find(u => u.user_id === decoded.user_id) || decoded;
  } catch (e) {
    req.user = null;
  }
  next();
};

// Require ADMIN role
const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'ADMIN') {
    return res.status(403).json({ success: false, message: 'Access forbidden. Administrator role required.' });
  }
  next();
};

module.exports = {
  authenticateToken,
  optionalToken,
  requireAdmin
};
