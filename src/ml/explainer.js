const { textProcessor } = require('./text_processor');
const { classifier } = require('./model');
const { CATEGORIES_CONFIG } = require('../config/config');

class TransactionExplainer {
  constructor() {
    this.categories = CATEGORIES_CONFIG.categories;
  }

  /**
   * Generate a simple explanation for a prediction
   * @param {string} text - Transaction description
   * @returns {Object} - Explanation results
   */
  async explainSimple(text) {
    try {
      const prediction = await classifier.predict(text);
      const processedText = textProcessor.processText(text);
      
      // Find the category object
      const category = this.categories.find(cat => cat.id === prediction.predicted_category);
      const categoryName = category ? category.name : prediction.predicted_category;
      
      // Find keywords that match
      const keywords = category ? category.keywords : [];
      const tokens = processedText.split(' ');
      
      // Find matching keywords
      const matchingKeywords = keywords.filter(keyword => 
        tokens.some(token => token.includes(keyword) || keyword.includes(token))
      );
      
      // Generate explanation
      let explanation = `This transaction was classified as "${categoryName}" with ${(prediction.confidence * 100).toFixed(1)}% confidence.`;
      
      if (matchingKeywords.length > 0) {
        const keywordStr = matchingKeywords.slice(0, 3).map(k => `"${k}"`).join(', ');
        explanation += ` Key terms identified: ${keywordStr}.`;
      }
      
      if (prediction.is_high_confidence) {
        explanation += ' This is a high-confidence prediction.';
      } else {
        explanation += ' This prediction has lower confidence and may benefit from review.';
      }
      
      return {
        explanation,
        processed_text: processedText,
        matching_keywords: matchingKeywords,
        category_name: categoryName
      };
    } catch (error) {
      console.error('Error generating explanation:', error);
      return {
        explanation: 'Unable to generate explanation due to an error.',
        error: error.message
      };
    }
  }

  /**
   * Generate a detailed explanation with feature importance
   * @param {string} text - Transaction description
   * @returns {Object} - Detailed explanation
   */
  async explainDetailed(text) {
    try {
      // Get basic explanation first
      const simpleExplanation = await this.explainSimple(text);
      
      // Get prediction details
      const prediction = await classifier.predict(text);
      
      // Get alternative categories
      const alternatives = prediction.top_predictions
        .filter(pred => pred.category !== prediction.predicted_category)
        .slice(0, 2);
      
      // Generate detailed explanation
      let detailedExplanation = simpleExplanation.explanation;
      
      if (alternatives.length > 0) {
        const altStr = alternatives
          .map(alt => {
            const altCategory = this.categories.find(cat => cat.id === alt.category);
            const altName = altCategory ? altCategory.name : alt.category;
            return `${altName} (${(alt.confidence * 100).toFixed(1)}%)`;
          })
          .join(' and ');
        
        detailedExplanation += ` Alternative categories considered were ${altStr}.`;
      }
      
      // Add confidence analysis
      if (prediction.confidence > 0.9) {
        detailedExplanation += ' The model is very confident in this classification.';
      } else if (prediction.confidence > 0.7) {
        detailedExplanation += ' The model has good confidence in this classification.';
      } else if (prediction.confidence > 0.5) {
        detailedExplanation += ' The model has moderate confidence in this classification.';
      } else {
        detailedExplanation += ' The model has low confidence in this classification.';
      }
      
      return {
        ...simpleExplanation,
        detailed_explanation: detailedExplanation,
        alternatives: alternatives.map(alt => {
          const altCategory = this.categories.find(cat => cat.id === alt.category);
          return {
            category_id: alt.category,
            category_name: altCategory ? altCategory.name : alt.category,
            confidence: alt.confidence
          };
        })
      };
    } catch (error) {
      console.error('Error generating detailed explanation:', error);
      return {
        explanation: 'Unable to generate detailed explanation due to an error.',
        error: error.message
      };
    }
  }
}

// Export singleton instance
const explainer = new TransactionExplainer();
module.exports = { explainer };
