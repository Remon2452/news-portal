const express = require('express');
const router = express.Router();
const News = require('../models/News');
const protect = require('../middleware/authMiddleware');

// ১. টপ ৬টি নিউজ (সবার জন্য খোলা)
router.get('/top', async (req, res) => {
  try {
    const topNews = await News.find()
      .populate('author', 'name photo')
      .sort({ createdAt: -1 })
      .limit(6);
    res.json(topNews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ২. সব নিউজ (সবার জন্য খোলা)
router.get('/', async (req, res) => {
  try {
    const allNews = await News.find()
      .populate('author', 'name photo')
      .sort({ createdAt: -1 });
    res.json(allNews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ৩. একটি নির্দিষ্ট নিউজ (সবার জন্য খোলা)
router.get('/:id', async (req, res) => {
  try {
    const singleNews = await News.findById(req.params.id).populate('author', 'name photo bio');
    if (!singleNews) {
      return res.status(404).json({ message: 'নিউজ পাওয়া যায়নি' });
    }
    res.json(singleNews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ৪. নতুন নিউজ তৈরি (লগইন লাগবে)
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, category, image } = req.body;
    const newNews = await News.create({
      title,
      description,
      category,
      image,
      author: req.user.id,
    });
    res.status(201).json(newNews);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ৫. নিজের নিউজ এডিট (লগইন লাগবে)
router.put('/:id', protect, async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: 'নিউজ পাওয়া যায়নি' });

    if (news.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'আপনি শুধু নিজের নিউজ এডিট করতে পারবেন' });
    }

    const updatedNews = await News.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedNews);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ৬. নিজের নিউজ ডিলিট (লগইন লাগবে)
router.delete('/:id', protect, async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: 'নিউজ পাওয়া যায়নি' });

    if (news.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'আপনি শুধু নিজের নিউজ ডিলিট করতে পারবেন' });
    }

    await news.deleteOne();
    res.json({ message: 'নিউজ সফলভাবে ডিলিট হয়েছে' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
