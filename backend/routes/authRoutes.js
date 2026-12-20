const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const rawIdentifier = (req.body.identifier || req.body.email || '').trim();
    const password = req.body.password || '';

    if (!rawIdentifier || !password) {
      return res.status(400).json({
        blocked: false,
        message: 'Email or mobile number and password are required.',
      });
    }

    const user = await User.findOne({
      $or: [
        { email: rawIdentifier.toLowerCase() },
        { mobile: rawIdentifier },
      ],
    });

    if (!user) {
      return res.status(403).json({
        blocked: true,
        message: 'Your account has been blocked or does not exist. Please contact support.',
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        blocked: true,
        message: 'Your account has been blocked or suspended due to an issue. Please contact support.',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        blocked: false,
        message: 'Invalid email, mobile number, or password.',
      });
    }

    const token = jwt.sign(
      { id: user._id, role: 'user' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    const userData = user.toObject();
    delete userData.password;

    res.json({ token, user: userData });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/admin-login', async (req, res) => {
  try {
    const username = (req.body.username || '').trim();
    const password = (req.body.password || '').trim();

    const adminUser = (process.env.ADMIN_USERNAME || 'admin').trim();
    const adminPass = (process.env.ADMIN_PASSWORD || 'WALID0099').trim();

    if (username !== adminUser || password !== adminPass) {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    const token = jwt.sign(
      { role: 'admin', username: adminUser },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, admin: { username: adminUser } });
  } catch (err) {
    console.error('ADMIN LOGIN ERROR:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
