const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./database');

// Transaction Model
class Transaction extends Model {}
Transaction.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  transaction_id: {
    type: DataTypes.STRING(100),
    unique: true,
    allowNull: false,
    index: true
  },
  merchant_name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  amount: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  transaction_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  raw_description: {
    type: DataTypes.TEXT
  },
  // Categorization results
  predicted_category: {
    type: DataTypes.STRING(100)
  },
  confidence_score: {
    type: DataTypes.FLOAT
  },
  is_verified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  verified_category: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  // Metadata
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  updated_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  sequelize,
  modelName: 'Transaction',
  tableName: 'transactions',
  timestamps: false
});

// Feedback Model
class Feedback extends Model {}
Feedback.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  transaction_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Transaction,
      key: 'id'
    }
  },
  original_category: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  corrected_category: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  confidence_score: {
    type: DataTypes.FLOAT
  },
  user_comment: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  feedback_type: {
    type: DataTypes.STRING(50)  // correction, validation, dispute
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  sequelize,
  modelName: 'Feedback',
  tableName: 'feedbacks',
  timestamps: false
});

// Explanation Model
class Explanation extends Model {}
Explanation.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  transaction_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
    references: {
      model: Transaction,
      key: 'id'
    }
  },
  top_features: {
    type: DataTypes.TEXT  // JSON string of feature importance
  },
  explanation_text: {
    type: DataTypes.TEXT
  },
  confidence_breakdown: {
    type: DataTypes.TEXT  // JSON string of confidence per category
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  sequelize,
  modelName: 'Explanation',
  tableName: 'explanations',
  timestamps: false
});

// ModelMetrics Model
class ModelMetrics extends Model {}
ModelMetrics.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  model_version: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  accuracy: {
    type: DataTypes.FLOAT
  },
  precision: {
    type: DataTypes.FLOAT
  },
  recall: {
    type: DataTypes.FLOAT
  },
  f1_score: {
    type: DataTypes.FLOAT
  },
  macro_f1_score: {
    type: DataTypes.FLOAT
  },
  confusion_matrix: {
    type: DataTypes.TEXT  // JSON string
  },
  per_class_metrics: {
    type: DataTypes.TEXT  // JSON string
  },
  training_samples: {
    type: DataTypes.INTEGER
  },
  evaluation_samples: {
    type: DataTypes.INTEGER
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  sequelize,
  modelName: 'ModelMetrics',
  tableName: 'model_metrics',
  timestamps: false
});

// CategoryMapping Model
class CategoryMapping extends Model {}
CategoryMapping.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  merchant_pattern: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true
  },
  category: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  confidence: {
    type: DataTypes.FLOAT,
    defaultValue: 1.0
  },
  source: {
    type: DataTypes.STRING(50)  // feedback, manual, model
  },
  usage_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  updated_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  sequelize,
  modelName: 'CategoryMapping',
  tableName: 'category_mappings',
  timestamps: false
});

// Define relationships
Transaction.hasMany(Feedback, { foreignKey: 'transaction_id', as: 'feedbacks' });
Feedback.belongsTo(Transaction, { foreignKey: 'transaction_id' });

Transaction.hasOne(Explanation, { foreignKey: 'transaction_id', as: 'explanation' });
Explanation.belongsTo(Transaction, { foreignKey: 'transaction_id' });

module.exports = {
  Transaction,
  Feedback,
  Explanation,
  ModelMetrics,
  CategoryMapping
};
