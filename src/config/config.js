const path = require('path');
const fs = require('fs');
const yaml = require('yaml');
require('dotenv').config();

// Base paths
const BASE_DIR = path.resolve(__dirname, '../..');
const CONFIG_DIR = path.join(BASE_DIR, 'src', 'config');
const DATA_DIR = path.join(BASE_DIR, 'data');
const MODELS_DIR = path.join(BASE_DIR, 'models');
const LOGS_DIR = path.join(BASE_DIR, 'logs');

// Ensure directories exist
[DATA_DIR, MODELS_DIR, LOGS_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Database Configuration
const DATABASE_URL = process.env.DATABASE_URL || 'sqlite:./transaction_categorization.db';

// Model Configuration
const MODEL_TYPE = process.env.MODEL_TYPE || 'nlp';
const MODEL_PATH = path.join(MODELS_DIR, 'transaction_classifier.json');
const VECTORIZER_PATH = path.join(MODELS_DIR, 'vectorizer.json');

// API Configuration
const API_HOST = process.env.HOST || '0.0.0.0';
const API_PORT = parseInt(process.env.PORT || '8000', 10);

// Security
const SECRET_KEY = process.env.SECRET_KEY || 'your-secret-key-change-in-production';
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '*').split(',');

// Load category taxonomy
const loadCategories = () => {
  const categoriesFile = path.join(CONFIG_DIR, 'categories.yaml');
  try {
    const fileContents = fs.readFileSync(categoriesFile, 'utf8');
    return yaml.parse(fileContents);
  } catch (error) {
    console.error('Error loading categories:', error);
    // Provide default categories if file doesn't exist
    return {
      categories: [
        {
          id: 'dining',
          name: 'Dining & Food',
          keywords: ['restaurant', 'cafe', 'food', 'coffee'],
          description: 'Food and dining expenses'
        },
        {
          id: 'shopping',
          name: 'Shopping & Retail',
          keywords: ['amazon', 'walmart', 'target', 'shop', 'retail'],
          description: 'General shopping and retail purchases'
        },
        {
          id: 'other',
          name: 'Other',
          keywords: ['misc', 'other', 'unknown'],
          description: 'Uncategorized transactions'
        }
      ],
      model_config: {
        confidence_threshold: 0.7,
        low_confidence_threshold: 0.5,
        max_sequence_length: 128,
        batch_size: 32
      }
    };
  }
};

const CATEGORIES_CONFIG = loadCategories();

// Model parameters
const CONFIDENCE_THRESHOLD = CATEGORIES_CONFIG.model_config.confidence_threshold;
const LOW_CONFIDENCE_THRESHOLD = CATEGORIES_CONFIG.model_config.low_confidence_threshold;
const MAX_SEQUENCE_LENGTH = CATEGORIES_CONFIG.model_config.max_sequence_length;
const BATCH_SIZE = CATEGORIES_CONFIG.model_config.batch_size;

// Logging Configuration
const LOG_LEVEL = process.env.LOG_LEVEL || 'info';
const LOG_FILE = path.join(LOGS_DIR, 'app.log');

module.exports = {
  BASE_DIR,
  CONFIG_DIR,
  DATA_DIR,
  MODELS_DIR,
  LOGS_DIR,
  DATABASE_URL,
  MODEL_TYPE,
  MODEL_PATH,
  VECTORIZER_PATH,
  API_HOST,
  API_PORT,
  SECRET_KEY,
  ALLOWED_ORIGINS,
  CATEGORIES_CONFIG,
  CONFIDENCE_THRESHOLD,
  LOW_CONFIDENCE_THRESHOLD,
  MAX_SEQUENCE_LENGTH,
  BATCH_SIZE,
  LOG_LEVEL,
  LOG_FILE
};
