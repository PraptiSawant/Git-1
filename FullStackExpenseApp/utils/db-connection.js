const {Sequelize} = require('sequelize');

const sequelize = new Sequelize('expenseDB', 'root', 'Mysql25', {
  host: 'localhost',
  dialect: 'mysql'
});


(async () => {try{
    await sequelize.authenticate();
    console.log("Connection is succesful");
}
catch(err)
{
    console.log(err.message);
}})();

module.exports = sequelize;