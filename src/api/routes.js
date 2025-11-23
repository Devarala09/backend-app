const express = require('express');
const router = express.Router();
const { classifier } = require('../ml/model');
const { explainer } = require('../ml/explainer');
const { CATEGORIES_CONFIG } = require('../config/config');
const { 
  validateTransactionRequest, 
  validateBatchPredictionRequest 
} = require('./validators');

/**
 * @route   POST /predict
 * @desc    Predict category for a single transaction
 * @access  Public
 */
router.post('/predict', validateTransactionRequest, async (req, res) => {
  try {
    const { merchant_name } = req.body;
    
    // Get prediction
    const result = await classifier.predict(merchant_name);
    
    // Get explanation
    const explanationResult = await explainer.explainSimple(merchant_name);
    
    // Return response
    return res.json({
      predicted_category: result.predicted_category,
      confidence: result.confidence,
      is_high_confidence: result.is_high_confidence,
      top_predictions: result.top_predictions,
      explanation: explanationResult.explanation
    });
  } catch (error) {
    console.error('Error predicting transaction:', error);
    return res.status(500).json({ error: error.message });
  }
});

/**
 * @route   POST /predict/batch
 * @desc    Predict categories for multiple transactions
 * @access  Public
 */
router.post('/predict/batch', validateBatchPredictionRequest, async (req, res) => {
  try {
    const { transactions } = req.body;
    
    // Get predictions for all transactions
    const results = await Promise.all(
      transactions.map(txn => classifier.predict(txn.merchant_name))
    );
    
    return res.json({ predictions: results });
  } catch (error) {
    console.error('Error batch predicting transactions:', error);
    return res.status(500).json({ error: error.message });
  }
});

/**
 * @route   GET /categories
 * @desc    Get all available categories
 * @access  Public
 */
router.get('/categories', (req, res) => {
  try {
    return res.json({ categories: classifier.categories });
  } catch (error) {
    console.error('Error getting categories:', error);
    return res.status(500).json({ error: error.message });
  }
});

/**
 * @route   GET /health
 * @desc    Health check endpoint
 * @access  Public
 */
router.get('/health', (req, res) => {
  return res.json({
    status: 'healthy',
    model_trained: classifier.isTrained()
  });
});

/**
 * @route   GET /
 * @desc    API root
 * @access  Public
 */
router.get('/', (req, res) => {
  return res.json({
    name: 'Transaction Categorization API',
    version: '1.0.0',
    description: 'AI-powered financial transaction categorization system',
    endpoints: [
      { method: 'POST', path: '/predict', description: 'Predict category for a single transaction' },
      { method: 'POST', path: '/predict/batch', description: 'Predict categories for multiple transactions' },
      { method: 'GET', path: '/categories', description: 'Get all available categories' },
      { method: 'GET', path: '/health', description: 'Health check endpoint' }
    ]
  });
});

module.exports = router;
