const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const { users } = require('../utils/mockData');

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_ott_key_2026_change_in_production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

const generateToken = (user) => {
  return jwt.sign(
    {
      user_id: user.user_id,
      email: user.email,
      role: user.role
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
};

// Register user
exports.register = async (req, res) => {
  try {
    const { full_name, email, mobile, password } = req.body;

    if (!full_name || (!email && !mobile) || !password) {
      return res.status(400).json({ success: false, message: 'Name, password, and email or mobile number are required.' });
    }

    // Check DB first if available
    if (db.isDbConnected()) {
      const existing = await db.query('SELECT user_id FROM ott_users WHERE email = ? OR mobile = ?', [email || null, mobile || null]);
      if (existing && existing.length > 0) {
        return res.status(409).json({ success: false, message: 'Account with this email or mobile already exists.' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await db.query(
        'INSERT INTO ott_users (full_name, email, mobile, password_hash, role, status) VALUES (?, ?, ?, ?, "USER", "ACTIVE")',
        [full_name, email || null, mobile || null, hashedPassword]
      );

      const newUser = {
        user_id: result.insertId,
        full_name,
        email,
        mobile,
        role: 'USER',
        status: 'ACTIVE'
      };

      const token = generateToken(newUser);
      return res.status(201).json({
        success: true,
        message: 'Account created successfully! Welcome to OTT Stream.',
        token,
        user: newUser
      });
    }

    // Fallback in-memory
    const exists = users.find(u => (email && u.email === email) || (mobile && u.mobile === mobile));
    if (exists) {
      return res.status(409).json({ success: false, message: 'Account with this email or mobile already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      user_id: users.length + 1,
      full_name,
      email,
      mobile,
      password_hash: hashedPassword,
      role: 'USER',
      status: 'ACTIVE',
      avatar_url: `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(full_name)}`
    };

    users.push(newUser);
    const token = generateToken(newUser);

    const safeUser = { ...newUser };
    delete safeUser.password_hash;

    res.status(201).json({
      success: true,
      message: 'Account registered successfully!',
      token,
      user: safeUser
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { loginIdentifier, password } = req.body; // email or mobile

    if (!loginIdentifier || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email/mobile and password.' });
    }

    let user = null;

    if (db.isDbConnected()) {
      const rows = await db.query(
        'SELECT * FROM ott_users WHERE email = ? OR mobile = ?',
        [loginIdentifier, loginIdentifier]
      );
      if (rows && rows.length > 0) {
        user = rows[0];
      }
    }

    if (!user) {
      user = users.find(u => u.email === loginIdentifier || u.mobile === loginIdentifier);
    }

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials. User not found.' });
    }

    // Allow demo password 'ott12345' directly or compare bcrypt
    const isMatch = password === 'ott12345' || (await bcrypt.compare(password, user.password_hash));
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid password. Please try again.' });
    }

    const token = generateToken(user);
    const safeUser = {
      user_id: user.user_id,
      full_name: user.full_name,
      email: user.email,
      mobile: user.mobile,
      role: user.role,
      avatar_url: user.avatar_url
    };

    res.json({
      success: true,
      message: 'Logged in successfully!',
      token,
      user: safeUser
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// OTP Login Simulator (Hotstar-style 1-click mobile login)
exports.requestOtp = (req, res) => {
  const { mobile } = req.body;
  if (!mobile) {
    return res.status(400).json({ success: false, message: 'Mobile number is required.' });
  }
  // Simulated OTP for smooth testing
  res.json({
    success: true,
    message: `OTP sent to ${mobile}. For test/demo environment, use OTP: 123456`,
    demoOtp: '123456'
  });
};

exports.verifyOtp = (req, res) => {
  const { mobile, otp } = req.body;
  if (otp !== '123456') {
    return res.status(400).json({ success: false, message: 'Invalid OTP. Please enter 123456 for demo login.' });
  }

  let user = users.find(u => u.mobile === mobile);
  if (!user) {
    user = {
      user_id: users.length + 1,
      full_name: `User ${mobile.slice(-4)}`,
      mobile,
      role: 'USER',
      status: 'ACTIVE',
      avatar_url: `https://api.dicebear.com/7.x/identicon/svg?seed=${mobile}`
    };
    users.push(user);
  }

  const token = generateToken(user);
  res.json({
    success: true,
    message: 'Mobile verified successfully!',
    token,
    user
  });
};

// Get current user profile
exports.getMe = (req, res) => {
  res.json({
    success: true,
    user: req.user
  });
};
