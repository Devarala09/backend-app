/**
 * Test script for Netflix categorization
 */

const axios = require('axios');

const API_URL = 'http://localhost:8000';

async function testNetflix() {
  try {
    console.log('Testing Netflix categorization...');
    
    const response = await axios.post(`${API_URL}/predict`, {
      merchant_name: 'Netflix'
    });
    
    console.log('Response:', JSON.stringify(response.data, null, 2));
    
    if (response.data.predicted_category === 'entertainment') {
      console.log('\n✅ SUCCESS: Netflix is correctly categorized as entertainment');
    } else {
      console.log(`\n❌ ERROR: Netflix is incorrectly categorized as ${response.data.predicted_category}`);
    }
  } catch (error) {
    console.error('Error testing Netflix:', error.message);
  }
}

// Run the test
testNetflix();
