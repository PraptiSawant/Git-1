const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db-connection');

const user = sequelize.define('User',{
id:{
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
},
name: {
    type:DataTypes.STRING,
    allowNull:false
},
email:{
    type:DataTypes.STRING,
    allowNull:false
}
},{
      timestamps: false   
});

module.exports  = user;