const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Attachment = sequelize.define(
  'Attachment',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    expense_id: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true
    },

    filename: {
      type: DataTypes.STRING(255),
      allowNull: false
    },

    filetype: {
      type: DataTypes.STRING(100),
      allowNull: false
    },

    filesize: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    blob: {
      type: DataTypes.BLOB('long'),
      allowNull: false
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
    tableName: 'attachments',
    timestamps: false
  }
);

module.exports = Attachment;
