const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key';

// @route   POST /api/auth/login
// @desc    Admin login
// @access  Public
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Retrieve admin credentials from environment variables
  const adminUsername = process.env.ADMIN_USERNAME || 'pravin';
  const adminPassword = process.env.ADMIN_PASSWORD || 'pravin123';

  // Compare provided credentials
  if (username === adminUsername && password === adminPassword) {
    // Generate JWT token
    const token = jwt.sign(
      { username: adminUsername },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      success: true,
      token,
      message: 'Login successful'
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid username or password' });
  }
});

module.exports = router;
