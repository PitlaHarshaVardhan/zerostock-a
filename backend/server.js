require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Import routes and middleware
const inventoryRoutes = require('./src/routes/inventoryRoutes');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// Assignment requires GET /search instead of /api/search, 
// so we'll mount it directly on /search
app.use('/search', inventoryRoutes);

// Base healthcheck route
app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'Zeerostock API Running' });
});

// Handle undefined routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global Error Handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
