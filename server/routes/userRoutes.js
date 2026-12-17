const express = require('express');
const router = express.Router();
const User = require('../models/User');
const News = require('../models/News');
const protect = require('../middleware/authMiddleware');

// ১. নিজের প্রোফাইল এবং নিজের সব নিউজ আনা
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    const myNews = await News.find({ author: req.user.id }).sort({ createdAt: -1 });
    res.json({ user, myNews });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ২. নিজের প্রোফাইল আপডেট করা
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, photo, bio } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { name, photo, bio },
      { new: true }
    ).select('-password');
    res.json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
