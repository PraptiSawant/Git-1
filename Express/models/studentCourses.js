const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db-connection');


const StudentCourses = sequelize.define('StudentCourses', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  }
}, {
  timestamps: false      // Set to false since createdAt/updatedAt columns are not present
});

module.exports  = StudentCourses;