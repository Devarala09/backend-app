const { Sequelize } = require('sequelize');
const { DATABASE_URL } = require('../config/config');
const path = require('path');

// Extract database path from URL if it's SQLite
let sequelize;
if (DATABASE_URL.startsWith('sqlite:')) {
  const dbPath = DATABASE_URL.replace('sqlite:', '');
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.resolve(dbPath),
    logging: false
  });
} else {
  sequelize = new Sequelize(DATABASE_URL, {
    logging: false
  });
}

// Test database connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established successfully.');
    return true;
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    return false;
  }
};

// Initialize database
const initDb = async () => {
  try {
    // Import models
    require('./models');
    
    // Sync database
    await sequelize.sync();
    console.log('Database synchronized successfully.');
    return true;
  } catch (error) {
    console.error('Error initializing database:', error);
    return false;
  }
};

module.exports = {
  sequelize,
  testConnection,
  initDb
};
