const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration for Vercel
const corsOptions = {
  origin: [process.env.CLIENT_URL || 'http://localhost:5173/', 'https://agent-6b2c3624ae618803c95--aurea-cafe-full-stack.netlify.app/'],
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const menuRoutes = require('./routes/menu');
const galleryRoutes = require('./routes/gallery');
const contactRoutes = require('./routes/contact');
const adminRoutes = require('./routes/admin');
const reviewRoutes = require('./routes/reviews');

app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/reviews', reviewRoutes);

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Aurea Cafe API is running' });
});

app.get('/', (req, res) => {
  res.json({ message: 'Aurea Cafe API - Use /api/health to check status' });
});

// Serve uploaded static files if needed
// app.use('/uploads', express.static('uploads'));

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Aurea Cafe API running on port ${PORT}`);
  });
}

// Export for Vercel serverless
module.exports = app;
