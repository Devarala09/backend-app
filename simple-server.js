const express = require('express');
const cors = require('cors');
const natural = require('natural');
const fs = require('fs');
const path = require('path');
const yaml = require('yaml');

// Import company categorizer
const companyCategorizer = require('./src/data/company-categorizer');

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

// Load categories
const categoriesPath = path.join(__dirname, 'src', 'config', 'categories.yaml');
let categories = [];
let categoriesConfig = {};

try {
  if (fs.existsSync(categoriesPath)) {
    const fileContents = fs.readFileSync(categoriesPath, 'utf8');
    categoriesConfig = yaml.parse(fileContents);
    categories = categoriesConfig.categories.map(cat => cat.id);
    console.log('Categories loaded:', categories);
  } else {
    console.log('Categories file not found, using defaults');
    categories = ['dining', 'shopping', 'fuel', 'groceries', 'utilities', 'other'];
  }
} catch (error) {
  console.error('Error loading categories:', error);
  categories = ['dining', 'shopping', 'fuel', 'groceries', 'utilities', 'other'];
}

// Enhanced classifier with direct mappings for better confidence scores
const classifier = new natural.BayesClassifier();

// Get direct merchant-to-category mappings from our company categorizer
const directMappings = companyCategorizer.createCompanyMappings();

// Add generic keywords for better categorization
const genericKeywords = {
  // Shopping
  'amazon': 'shopping',
  'walmart': 'shopping',
  'target': 'shopping',
  'ebay': 'shopping',
  'shop': 'shopping',
  'store': 'shopping',
  'retail': 'shopping',
  'mall': 'shopping',
  'market': 'shopping',
  'outlet': 'shopping',
  'buy': 'shopping',
  'purchase': 'shopping',
  
  // Dining
  'restaurant': 'dining',
  'cafe': 'dining',
  'coffee': 'dining',
  'food': 'dining',
  'pizza': 'dining',
  'burger': 'dining',
  'sandwich': 'dining',
  'taco': 'dining',
  'sushi': 'dining',
  'bistro': 'dining',
  'grill': 'dining',
  'bakery': 'dining',
  'diner': 'dining',
  'eatery': 'dining',
  
  // Fuel
  'gas': 'fuel',
  'fuel': 'fuel',
  'petrol': 'fuel',
  'diesel': 'fuel',
  'station': 'fuel',
  'petroleum': 'fuel',
  'oil': 'fuel',
  
  // Groceries
  'grocery': 'groceries',
  'supermarket': 'groceries',
  'mart': 'groceries',
  'fresh': 'groceries',
  'organic': 'groceries',
  'produce': 'groceries',
  'farmers': 'groceries',
  
  // Utilities
  'electric': 'utilities',
  'water': 'utilities',
  'gas bill': 'utilities',
  'internet': 'utilities',
  'cable': 'utilities',
  'phone': 'utilities',
  'mobile': 'utilities',
  'broadband': 'utilities',
  'telecom': 'utilities',
  'utility': 'utilities',
  'power': 'utilities',
  'energy': 'utilities',
  
  // Entertainment
  'cinema': 'entertainment',
  'movie': 'entertainment',
  'theater': 'entertainment',
  'concert': 'entertainment',
  'ticket': 'entertainment',
  'show': 'entertainment',
  'event': 'entertainment',
  'streaming': 'entertainment',
  'subscription': 'entertainment',
  'gaming': 'entertainment',
  
  // Healthcare
  'hospital': 'healthcare',
  'clinic': 'healthcare',
  'doctor': 'healthcare',
  'medical': 'healthcare',
  'pharmacy': 'healthcare',
  'health': 'healthcare',
  'dental': 'healthcare',
  'vision': 'healthcare',
  'medicine': 'healthcare',
  'therapy': 'healthcare',
  
  // Travel
  'hotel': 'travel',
  'flight': 'travel',
  'airline': 'travel',
  'airways': 'travel',
  'booking': 'travel',
  'travel': 'travel',
  'vacation': 'travel',
  'resort': 'travel',
  'tour': 'travel',
  'trip': 'travel',
  'cruise': 'travel',
  'airport': 'travel',
  
  // Banking
  'bank': 'banking',
  'atm': 'banking',
  'finance': 'banking',
  'credit union': 'banking',
  'loan': 'banking',
  'mortgage': 'banking',
  'deposit': 'banking',
  'withdrawal': 'banking',
  
  // Insurance
  'insurance': 'insurance',
  'policy': 'insurance',
  'premium': 'insurance',
  'coverage': 'insurance',
  'claim': 'insurance',
  
  // Education
  'school': 'education',
  'college': 'education',
  'university': 'education',
  'tuition': 'education',
  'course': 'education',
  'education': 'education',
  'learning': 'education',
  'training': 'education',
  'academy': 'education',
  'institute': 'education',
  
  // Transportation
  'uber': 'transportation',
  'lyft': 'transportation',
  'taxi': 'transportation',
  'cab': 'transportation',
  'metro': 'transportation',
  'subway': 'transportation',
  'bus': 'transportation',
  'train': 'transportation',
  'transit': 'transportation',
  'transport': 'transportation',
  'ride': 'transportation',
  'rental': 'transportation',
  
  // Automotive
  'auto': 'automotive',
  'car': 'automotive',
  'vehicle': 'automotive',
  'repair': 'automotive',
  'service': 'automotive',
  'parts': 'automotive',
  'tire': 'automotive',
  'dealer': 'automotive',
  'mechanic': 'automotive',
  
  // Real Estate
  'rent': 'realestate',
  'lease': 'realestate',
  'property': 'realestate',
  'apartment': 'realestate',
  'housing': 'realestate',
  'real estate': 'realestate',
  'home': 'realestate',
  'mortgage': 'realestate'
};

