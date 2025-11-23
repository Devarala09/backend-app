const axios = require('axios');

const API_URL = 'http://localhost:8000';

// Check if server is running
async function checkServerConnectivity() {
  try {
    console.log(`Checking if server is running at ${API_URL}...`);
    await axios.get(API_URL, { timeout: 5000 });
    console.log('✅ Server is running!');
    return true;
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.error(`❌ Cannot connect to server at ${API_URL}. Is the server running?`);
      console.error('   Make sure to start the server with: npm start');
    } else if (error.code === 'ETIMEDOUT') {
      console.error(`❌ Connection to ${API_URL} timed out. Server might be slow or not responding.`);
    } else {
      console.error(`❌ Error connecting to server: ${error.message}`);
      if (error.response) {
        console.error(`   Status: ${error.response.status}`);
        console.error(`   Data: ${JSON.stringify(error.response.data)}`);
      }
    }
    return false;
  }
}

// Test health endpoint
async function testHealth() {
  try {
    console.log('Testing health endpoint...');
    const response = await axios.get(`${API_URL}/health`, { timeout: 5000 });
    console.log('Health status:', response.data);
    return true;
  } catch (error) {
    console.error('Health check failed:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.error('   Cannot connect to server. Is the server running?');
    } else if (error.response) {
      console.error(`   Status: ${error.response.status}`);
      console.error(`   Data: ${JSON.stringify(error.response.data)}`);
    }
    return false;
  }
}

// Test categories endpoint
async function testCategories() {
  try {
    console.log('\nTesting categories endpoint...');
    const response = await axios.get(`${API_URL}/categories`);
    console.log('Categories:', response.data);
    return true;
  } catch (error) {
    console.error('Categories check failed:', error.message);
    return false;
  }
}

// Test predict endpoint
async function testPredict() {
  try {
    console.log('\nTesting predict endpoint...');
    const merchants = ['Starbucks', 'Amazon', 'Shell Gas Station', 'Walmart', 'Netflix'];
    
    for (const merchant of merchants) {
      console.log(`\nPredicting category for: ${merchant}`);
      const response = await axios.post(`${API_URL}/predict`, {
        merchant_name: merchant
      });
      
      console.log(`Predicted category: ${response.data.predicted_category}`);
      console.log(`Confidence: ${response.data.confidence}`);
      console.log(`High confidence: ${response.data.is_high_confidence}`);
      console.log(`Explanation: ${response.data.explanation}`);
    }
    
    return true;
  } catch (error) {
    console.error('Prediction failed:', error.message);
    return false;
  }
}

// Test batch predict endpoint
async function testBatchPredict() {
  try {
    console.log('\nTesting batch predict endpoint...');
    const transactions = [
      { merchant_name: 'Starbucks' },
      { merchant_name: 'Amazon' },
      { merchant_name: 'Shell Gas Station' },
      { merchant_name: 'Walmart' },
      { merchant_name: 'Netflix' }
    ];
    
    const response = await axios.post(`${API_URL}/predict/batch`, {
      transactions
    });
    
    console.log('Batch predictions:');
    response.data.predictions.forEach((prediction, index) => {
      console.log(`\n${index + 1}. ${transactions[index].merchant_name}`);
      console.log(`   Category: ${prediction.predicted_category}`);
      console.log(`   Confidence: ${prediction.confidence}`);
    });
    
    return true;
  } catch (error) {
    console.error('Batch prediction failed:', error.message);
    return false;
  }
}

// Run all tests
async function runTests() {
  console.log('Starting API tests...\n');
  
  // First check if server is running
  const serverRunning = await checkServerConnectivity();
  if (!serverRunning) {
    console.error('\n❌ Cannot proceed with tests because the server is not running.');
    console.error('   Please start the server with: npm start');
    console.error('   Then run the tests again with: npm test');
    return;
  }
  
  const healthOk = await testHealth();
  const categoriesOk = await testCategories();
  const predictOk = await testPredict();
  const batchPredictOk = await testBatchPredict();
  
  console.log('\nTest results:');
  console.log(`Health endpoint: ${healthOk ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`Categories endpoint: ${categoriesOk ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`Predict endpoint: ${predictOk ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`Batch predict endpoint: ${batchPredictOk ? '✅ PASS' : '❌ FAIL'}`);
  
  const allPassed = healthOk && categoriesOk && predictOk && batchPredictOk;
  console.log(`\nOverall result: ${allPassed ? '✅ ALL TESTS PASSED' : '❌ SOME TESTS FAILED'}`);
  
  if (!allPassed) {
    console.log('\nTroubleshooting tips:');
    console.log('1. Make sure the server is running on port 8000');
    console.log('2. Check if the API endpoints are implemented correctly');
    console.log('3. Try restarting the server with: npm start');
    console.log('4. Check server logs for any errors');
  }
}

// Run tests
runTests();
