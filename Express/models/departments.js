const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db-connection');


const Department = sequelize.define('Department', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  timestamps: false      // Set to false since createdAt/updatedAt columns are not present
});

module.exports  = Department;