// Merge generic keywords into directMappings
Object.entries(genericKeywords).forEach(([keyword, category]) => {
  if (!directMappings[keyword]) {
    directMappings[keyword] = category;
  }
});

// Train with examples from our comprehensive company data
function trainClassifier() {
  // Get training data from company categorizer
  const trainingData = companyCategorizer.generateTrainingData();
  
  // Add examples for each category to improve classification
  Object.entries(trainingData).forEach(([category, examples]) => {
    // Limit to 100 examples per category to avoid overtraining
    const limitedExamples = examples.slice(0, 100);
    
    limitedExamples.forEach(example => {
      classifier.addDocument(example, category);
      
      // Also add common variations
      if (example.includes(' ')) {
        // Add first word as a hint
        classifier.addDocument(example.split(' ')[0], category);
      }
    });
  });
  
  // Add additional examples for categories
  
  // Dining examples
  classifier.addDocument('restaurant', 'dining');
  classifier.addDocument('cafe', 'dining');
  classifier.addDocument('pizza', 'dining');
  classifier.addDocument('burger', 'dining');
  classifier.addDocument('taco', 'dining');
  classifier.addDocument('coffee', 'dining');
  classifier.addDocument('lunch', 'dining');
  classifier.addDocument('dinner', 'dining');
  classifier.addDocument('breakfast', 'dining');
  classifier.addDocument('food', 'dining');
  classifier.addDocument('meal', 'dining');
  classifier.addDocument('bistro', 'dining');
  classifier.addDocument('eatery', 'dining');
  classifier.addDocument('diner', 'dining');
  classifier.addDocument('cuisine', 'dining');
  classifier.addDocument('takeout', 'dining');
  classifier.addDocument('delivery', 'dining');
  
  // Shopping examples
  classifier.addDocument('online purchase', 'shopping');
  classifier.addDocument('retail', 'shopping');
  classifier.addDocument('store', 'shopping');
  classifier.addDocument('mall', 'shopping');
  classifier.addDocument('shop', 'shopping');
  classifier.addDocument('buy', 'shopping');
  classifier.addDocument('purchase', 'shopping');
  classifier.addDocument('order', 'shopping');
  classifier.addDocument('outlet', 'shopping');
  classifier.addDocument('marketplace', 'shopping');
  classifier.addDocument('boutique', 'shopping');
  
  // Fuel examples
  classifier.addDocument('gas station', 'fuel');
  classifier.addDocument('petrol', 'fuel');
  classifier.addDocument('diesel', 'fuel');
  classifier.addDocument('gasoline', 'fuel');
  classifier.addDocument('petroleum', 'fuel');
  classifier.addDocument('filling station', 'fuel');
  
  // Groceries examples
  classifier.addDocument('grocery', 'groceries');
  classifier.addDocument('supermarket', 'groceries');
  classifier.addDocument('food market', 'groceries');
  classifier.addDocument('produce', 'groceries');
  classifier.addDocument('vegetables', 'groceries');
  classifier.addDocument('fruits', 'groceries');
  classifier.addDocument('organic', 'groceries');
  classifier.addDocument('farmers market', 'groceries');
  
  // Utilities examples
  classifier.addDocument('electric', 'utilities');
  classifier.addDocument('water bill', 'utilities');
  classifier.addDocument('gas bill', 'utilities');
  classifier.addDocument('internet', 'utilities');
  classifier.addDocument('phone bill', 'utilities');
  classifier.addDocument('cable', 'utilities');
  classifier.addDocument('utility', 'utilities');
  classifier.addDocument('service', 'utilities');
  classifier.addDocument('broadband', 'utilities');
  classifier.addDocument('telecom', 'utilities');
  classifier.addDocument('power', 'utilities');
  classifier.addDocument('energy', 'utilities');
  
  // Entertainment examples
  classifier.addDocument('movie', 'entertainment');
  classifier.addDocument('theater', 'entertainment');
  classifier.addDocument('concert', 'entertainment');
  classifier.addDocument('show', 'entertainment');
  classifier.addDocument('ticket', 'entertainment');
  classifier.addDocument('streaming', 'entertainment');
  classifier.addDocument('subscription', 'entertainment');
  classifier.addDocument('cinema', 'entertainment');
  classifier.addDocument('event', 'entertainment');
  classifier.addDocument('festival', 'entertainment');
  classifier.addDocument('performance', 'entertainment');
  
  // Healthcare examples
  classifier.addDocument('hospital', 'healthcare');
  classifier.addDocument('clinic', 'healthcare');
  classifier.addDocument('doctor', 'healthcare');
  classifier.addDocument('medical', 'healthcare');
  classifier.addDocument('pharmacy', 'healthcare');
  classifier.addDocument('health', 'healthcare');
  classifier.addDocument('dental', 'healthcare');
  classifier.addDocument('vision', 'healthcare');
  classifier.addDocument('medicine', 'healthcare');
  classifier.addDocument('therapy', 'healthcare');
  classifier.addDocument('physician', 'healthcare');
  classifier.addDocument('specialist', 'healthcare');
  
  // Travel examples
  classifier.addDocument('hotel', 'travel');
  classifier.addDocument('flight', 'travel');
  classifier.addDocument('airline', 'travel');
  classifier.addDocument('airways', 'travel');
  classifier.addDocument('booking', 'travel');
  classifier.addDocument('travel', 'travel');
  classifier.addDocument('vacation', 'travel');
  classifier.addDocument('resort', 'travel');
  classifier.addDocument('tour', 'travel');
  classifier.addDocument('trip', 'travel');
  classifier.addDocument('cruise', 'travel');
  classifier.addDocument('airport', 'travel');
  classifier.addDocument('lodging', 'travel');
  classifier.addDocument('accommodation', 'travel');
  
  // Banking examples
  classifier.addDocument('bank', 'banking');
  classifier.addDocument('atm', 'banking');
  classifier.addDocument('finance', 'banking');
  classifier.addDocument('credit union', 'banking');
  classifier.addDocument('loan', 'banking');
  classifier.addDocument('mortgage', 'banking');
  classifier.addDocument('deposit', 'banking');
  classifier.addDocument('withdrawal', 'banking');
  classifier.addDocument('transaction', 'banking');
  classifier.addDocument('financial', 'banking');
  
  // Insurance examples
  classifier.addDocument('insurance', 'insurance');
  classifier.addDocument('policy', 'insurance');
  classifier.addDocument('premium', 'insurance');
  classifier.addDocument('coverage', 'insurance');
  classifier.addDocument('claim', 'insurance');
  classifier.addDocument('protection', 'insurance');
  classifier.addDocument('assurance', 'insurance');
  
  // Education examples
  classifier.addDocument('school', 'education');
  classifier.addDocument('college', 'education');
  classifier.addDocument('university', 'education');
  classifier.addDocument('tuition', 'education');
  classifier.addDocument('course', 'education');
  classifier.addDocument('education', 'education');
  classifier.addDocument('learning', 'education');
  classifier.addDocument('training', 'education');
  classifier.addDocument('academy', 'education');
  classifier.addDocument('institute', 'education');
  classifier.addDocument('degree', 'education');
  classifier.addDocument('class', 'education');
  
  // Transportation examples
  classifier.addDocument('taxi', 'transportation');
  classifier.addDocument('cab', 'transportation');
  classifier.addDocument('metro', 'transportation');
  classifier.addDocument('subway', 'transportation');
  classifier.addDocument('bus', 'transportation');
  classifier.addDocument('train', 'transportation');
  classifier.addDocument('transit', 'transportation');
  classifier.addDocument('transport', 'transportation');
  classifier.addDocument('ride', 'transportation');
  classifier.addDocument('rental', 'transportation');
  classifier.addDocument('commute', 'transportation');
  
  // Train the classifier
  classifier.train();
  console.log('Classifier trained successfully with comprehensive company data');
  
  return true;
}

