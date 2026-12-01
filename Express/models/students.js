const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../utils/db-connection');


const Student = sequelize.define('Student', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'students', // Matches the exact table name in testdb
  timestamps: false      // Set to false since createdAt/updatedAt columns are not present
});

module.exports  = Student;