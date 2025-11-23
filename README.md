# Transaction Categorization API

A Node.js backend for AI-powered financial transaction categorization system. This API uses natural language processing to categorize financial transactions based on merchant names.

**Note:** This backend uses a simplified implementation that matches the API endpoints of the Python backend but uses only the `natural` library for classification to avoid security vulnerabilities in other NLP packages.

## Features

- Predict transaction categories based on merchant names
- Batch prediction for multiple transactions
- Confidence scores for predictions
- Explainable AI with human-readable explanations
- SQLite database for persistence

## API Endpoints

- `POST /predict`: Predict category for a single transaction
- `POST /predict/batch`: Predict categories for multiple transactions
- `GET /categories`: Get all available categories
- `GET /health`: Health check endpoint

## Prerequisites

- Node.js 16+ and npm
- SQLite (included)

## Installation

### Option 1: Local Development

1. Clone the repository:
   ```
   git clone <repository-url>
   cd backend-app
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the simplified server:

   **Option A: Using the convenience script (Windows):**
   ```
   run-server.bat
   ```
   This will start the server in a new terminal window.

   **Option B: Using npm:**
   ```
   npm start
   ```

   For development with auto-reload:
   ```
   npm run dev
   ```

4. Run tests to verify API functionality (in a separate terminal):
   ```
   npm test
   ```
   
   Make sure the server is running before running the tests.

### Option 2: Docker

1. Build and run using Docker Compose:
   ```
   docker-compose up -d
   ```

## API Usage

### Predict a Transaction Category

```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"merchant_name": "Starbucks"}'
```

Response:
```json
{
  "predicted_category": "dining",
  "confidence": 0.95,
  "is_high_confidence": true,
  "top_predictions": [
    {"category": "dining", "confidence": 0.95},
    {"category": "shopping", "confidence": 0.03},
    {"category": "other", "confidence": 0.02}
  ],
  "explanation": "This transaction was classified as \"Dining & Food\" with 95.0% confidence. Key terms identified: \"starbucks\". This is a high-confidence prediction."
}
```

### Batch Predict Multiple Transactions

```bash
curl -X POST http://localhost:8000/predict/batch \
  -H "Content-Type: application/json" \
  -d '{
    "transactions": [
      {"merchant_name": "Starbucks"},
      {"merchant_name": "Amazon"},
      {"merchant_name": "Shell"}
    ]
  }'
```

### Get Available Categories

```bash
curl http://localhost:8000/categories
```

## Project Structure

```
backend-app/
├── src/
│   ├── api/                # API routes and validators
│   ├── config/             # Configuration files
│   ├── database/           # Database models and connection
│   ├── ml/                 # Machine learning models
│   └── server.js           # Main application entry point
├── data/                   # Data storage
├── models/                 # Saved ML models
├── logs/                   # Application logs
├── .env                    # Environment variables
├── Dockerfile              # Docker configuration
├── docker-compose.yml      # Docker Compose configuration
└── package.json            # Node.js dependencies
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.
