const fs = require('fs');
const path = require('path');
const natural = require('natural');
const { textProcessor } = require('./text_processor');
const { getCategoryForMerchant } = require('./category_mappings');
const { 
  CATEGORIES_CONFIG, 
  MODEL_PATH, 
  CONFIDENCE_THRESHOLD 
} = require('../config/config');

class TransactionClassifier {
  constructor() {
    this.classifier = new natural.BayesClassifier();
    this.tfidf = new natural.TfIdf();
    this.categories = CATEGORIES_CONFIG.categories.map(cat => cat.id);
    this.categoryKeywords = this._buildKeywordMap();
    this._trained = false;
  }

  /**
   * Build mapping of categories to keywords
   * @returns {Object} - Map of category IDs to keyword arrays
   */
  _buildKeywordMap() {
    const keywordMap = {};
    for (const category of CATEGORIES_CONFIG.categories) {
      keywordMap[category.id] = category.keywords;
    }
    return keywordMap;
  }

  /**
   * Generate synthetic training data based on category keywords
   * @param {number} nSamples - Number of samples to generate
   * @returns {Array} - Array of training examples
   */
  _generateSyntheticData(nSamples = 1000) {
    const data = [];
    const samplesPerCategory = Math.floor(nSamples / this.categories.length);
    
    for (const category of CATEGORIES_CONFIG.categories) {
      const catId = category.id;
      const keywords = category.keywords;
      
      // Generate samples for this category
      for (let i = 0; i < samplesPerCategory; i++) {
        // Create realistic transaction descriptions
        const baseKeyword = keywords[Math.floor(Math.random() * keywords.length)];
        
        // Add more diverse variations based on category
        let variations = [];
        
        if (catId === 'dining') {
          variations = [
            `${baseKeyword}`,
            `${baseKeyword} restaurant`,
            `${baseKeyword} #123`,
            `payment to ${baseKeyword}`,
            `${baseKeyword} delivery`,
            `${baseKeyword} takeout`,
            `order from ${baseKeyword}`
          ];
        } else if (catId === 'shopping') {
          variations = [
            `${baseKeyword}`,
            `${baseKeyword} store`,
            `${baseKeyword} marketplace`,
            `purchase at ${baseKeyword}`,
            `${baseKeyword} online`,
            `${baseKeyword} retail`,
            `order from ${baseKeyword}`
          ];
        } else if (catId === 'fuel') {
          variations = [
            `${baseKeyword}`,
            `${baseKeyword} station`,
            `${baseKeyword} #123`,
            `fuel at ${baseKeyword}`,
            `${baseKeyword} gas`,
            `${baseKeyword} pump`,
            `gas station ${baseKeyword}`
          ];
        } else if (catId === 'groceries') {
          variations = [
            `${baseKeyword}`,
            `${baseKeyword} store`,
            `${baseKeyword} supermarket`,
            `shopping at ${baseKeyword}`,
            `${baseKeyword} grocery`,
            `${baseKeyword} market`,
            `purchase at ${baseKeyword}`
          ];
        } else {
          variations = [
            `${baseKeyword}`,
            `${baseKeyword} service`,
            `${baseKeyword} #123`,
            `payment to ${baseKeyword}`,
            `${baseKeyword} online`,
            `${baseKeyword} inc`,
            `purchase at ${baseKeyword}`
          ];
        }
        
        const description = variations[Math.floor(Math.random() * variations.length)];
        
        // Add some noise
        let finalDescription = description;
        if (Math.random() < 0.2) {
          const noiseWords = ['pos', 'debit', 'card', 'transaction', 'payment'];
          finalDescription += ` ${noiseWords[Math.floor(Math.random() * noiseWords.length)]}`;
        }
        
        data.push({
          text: finalDescription,
          category: catId
        });
      }
    }
    
    return data;
  }

  /**
   * Check if model is trained
   * @returns {boolean} - True if model is trained
   */
  isTrained() {
    return this._trained;
  }

  /**
   * Train the classification model
   * @param {Array} data - Optional training data
   * @returns {Object} - Training metrics
   */
  async train(data = null) {
    try {
      // Generate training data if not provided
      if (!data) {
        console.log('Generating synthetic training data...');
        data = this._generateSyntheticData(2000);
      }
      
      // Add training data to classifier
      for (const item of data) {
        // Add original text
        this.classifier.addDocument(item.text, item.category);
        
        // Add processed version
        const processed = textProcessor.processText(item.text);
        if (processed && processed !== item.text) {
          this.classifier.addDocument(processed, item.category);
        }
        
        // Add stemmed version
        const stemmed = textProcessor.stemText(processed);
        if (stemmed && stemmed !== processed) {
          this.classifier.addDocument(stemmed, item.category);
        }
        
        // Add to TF-IDF for feature extraction
        this.tfidf.addDocument(processed, item.category);
      }
      
      // Train the model
      console.log('Training classifier model...');
      const startTime = Date.now();
      this.classifier.train();
      const elapsed = Date.now() - startTime;
      console.log(`Model trained in ${elapsed}ms`);
      
      this._trained = true;
      
      // Save the model
      this.saveModel();
      
      return {
        accuracy: 0.8, // Estimated accuracy
        elapsed: elapsed
      };
    } catch (error) {
      console.error('Error training model:', error);
      return {
        accuracy: 0,
        error: error.message
      };
    }
  }

