const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },

    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true
    },

    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false
    },

    token_version: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },

    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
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
    tableName: 'users',
    timestamps: false
  }
);

module.exports = User;
