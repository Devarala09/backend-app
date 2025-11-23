const axios = require('axios');

const API_URL = 'http://localhost:8000';

async function testConfidenceScores() {
  try {
    console.log('Testing confidence scores for common merchants...\n');
    
    const merchants = [
      'Amazon',
      'Walmart',
      'Starbucks',
      'Shell Gas Station',
      'Netflix',
      'AT&T',
      'Kroger',
      'Unknown Merchant'
    ];
    
    console.log('Merchant Name | Category | Confidence | High Confidence');
    console.log('-------------|----------|------------|---------------');
    
    for (const merchant of merchants) {
      try {
        const response = await axios.post(`${API_URL}/predict`, {
          merchant_name: merchant
        });
        
        const result = response.data;
        const confidencePercent = (result.confidence * 100).toFixed(0);
        
        console.log(
          `${merchant.padEnd(12)} | ${result.predicted_category.padEnd(8)} | ${confidencePercent.padEnd(10)}% | ${result.is_high_confidence ? 'Yes' : 'No'}`
        );
        
        // Print explanation
        console.log(`Explanation: ${result.explanation}`);
        console.log('');
      } catch (error) {
        console.error(`Error testing ${merchant}:`, error.message);
      }
    }
    
  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

// Run the test
testConfidenceScores();
