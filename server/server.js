const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const newsRoutes = require('./routes/newsRoutes');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Middleware
app.use(cors()); // Frontend থেকে রিকোয়েস্ট এলাউ করার জন্য
app.use(express.json()); // req.body-তে JSON ডাটা পড়ার জন্য

// Routes কানেক্ট করা
app.use('/api/news', newsRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// টেস্ট রাউট
app.get('/', (req, res) => {
  res.send('News Portal Server চলছে!');
});

// MongoDB কানেক্ট ও সার্ভার স্টার্ট
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB কানেক্ট হয়েছে');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log('DB Error:', err));
