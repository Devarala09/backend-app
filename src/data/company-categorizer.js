/**
 * Company Categorizer
 * Integrates US and Indian company data for transaction categorization
 */

const indianCompanies = require('./indian-companies');
const usCompanies = require('./us-companies');

// Combine all company data into a single mapping object
const createCompanyMappings = () => {
  const mappings = {};
  
  // Process each category from Indian companies
  Object.entries(indianCompanies).forEach(([category, companies]) => {
    companies.forEach(company => {
      // Convert to lowercase for case-insensitive matching
      mappings[company.toLowerCase()] = mapToStandardCategory(category);
    });
  });
  
  // Process each category from US companies
  Object.entries(usCompanies).forEach(([category, companies]) => {
    companies.forEach(company => {
      // Convert to lowercase for case-insensitive matching
      mappings[company.toLowerCase()] = mapToStandardCategory(category);
    });
  });
  
  return mappings;
};

// Map internal category names to standard categories used in the API
const mapToStandardCategory = (internalCategory) => {
  const categoryMap = {
    'banking': 'banking',
    'insurance': 'insurance',
    'shopping': 'shopping',
    'utilities': 'utilities',
    'utilities_energy': 'utilities',
    'tech': 'tech',          // Changed from 'shopping' to 'tech'
    'automotive': 'automotive',
    'healthcare': 'healthcare',
    'dining': 'dining',
    'travel': 'travel',
    'education': 'education',
    'groceries': 'groceries',
    'realestate': 'realestate',
    'entertainment': 'entertainment',
    'fuel': 'fuel',
    'transportation': 'transportation',
    'subscription': 'subscription'
  };
  
  // Special handling for streaming services and media companies
  // This ensures they're always categorized as entertainment
  const streamingKeywords = [
    'netflix', 'hulu', 'disney+', 'hotstar', 'amazon prime', 'prime video',
    'hbo', 'peacock', 'paramount+', 'apple tv+', 'youtube premium',
    'spotify', 'pandora', 'apple music', 'tidal', 'youtube music',
    'sonyliv', 'zee5', 'voot', 'jiocinema', 'altbalaji', 'eros now',
    'mx player', 'discovery+', 'crunchyroll', 'funimation', 'showtime',
    'starz', 'mubi', 'cinema', 'theatre', 'theater', 'movie', 'film',
    'entertainment', 'streaming', 'media', 'tv', 'television', 'channel',
    'network', 'studio', 'production', 'music', 'audio', 'video',
    'gaming', 'game', 'xbox', 'playstation', 'nintendo', 'steam'
  ];
  
  return categoryMap[internalCategory] || 'other';
};

// Generate training data for the classifier
const generateTrainingData = () => {
  const trainingData = {};
  
  // Process each category from Indian companies
  Object.entries(indianCompanies).forEach(([category, companies]) => {
    const standardCategory = mapToStandardCategory(category);
    
    if (!trainingData[standardCategory]) {
      trainingData[standardCategory] = [];
    }
    
    // Add company names as training examples
    trainingData[standardCategory] = [
      ...trainingData[standardCategory],
      ...companies
    ];
  });
  
  // Process each category from US companies
  Object.entries(usCompanies).forEach(([category, companies]) => {
    const standardCategory = mapToStandardCategory(category);
    
    if (!trainingData[standardCategory]) {
      trainingData[standardCategory] = [];
    }
    
    // Add company names as training examples
    trainingData[standardCategory] = [
      ...trainingData[standardCategory],
      ...companies
    ];
  });
  
  return trainingData;
};

// Streaming services and media companies keywords
const streamingKeywords = [
  'netflix', 'hulu', 'disney+', 'hotstar', 'amazon prime', 'prime video',
  'hbo', 'peacock', 'paramount+', 'apple tv+', 'youtube premium',
  'spotify', 'pandora', 'apple music', 'tidal', 'youtube music',
  'sonyliv', 'zee5', 'voot', 'jiocinema', 'altbalaji', 'eros now',
  'mx player', 'discovery+', 'crunchyroll', 'funimation', 'showtime',
  'starz', 'mubi', 'cinema', 'theatre', 'theater', 'movie', 'film',
  'entertainment', 'streaming', 'media', 'tv', 'television', 'channel',
  'network', 'studio', 'production', 'music', 'audio', 'video',
  'gaming', 'game', 'xbox', 'playstation', 'nintendo', 'steam'
];

// Find the best category match for a merchant name
const findBestCategoryMatch = (merchantName) => {
  const companyMappings = createCompanyMappings();
  const lowerMerchant = merchantName.toLowerCase();
  
  // Special handling for streaming services and entertainment companies
  for (const keyword of streamingKeywords) {
    if (lowerMerchant.includes(keyword)) {
      return {
        category: 'entertainment',
        confidence: 0.95,
        isDirectMatch: true
      };
    }
  }
  
  // Check for direct match first
  if (companyMappings[lowerMerchant]) {
    return {
      category: companyMappings[lowerMerchant],
      confidence: 0.95,
      isDirectMatch: true
    };
  }
  
  // Check for partial matches
  for (const [company, category] of Object.entries(companyMappings)) {
    // If merchant name contains company name as a substring
    if (lowerMerchant.includes(company) && company.length > 3) {
      return {
        category: category,
        confidence: 0.90,
        isDirectMatch: true
      };
    }
    
    // If company name contains merchant name as a substring
    // This helps with abbreviations and shortened names
    if (company.includes(lowerMerchant) && lowerMerchant.length > 3) {
      return {
        category: category,
        confidence: 0.85,
        isDirectMatch: true
      };
    }
  }
  
  return null;
};

module.exports = {
  createCompanyMappings,
  generateTrainingData,
  findBestCategoryMatch
};
