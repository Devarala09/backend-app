const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

console.log('Starting debug script...');

try {
  // Check if required directories exist
  const dirs = ['models', 'data', 'logs'];
  dirs.forEach(dir => {
    const dirPath = path.join(__dirname, dir);
    if (!fs.existsSync(dirPath)) {
      console.log(`Creating directory: ${dirPath}`);
      fs.mkdirSync(dirPath, { recursive: true });
    } else {
      console.log(`Directory exists: ${dirPath}`);
    }
  });

  // Check if config files exist
  const configDir = path.join(__dirname, 'src', 'config');
  console.log(`Checking config directory: ${configDir}`);
  if (fs.existsSync(configDir)) {
    const files = fs.readdirSync(configDir);
    console.log('Config files:', files);
  } else {
    console.log('Config directory does not exist!');
  }

  // Try to import modules
  console.log('Importing modules...');
  
  try {
    const { initDb } = require('./src/database/database');
    console.log('Database module imported successfully');
  } catch (error) {
    console.error('Error importing database module:', error);
  }
  
  try {
    const { classifier } = require('./src/ml/model');
    console.log('Model module imported successfully');
    console.log('Classifier methods:', Object.keys(classifier));
  } catch (error) {
    console.error('Error importing model module:', error);
  }
  
  try {
    const routes = require('./src/api/routes');
    console.log('Routes module imported successfully');
  } catch (error) {
    console.error('Error importing routes module:', error);
  }

  // Create a simple Express app
  const app = express();
  app.use(cors());
  app.use(express.json());
  
  // Simple test route
  app.get('/test', (req, res) => {
    res.json({ message: 'Test route working!' });
  });
  
  // Start server
  const PORT = 8001;
  app.listen(PORT, () => {
    console.log(`Debug server running on port ${PORT}`);
  });
  
} catch (error) {
  console.error('Unhandled error:', error);
}
