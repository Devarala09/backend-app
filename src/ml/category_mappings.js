const { CategoryMapping } = require('../database/models');

/**
 * Get category for merchant based on direct mappings
 * @param {string} merchantName - Merchant name to look up
 * @returns {string|null} - Category ID if found, null otherwise
 */
const getCategoryForMerchant = async (merchantName) => {
  try {
    // Convert to lowercase for case-insensitive matching
    const normalizedMerchant = merchantName.toLowerCase().trim();
    
    // Find exact match first
    const exactMatch = await CategoryMapping.findOne({
      where: {
        merchant_pattern: normalizedMerchant
      }
    });
    
    if (exactMatch) {
      // Increment usage count
      await exactMatch.update({
        usage_count: exactMatch.usage_count + 1
      });
      
      return exactMatch.category;
    }
    
    // Find partial matches
    const allMappings = await CategoryMapping.findAll();
    
    for (const mapping of allMappings) {
      const pattern = mapping.merchant_pattern.toLowerCase();
      
      // Check if merchant contains pattern or pattern contains merchant
      if (normalizedMerchant.includes(pattern) || 
          (pattern.length > 4 && pattern.includes(normalizedMerchant))) {
        
        // Increment usage count
        await mapping.update({
          usage_count: mapping.usage_count + 1
        });
        
        return mapping.category;
      }
    }
    
    return null;
  } catch (error) {
    console.error('Error in getCategoryForMerchant:', error);
    return null;
  }
};

/**
 * Add or update merchant-category mapping
 * @param {string} merchantPattern - Merchant pattern to map
 * @param {string} category - Category ID
 * @param {number} confidence - Confidence score (0-1)
 * @param {string} source - Source of mapping (feedback, manual, model)
 * @returns {boolean} - Success status
 */
const addCategoryMapping = async (merchantPattern, category, confidence = 1.0, source = 'manual') => {
  try {
    const [mapping, created] = await CategoryMapping.findOrCreate({
      where: { merchant_pattern: merchantPattern },
      defaults: {
        category,
        confidence,
        source,
        usage_count: 1
      }
    });
    
    if (!created) {
      await mapping.update({
        category,
        confidence,
        source,
        usage_count: mapping.usage_count + 1
      });
    }
    
    return true;
  } catch (error) {
    console.error('Error in addCategoryMapping:', error);
    return false;
  }
};

module.exports = {
  getCategoryForMerchant,
  addCategoryMapping
};
