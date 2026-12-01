const {DataTypes} = require('sequelize');
const sequelize = require('../utils/db-connection');

const user = sequelize.define("User", {
    id:{
        type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
    },
      username: {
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
      phno: {
        type: DataTypes.STRING,
        allowNull: true
      }
},
{
    timestamps:false
});

module.exports = user;