// Train the classifier on startup
const isModelTrained = trainClassifier();

// Enhanced helper function to check for direct merchant mapping
function getDirectMapping(text) {
  // First try to find a match using our comprehensive company categorizer
  const companyMatch = companyCategorizer.findBestCategoryMatch(text);
  if (companyMatch) {
    return companyMatch;
  }
  
  // Convert to lowercase for case-insensitive matching
  const lowerText = text.toLowerCase();
  
  // Check for exact match first
  if (directMappings[lowerText]) {
    return {
      category: directMappings[lowerText],
      confidence: 0.95, // High confidence for direct matches
      isDirectMatch: true
    };
  }
  
  // Check for partial matches
  for (const [merchant, category] of Object.entries(directMappings)) {
    // Only consider meaningful keywords (longer than 3 characters)
    if (merchant.length > 3 && lowerText.includes(merchant)) {
      return {
        category: category,
        confidence: 0.90, // Slightly lower confidence for partial matches
        isDirectMatch: true
      };
    }
  }
  
  // Check for word matches (to avoid substring false positives)
  const words = lowerText.split(/\s+/);
  for (const word of words) {
    if (word.length > 3 && directMappings[word]) {
      return {
        category: directMappings[word],
        confidence: 0.85, // Lower confidence for word matches
        isDirectMatch: true
      };
    }
  }
  
  return null; // No direct mapping found
}

