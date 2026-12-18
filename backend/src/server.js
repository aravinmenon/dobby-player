const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const db = require('./config/db');
const { notFoundHandler, errorHandler } = require('./middleware/errorMiddleware');

const authRoutes = require('./routes/authRoutes');
const movieRoutes = require('./routes/movieRoutes');
const seriesRoutes = require('./routes/seriesRoutes');
const sportsRoutes = require('./routes/sportsRoutes');
const homeRoutes = require('./routes/homeRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const tmdbRoutes = require('./routes/tmdbRoutes');
const archiveRoutes = require('./routes/archiveRoutes');
const watchmodeRoutes = require('./routes/watchmodeRoutes');
const jiocinemaRoutes = require('./routes/jiocinemaRoutes');
const jiohotstarRoutes = require('./routes/jiohotstarRoutes');
const freeWatchRoutes = require('./routes/freeWatchRoutes');
const castRoutes = require('./routes/castRoutes');
const movieController = require('./controllers/movieController');
const userController = require('./controllers/userController');

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Utility Middleware
app.use(helmet({
  crossOriginResourcePolicy: false,
  contentSecurityPolicy: false
}));
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  const isConnected = db.isDbConnected();
  res.json({
    success: true,
    api: 'Connected',
    database: isConnected ? 'Connected' : 'Disconnected',
    status: isConnected ? 'healthy' : 'degraded',
    uptime: process.uptime(),
    databaseName: process.env.DB_NAME || 'free_ott',
    host: `${process.env.DB_HOST}:${process.env.DB_PORT || 3306}`,
    service: 'JioHotstar-Style Free OTT Platform'
  });
});

// Mount modular API routes
app.get('/api/external-providers', movieController.getExternalProviders);
app.get('/api/stream/:id', movieController.getAuthorizedStream);
app.get('/api/continue-watching', userController.getWatchHistory);
app.post('/api/watch-history', userController.updateWatchProgress);
app.get('/api/watchlist', userController.getWatchlist);
app.post('/api/watchlist', userController.addToWatchlist);
app.delete('/api/watchlist/:id', (req, res, next) => { req.params.content_id = req.params.id; return userController.removeFromWatchlist(req, res, next); });

app.use('/api/auth', authRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/series', seriesRoutes);
app.use('/api/sports', sportsRoutes);
app.use('/api/home', homeRoutes);
app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/tmdb', tmdbRoutes);
app.use('/api/archive', archiveRoutes);
app.use('/api/watchmode', watchmodeRoutes);
app.use('/api/jiocinema', jiocinemaRoutes);
app.use('/api/jiohotstar', jiohotstarRoutes);
app.use('/api/free-watch', freeWatchRoutes);
app.use('/api/cast', castRoutes);

// Error handlers
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`===============================================`);
    console.log(`🚀 OTT Streaming API Server is LIVE on port ${PORT}`);
    console.log(`📡 Health Check: http://localhost:${PORT}/api/health`);
    console.log(`🎬 Home Feed:   http://localhost:${PORT}/api/home/feed`);
    console.log(`🏏 Live Sports: http://localhost:${PORT}/api/sports/live`);
    console.log(`🎥 Movies:      http://localhost:${PORT}/api/movies`);
    console.log(`📺 Web Series:  http://localhost:${PORT}/api/series`);
    console.log(`===============================================`);
  });
}

module.exports = app;
