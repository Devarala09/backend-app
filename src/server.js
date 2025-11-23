const express = require('express');
const cors = require('cors');
const { initDb } = require('./database/database');
const { classifier } = require('./ml/model');
const routes = require('./api/routes');

// Create Express app
const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors({
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Routes
app.use('/', routes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    model_trained: classifier.isTrained()
  });
});

// Initialize database and start server
const startServer = async () => {
  try {
    // Initialize database
    await initDb();
    console.log('Database initialized successfully!');

    // Load or train model
    if (!classifier.loadModel()) {
      console.log('Training new model...');
      await classifier.train();
    }

    // Start server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`API Documentation: http://localhost:${PORT}/docs`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
