const express = require('express');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const { testConnection } = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Import routes
const teamRoutes = require('./routes/teams');
const playerRoutes = require('./routes/players');
const matchRoutes = require('./routes/matches');
const venueRoutes = require('./routes/venues');
const tournamentRoutes = require('./routes/tournaments');
const fanRoutes = require('./routes/fans');
const bookingRoutes = require('./routes/bookings');
const reportRoutes = require('./routes/reports');

// API Routes
app.use('/api/teams', teamRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/venues', venueRoutes);
app.use('/api/tournaments', tournamentRoutes);
app.use('/api/fans', fanRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/reports', reportRoutes);

// Health check endpoint
app.get('/api/health', async (req, res) => {
  const dbConnected = await testConnection();
  res.json({
    status: 'OK',
    database: dbConnected ? 'Connected' : 'Disconnected',
    timestamp: new Date().toISOString()
  });
});

// Serve the advanced frontend at root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../advanced-frontend.html'));
});

// Serve the JavaScript functions
app.get('/js-functions.js', (req, res) => {
  res.sendFile(path.join(__dirname, '../js-functions.js'));
});

// Root API endpoint
app.get('/api', (req, res) => {
  res.json({
    message: 'Cricket Tournament Management API',
    version: '1.0.0',
    frontend: 'Available at /',
    endpoints: [
      '/api/teams',
      '/api/players', 
      '/api/matches',
      '/api/venues',
      '/api/tournaments',
      '/api/fans',
      '/api/bookings',
      '/api/reports'
    ]
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found'
  });
});

// Start server
app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Frontend available at http://localhost:${PORT}`);
  console.log(`🔧 API available at http://localhost:${PORT}/api`);
  await testConnection();
});

module.exports = app;