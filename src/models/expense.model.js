const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Expense = sequelize.define(
  'Expense',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    user_id: {
      type: DataTypes.UUID,
      allowNull: false
    },

    expense_type: {
      type: DataTypes.ENUM(
        'GROCERIES',
        'FOOD',
        'TRANSPORT',
        'TICKETS',
        'MEDICAL',
        'OTHERS'
      ),
      allowNull: false
    },

    expense_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },

    amount: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false
    },

    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },

    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },

    created_by: {
      type: DataTypes.STRING(255),
      allowNull: true
    },

    updated_at: {
      type: DataTypes.DATE,
      allowNull: true
    },

    updated_by: {
      type: DataTypes.STRING(255),
      allowNull: true
    }
  },
  {
    tableName: 'expenses',
    timestamps: false,
    indexes: [
      {
        name: 'idx_expenses_user_date',
        fields: ['user_id', 'expense_date']
      }
    ]
  }
);

module.exports = Expense;