// Generate a human-readable explanation
function generateExplanation(merchantName, category, confidence, isDirectMatch) {
  const confidencePercent = (confidence * 100).toFixed(0);
  
  if (isDirectMatch) {
    return `Categorized as '${category}' because the transaction contains recognized company or keywords: ${merchantName}.`;
  } else {
    return `This transaction was classified as "${category}" with ${confidencePercent}% confidence based on machine learning analysis.`;
  }
}

// Routes
// Predict endpoint
app.post('/predict', (req, res) => {
  try {
    const { merchant_name } = req.body;
    
    if (!merchant_name) {
      return res.status(400).json({ error: 'Merchant name is required' });
    }
    
    // First check for direct mapping
    const directMapping = getDirectMapping(merchant_name);
    
    let predictedCategory, confidence, isDirectMatch;
    let topPredictions = [];
    
    if (directMapping) {
      // Use direct mapping with high confidence
      predictedCategory = directMapping.category;
      confidence = directMapping.confidence;
      isDirectMatch = true;
      
      // Create top predictions with the direct mapping as top result
      topPredictions.push({ category: predictedCategory, confidence });
      
      // Add a couple of alternative categories with low confidence
      const alternatives = categories
        .filter(cat => cat !== predictedCategory)
        .slice(0, 2);
      
      alternatives.forEach(cat => {
        topPredictions.push({ category: cat, confidence: 0.02 });
      });
    } else {
      // Fall back to classifier
      const classification = classifier.getClassifications(merchant_name);
      
      // Boost confidence scores to match Python backend
      const topPrediction = classification[0];
      predictedCategory = topPrediction.label;
      
      // Boost confidence to be more like the Python backend
      confidence = Math.min(0.85, topPrediction.value * 10);
      isDirectMatch = false;
      
      // Get top 3 predictions with boosted confidence
      topPredictions = classification
        .slice(0, 3)
        .map(c => ({ 
          category: c.label, 
          confidence: Math.min(0.95, c.value * 10) 
        }));
    }
    
    // Generate explanation
    const explanation = generateExplanation(merchant_name, predictedCategory, confidence, isDirectMatch);
    
    return res.json({
      predicted_category: predictedCategory,
      confidence,
      is_high_confidence: confidence >= 0.7,
      top_predictions: topPredictions,
      explanation
    });
  } catch (error) {
    console.error('Error predicting transaction:', error);
    return res.status(500).json({ error: error.message });
  }
});

