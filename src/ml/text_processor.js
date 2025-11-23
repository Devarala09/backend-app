const natural = require('natural');
const tokenizer = new natural.WordTokenizer();
const stemmer = natural.PorterStemmer;

// Common stopwords
const STOPWORDS = [
  'a', 'an', 'the', 'and', 'or', 'but', 'if', 'because', 'as', 'what', 'which',
  'this', 'that', 'these', 'those', 'then', 'just', 'so', 'than', 'such', 'when',
  'who', 'how', 'too', 'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'having', 'do', 'does', 'did', 'doing', 'would', 'should',
  'could', 'ought', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'their', 'him',
  'her', 'them', 'its', 'there', 'here', 'where', 'when', 'why', 'how', 'all',
  'any', 'both', 'each', 'few', 'more', 'most', 'some', 'such', 'no', 'nor', 'not',
  'only', 'own', 'same', 'so', 'than', 'too', 'very', 'can', 'will', 'just', 'don',
  'should', 'now', 'to', 'from', 'in', 'of', 'for', 'on', 'by', 'at', 'with'
];

// Transaction-specific stopwords
const TRANSACTION_STOPWORDS = [
  'transaction', 'payment', 'purchase', 'pos', 'debit', 'credit', 'card',
  'online', 'mobile', 'web', 'autopay', 'auto', 'pay', 'bill', 'payment',
  'inc', 'llc', 'co', 'ltd', 'corp', 'corporation', 'company'
];

class TextProcessor {
  constructor() {
    this.stopwords = new Set([...STOPWORDS, ...TRANSACTION_STOPWORDS]);
  }

  /**
   * Clean and normalize text
   * @param {string} text - Raw text to clean
   * @returns {string} - Cleaned text
   */
  cleanText(text) {
    if (!text) return '';
    
    // Convert to lowercase
    let cleaned = text.toLowerCase();
    
    // Remove special characters, numbers, and extra spaces
    cleaned = cleaned.replace(/[^\w\s]/g, ' ')  // Replace special chars with space
                     .replace(/\d+/g, ' ')      // Replace numbers with space
                     .replace(/\s+/g, ' ')      // Replace multiple spaces with single space
                     .trim();                   // Trim leading/trailing spaces
    
    return cleaned;
  }

  /**
   * Remove stopwords from text
   * @param {string} text - Text to process
   * @returns {string} - Text with stopwords removed
   */
  removeStopwords(text) {
    if (!text) return '';
    
    // Tokenize text
    const tokens = tokenizer.tokenize(text);
    
    // Filter out stopwords
    const filteredTokens = tokens.filter(token => !this.stopwords.has(token));
    
    return filteredTokens.join(' ');
  }

  /**
   * Stem words in text
   * @param {string} text - Text to process
   * @returns {string} - Text with stemmed words
   */
  stemText(text) {
    if (!text) return '';
    
    // Tokenize text
    const tokens = tokenizer.tokenize(text);
    
    // Stem tokens
    const stemmedTokens = tokens.map(token => stemmer.stem(token));
    
    return stemmedTokens.join(' ');
  }

  /**
   * Full text preprocessing pipeline
   * @param {string} text - Raw text to process
   * @returns {string} - Fully processed text
   */
  processText(text) {
    const cleaned = this.cleanText(text);
    const withoutStopwords = this.removeStopwords(cleaned);
    return withoutStopwords;
  }
}

// Export singleton instance
const textProcessor = new TextProcessor();
module.exports = { textProcessor };
