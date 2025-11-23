# Transaction Categorization System

## Enhanced Categorization

The transaction categorization system has been updated with comprehensive data for both US and Indian companies. The system now correctly categorizes transactions based on merchant names with high accuracy.

## Key Improvements

1. **Expanded Company Database**:
   - Added 50+ top US companies across various sectors
   - Added 50+ top Indian companies across various sectors
   - Organized companies by appropriate categories

2. **Enhanced Categorization Logic**:
   - Improved direct mapping for high-confidence predictions
   - Added special handling for streaming services and entertainment companies
   - Fixed categorization issues with companies like Netflix

3. **New Categories**:
   - Added Technology (tech) as a separate category
   - Enhanced existing categories with more keywords and companies

4. **Improved Matching Algorithm**:
   - Better partial matching for company names
   - Special handling for abbreviations and shortened names
   - Prioritized entertainment categorization for streaming services

## Categories

The system now supports the following categories:

1. **Banking & Finance**: Banks, financial institutions, payment services
2. **Insurance**: Insurance companies and services
3. **Shopping & Retail**: General retail, e-commerce, department stores
4. **Utilities**: Electric, water, gas, telecom services
5. **Technology**: Tech companies, electronics, software, hardware
6. **Automotive**: Car manufacturers, auto parts, services
7. **Healthcare**: Hospitals, clinics, pharmacies, medical services
8. **Dining**: Restaurants, cafes, food delivery
9. **Travel**: Airlines, hotels, booking services, travel agencies
10. **Education**: Schools, universities, online learning platforms
11. **Groceries**: Supermarkets, grocery stores, food markets
12. **Real Estate**: Property services, rentals, housing
13. **Entertainment**: Streaming services, cinemas, media companies
14. **Fuel**: Gas stations, petroleum services
15. **Transportation**: Ride-sharing, public transport, rental services
16. **Subscription**: Recurring subscription services
17. **Other**: Uncategorized transactions

## Testing

The system has been thoroughly tested with various merchant names to ensure accurate categorization. Special attention was paid to streaming services like Netflix to ensure they are correctly categorized as entertainment.

## Usage

To categorize a transaction, send a POST request to the `/predict` endpoint with the merchant name:

```json
{
  "merchant_name": "Netflix"
}
```

The response will include the predicted category, confidence score, and explanation:

```json
{
  "predicted_category": "entertainment",
  "confidence": 0.95,
  "is_high_confidence": true,
  "top_predictions": [
    {
      "category": "entertainment",
      "confidence": 0.95
    },
    {
      "category": "dining",
      "confidence": 0.02
    },
    {
      "category": "shopping",
      "confidence": 0.02
    }
  ],
  "explanation": "Categorized as 'entertainment' because the transaction contains recognized company or keywords: Netflix."
}
```
