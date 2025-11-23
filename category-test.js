/**
 * Category Test Script
 * Tests the categorization of various merchants to ensure they're correctly categorized
 */

const companyCategorizer = require('./src/data/company-categorizer');

// Test merchants
const testMerchants = [
  // Entertainment
  'Netflix',
  'Disney+',
  'Hotstar',
  'Amazon Prime Video',
  'Spotify',
  'PVR Cinemas',
  'BookMyShow',
  'HBO Max',
  'Hulu',
  'Sony LIV',
  'ZEE5',
  'JioSaavn',
  
  // Tech
  'Apple',
  'Microsoft',
  'Google',
  'Amazon Web Services',
  'IBM',
  'Intel',
  'Dell',
  'HP',
  'Lenovo',
  'Samsung',
  'Xiaomi',
  'OnePlus',
  
  // Banking
  'HDFC Bank',
  'SBI',
  'ICICI Bank',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'JPMorgan Chase',
  'Bank of America',
  'Wells Fargo',
  'Citibank',
  
  // Healthcare
  'Apollo Hospitals',
  'Fortis Healthcare',
  'Max Healthcare',
  'Cleveland Clinic',
  'Mayo Clinic',
  'CVS Pharmacy',
  'Walgreens',
  
  // Shopping
  'Amazon',
  'Walmart',
  'Target',
  'Flipkart',
  'Myntra',
  'Nykaa',
  'Reliance Retail',
  'DMart',
  
  // Dining
  'Zomato',
  'Swiggy',
  'McDonald\'s',
  'Starbucks',
  'Domino\'s Pizza',
  'Burger King',
  'KFC',
  
  // Travel
  'MakeMyTrip',
  'Yatra',
  'Cleartrip',
  'Expedia',
  'Airbnb',
  'Oyo Rooms',
  'IndiGo',
  'Air India',
  'Delta Airlines',
  'American Airlines'
];

// Test categorization
console.log('Testing merchant categorization...\n');
console.log('Merchant | Category | Confidence | Direct Match');
console.log('--------|----------|------------|-------------');

testMerchants.forEach(merchant => {
  const result = companyCategorizer.findBestCategoryMatch(merchant);
  
  if (result) {
    console.log(`${merchant.padEnd(20)} | ${result.category.padEnd(15)} | ${(result.confidence * 100).toFixed(0)}% | ${result.isDirectMatch ? 'Yes' : 'No'}`);
  } else {
    console.log(`${merchant.padEnd(20)} | Not categorized | - | -`);
  }
});

console.log('\nTest completed.');