// Batch predict endpoint
app.post('/predict/batch', (req, res) => {
  try {
    const { transactions } = req.body;
    
    if (!transactions || !Array.isArray(transactions)) {
      return res.status(400).json({ error: 'Transactions array is required' });
    }
    
    // Get predictions for all transactions
    const predictions = transactions.map(txn => {
      const merchant_name = txn.merchant_name;
      
      if (!merchant_name) {
        return {
          error: 'Merchant name is required',
          predicted_category: 'other',
          confidence: 0,
          is_high_confidence: false
        };
      }
      
      // First check for direct mapping
      const directMapping = getDirectMapping(merchant_name);
      
      let predictedCategory, confidence, isDirectMatch;
      let topPredictions = [];
      
      if (directMapping) {
        // Use direct mapping with high confidence
        predictedCategory = directMapping.category;
        confidence = directMapping.confidence;
        isDirectMatch = true;
        
        // Create top predictions with the direct mapping as top result
        topPredictions.push({ category: predictedCategory, confidence });
        
        // Add a couple of alternative categories with low confidence
        const alternatives = categories
          .filter(cat => cat !== predictedCategory)
          .slice(0, 2);
        
        alternatives.forEach(cat => {
          topPredictions.push({ category: cat, confidence: 0.02 });
        });
      } else {
        // Fall back to classifier
        const classification = classifier.getClassifications(merchant_name);
        
        // Boost confidence scores to match Python backend
        const topPrediction = classification[0];
        predictedCategory = topPrediction.label;
        
        // Boost confidence to be more like the Python backend
        confidence = Math.min(0.85, topPrediction.value * 10);
        isDirectMatch = false;
        
        // Get top 3 predictions with boosted confidence
        topPredictions = classification
          .slice(0, 3)
          .map(c => ({ 
            category: c.label, 
            confidence: Math.min(0.95, c.value * 10) 
          }));
      }
      
      // Generate explanation
      const explanation = generateExplanation(merchant_name, predictedCategory, confidence, isDirectMatch);
      
      return {
        predicted_category: predictedCategory,
        confidence,
        is_high_confidence: confidence >= 0.7,
        top_predictions: topPredictions,
        explanation
      };
    });
    
    return res.json({ predictions });
  } catch (error) {
    console.error('Error batch predicting transactions:', error);
    return res.status(500).json({ error: error.message });
  }
});

// Categories endpoint
app.get('/categories', (req, res) => {
  return res.json({ categories });
});

// Health check endpoint
app.get('/health', (req, res) => {
  return res.json({
    status: 'healthy',
    model_trained: isModelTrained
  });
});

// API root
app.get('/', (req, res) => {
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

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API Documentation: http://localhost:${PORT}`);
});
