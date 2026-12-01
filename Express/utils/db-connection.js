// const mysql = require('mysql2');

// const connection = mysql.createConnection({
//     host:'localhost',
//     user:'root',
//     password:'Mysql25',
//     database:'testDB'
// });


// const tableQueries = [
//     `CREATE TABLE IF NOT EXISTS students (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       name VARCHAR(100) NOT NULL,
//       email VARCHAR(100) NOT NULL UNIQUE,
//       age INT NOT NULL
//   );`,
//   `CREATE TABLE IF NOT EXISTS users (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       name VARCHAR(100) NOT NULL,
//       email VARCHAR(100) NOT NULL UNIQUE
//   );`,
//   `CREATE TABLE IF NOT EXISTS buses (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       busNumber VARCHAR(50) NOT NULL UNIQUE,
//       totalSeats INT NOT NULL,
//       availableSeats INT NOT NULL
//   );`,
//   `CREATE TABLE IF NOT EXISTS bookings (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       seatNumber INT NOT NULL
//   );`,
//   `CREATE TABLE IF NOT EXISTS payments (
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       amountPaid DECIMAL(10, 2) NOT NULL,
//       paymentStatus VARCHAR(20) NOT NULL
//   );`
// ];

// connection.connect((err) => {
//   if (err) {
//     console.log('Connection failed:', err.message);
//     return;
//   }
//   console.log('Connection enabled.');

//   let completed = 0;

//   tableQueries.forEach((query) => {
//     connection.execute(query, (err) => {
//       if (err) {
//         console.log('Error creating table:', err.message);
//       } else {
//         console.log('Table created or already exists.');
//       }

//       completed++;
//       if (completed === tableQueries.length) {
//         console.log('All queries finished. Connection closed.');
//       }
//     });
//   });
// });


// module.exports = connection;

const {Sequelize} = require('sequelize');

const sequelize = new Sequelize('testDB', 'root', 'Mysql25', {
  host: 'localhost',
  dialect: 'mysql' 
});

(async () => {try{
  await sequelize.authenticate();
  console.log('Connection successful')
}
catch(err)
{

}})();

module.exports = sequelize