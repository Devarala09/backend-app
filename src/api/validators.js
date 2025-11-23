const { body, validationResult } = require('express-validator');

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Transaction request validation
const validateTransactionRequest = [
  body('merchant_name')
    .notEmpty()
    .withMessage('Merchant name is required')
    .isString()
    .withMessage('Merchant name must be a string'),
  body('amount')
    .optional()
    .isNumeric()
    .withMessage('Amount must be a number'),
  body('transaction_date')
    .optional()
    .isISO8601()
    .withMessage('Transaction date must be a valid ISO8601 date'),
  validate
];

// Batch prediction validation
const validateBatchPredictionRequest = [
  body('transactions')
    .notEmpty()
    .withMessage('Transactions array is required')
    .isArray()
    .withMessage('Transactions must be an array'),
  body('transactions.*.merchant_name')
    .notEmpty()
    .withMessage('Merchant name is required for each transaction')
    .isString()
    .withMessage('Merchant name must be a string'),
  body('transactions.*.amount')
    .optional()
    .isNumeric()
    .withMessage('Amount must be a number'),
  body('transactions.*.transaction_date')
    .optional()
    .isISO8601()
    .withMessage('Transaction date must be a valid ISO8601 date'),
  validate
];

// Feedback request validation
const validateFeedbackRequest = [
  body('transaction_id')
    .notEmpty()
    .withMessage('Transaction ID is required')
    .isString()
    .withMessage('Transaction ID must be a string'),
  body('correct_category')
    .notEmpty()
    .withMessage('Correct category is required')
    .isString()
    .withMessage('Correct category must be a string'),
  body('comment')
    .optional()
    .isString()
    .withMessage('Comment must be a string'),
  validate
];

module.exports = {
  validateTransactionRequest,
  validateBatchPredictionRequest,
  validateFeedbackRequest
};
