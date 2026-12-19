const express = require('express');
const User = require('../models/User');
const Machine = require('../models/Machine');
const { verifyUser } = require('../middleware/auth');

const router = express.Router();

router.get('/me', verifyUser, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user || !user.isActive) {
      return res.status(403).json({ blocked: true, message: 'Account inactive' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/machines', verifyUser, async (req, res) => {
  try {
    const machines = await Machine.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(machines);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/machines', verifyUser, async (req, res) => {
  try {
    const { make, model, category, serialNumber } = req.body;
    const machine = await Machine.create({
      userId: req.user.id,
      make,
      model,
      category,
      serialNumber,
    });
    res.status(201).json(machine);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