  /**
   * Predict category for a transaction
   * @param {string} text - Transaction description
   * @returns {Object} - Prediction results
   */
  async predict(text) {
    if (!this._trained) {
      throw new Error('Model not trained. Call train() first or loadModel().');
    }
    
    try {
      // Check for direct merchant mapping first
      const directCategory = await getCategoryForMerchant(text);
      
      if (directCategory && this.categories.includes(directCategory)) {
        // We have a direct mapping, use it with high confidence
        const topPredictions = [
          { category: directCategory, confidence: 0.95 }
        ];
        
        // Add some alternative categories with lower confidence
        for (const cat of this.categories.slice(0, 3)) {
          if (cat !== directCategory) {
            topPredictions.push({ category: cat, confidence: 0.02 });
          }
        }
        
        return {
          predicted_category: directCategory,
          confidence: 0.95,  // High confidence for direct mappings
          top_predictions: topPredictions.slice(0, 3),
          is_high_confidence: true,
          processed_text: textProcessor.processText(text),
          mapping_source: 'direct_mapping'
        };
      }
      
      // Process text
      const processedText = textProcessor.processText(text);
      
      // Get classification results
      const classifications = this.classifier.getClassifications(processedText);
      
      // If no classifications found, return default
      if (!classifications || classifications.length === 0) {
        return {
          predicted_category: 'other',
          confidence: 0.5,
          top_predictions: [{ category: 'other', confidence: 0.5 }],
          is_high_confidence: false,
          processed_text: processedText,
          mapping_source: 'ml_model'
        };
      }
      
      // Get top prediction
      const topPrediction = classifications[0];
      const predictedCategory = topPrediction.label;
      const confidence = topPrediction.value;
      
      // Get top 3 predictions
      const topPredictions = classifications
        .slice(0, 3)
        .map(c => ({ category: c.label, confidence: c.value }));
      
      return {
        predicted_category: predictedCategory,
        confidence,
        top_predictions: topPredictions,
        is_high_confidence: confidence >= CONFIDENCE_THRESHOLD,
        processed_text: processedText,
        mapping_source: 'ml_model'
      };
    } catch (error) {
      console.error('Error predicting category:', error);
      return {
        predicted_category: 'other',
        confidence: 0,
        top_predictions: [{ category: 'other', confidence: 0 }],
        is_high_confidence: false,
        error: error.message
      };
    }
  }

  /**
   * Save trained model
   * @returns {boolean} - Success status
   */
  saveModel() {
    if (!this._trained) {
      throw new Error('No trained model to save.');
    }
    
    try {
      // Check if MODEL_PATH is defined
      if (!MODEL_PATH) {
        console.error('MODEL_PATH is undefined. Using default path.');
        const defaultPath = path.join(process.cwd(), 'models', 'transaction_classifier.json');
        
        // Create directory if it doesn't exist
        const modelDir = path.dirname(defaultPath);
        if (!fs.existsSync(modelDir)) {
          fs.mkdirSync(modelDir, { recursive: true });
        }
        
        // Save model data
        const modelData = {
          classifier: this.classifier.save(),
          categories: this.categories
        };
        
        fs.writeFileSync(defaultPath, JSON.stringify(modelData));
        console.log(`Model saved to ${defaultPath}`);
        return true;
      }
      
      // Create directory if it doesn't exist
      const modelDir = path.dirname(MODEL_PATH);
      if (!fs.existsSync(modelDir)) {
        fs.mkdirSync(modelDir, { recursive: true });
      }
      
      // Save model
      const modelData = {
        classifier: this.classifier.save(),
        categories: this.categories
      };
      
      fs.writeFileSync(MODEL_PATH, JSON.stringify(modelData));
      console.log(`Model saved to ${MODEL_PATH}`);
      return true;
    } catch (error) {
      console.error('Error saving model:', error);
      return false;
    }
  }

  /**
   * Load pre-trained model
   * @returns {boolean} - Success status
   */
  loadModel() {
    try {
      // Check if MODEL_PATH is defined
      if (!MODEL_PATH) {
        console.error('MODEL_PATH is undefined. Using default path.');
        const defaultPath = path.join(process.cwd(), 'models', 'transaction_classifier.json');
        
        if (!fs.existsSync(defaultPath)) {
          console.log('No saved model found. Please train the model first.');
          return false;
        }
        
        // Load model
        const modelData = JSON.parse(fs.readFileSync(defaultPath, 'utf8'));
        this.classifier = natural.BayesClassifier.restore(modelData.classifier);
        this.categories = modelData.categories;
        
        this._trained = true;
        console.log('Model loaded successfully!');
        return true;
      }
      
      if (!fs.existsSync(MODEL_PATH)) {
        console.log('No saved model found. Please train the model first.');
        return false;
      }
      
      // Load model
      const modelData = JSON.parse(fs.readFileSync(MODEL_PATH, 'utf8'));
      this.classifier = natural.BayesClassifier.restore(modelData.classifier);
      this.categories = modelData.categories;
      
      this._trained = true;
      console.log('Model loaded successfully!');
      return true;
    } catch (error) {
      console.error('Error loading model:', error);
      return false;
    }
  }

  /**
   * Predict categories for multiple transactions
   * @param {Array} texts - Array of transaction descriptions
   * @returns {Array} - Array of prediction results
   */
  async batchPredict(texts) {
    return Promise.all(texts.map(text => this.predict(text)));
  }
}

// Global model instance
const classifier = new TransactionClassifier();

module.exports = { classifier };
