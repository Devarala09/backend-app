/**
 * Comprehensive test script for transaction categorization
 * Tests various companies across different categories
 */

const axios = require('axios');

const API_URL = 'http://localhost:8000';

// Test companies by category
const testCompanies = {
  entertainment: [
    'Netflix', 'Disney+', 'Hotstar', 'Amazon Prime Video', 'Spotify', 'PVR Cinemas',
    'BookMyShow', 'HBO Max', 'Hulu', 'Sony LIV', 'ZEE5'
  ],
  tech: [
    'Apple', 'Microsoft', 'Google', 'Amazon Web Services', 'IBM', 'Intel',
    'Dell', 'HP', 'Lenovo', 'Samsung', 'Xiaomi', 'OnePlus'
  ],
  banking: [
    'HDFC Bank', 'SBI', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank',
    'JPMorgan Chase', 'Bank of America', 'Wells Fargo', 'Citibank'
  ],
  healthcare: [
    'Apollo Hospitals', 'Fortis Healthcare', 'Max Healthcare', 'Cleveland Clinic',
    'Mayo Clinic', 'CVS Pharmacy', 'Walgreens'
  ],
  shopping: [
    'Amazon', 'Walmart', 'Target', 'Flipkart', 'Myntra', 'Nykaa',
    'Reliance Retail', 'DMart'
  ],
  dining: [
    'Zomato', 'Swiggy', 'McDonald\'s', 'Starbucks', 'Domino\'s Pizza',
    'Burger King', 'KFC'
  ],
  travel: [
    'MakeMyTrip', 'Yatra', 'Cleartrip', 'Expedia', 'Airbnb', 'Oyo Rooms',
    'IndiGo', 'Air India', 'Delta Airlines', 'American Airlines'
  ]
};

async function testCategorization() {
  console.log('Starting comprehensive categorization test...\n');
  
  let totalTests = 0;
  let passedTests = 0;
  
  for (const [expectedCategory, companies] of Object.entries(testCompanies)) {
    console.log(`\n=== Testing ${expectedCategory.toUpperCase()} category ===`);
    
    for (const company of companies) {
      totalTests++;
      
      try {
        const response = await axios.post(`${API_URL}/predict`, {
          merchant_name: company
        });
        
        const predictedCategory = response.data.predicted_category;
        const confidence = response.data.confidence;
        
        if (predictedCategory === expectedCategory) {
          console.log(`✅ ${company.padEnd(20)} -> ${predictedCategory} (${(confidence * 100).toFixed(0)}%)`);
          passedTests++;
        } else {
          console.log(`❌ ${company.padEnd(20)} -> ${predictedCategory} (expected: ${expectedCategory})`);
        }
      } catch (error) {
        console.error(`Error testing ${company}:`, error.message);
      }
    }
  }
  
  // Print summary
  console.log('\n=== Test Summary ===');
  console.log(`Total tests: ${totalTests}`);
  console.log(`Passed tests: ${passedTests}`);
  console.log(`Failed tests: ${totalTests - passedTests}`);
  console.log(`Success rate: ${((passedTests / totalTests) * 100).toFixed(2)}%`);
}

// Run the test
testCategorization();
