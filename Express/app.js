const express = require('express');
const productRouter = require('./routes/products');
const categoryRouter = require('./routes/categories');
const booksRouter = require('./routes/books');
const mysql = require('mysql2');

const app = express();

const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Mysql25',
    database:'testDB'
});


const tableQueries = [
  `CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE
  );`,
  `CREATE TABLE IF NOT EXISTS buses (
      id INT AUTO_INCREMENT PRIMARY KEY,
      busNumber VARCHAR(50) NOT NULL UNIQUE,
      totalSeats INT NOT NULL,
      availableSeats INT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS bookings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      seatNumber INT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS payments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      amountPaid DECIMAL(10, 2) NOT NULL,
      paymentStatus VARCHAR(20) NOT NULL
  );`
];

connection.connect((err) => {
  if (err) {
    console.log('Connection failed:', err.message);
    return;
  }
  console.log('Connection enabled.');

  let completed = 0;

  tableQueries.forEach((query) => {
    connection.execute(query, (err) => {
      if (err) {
        console.log('Error creating table:', err.message);
      } else {
        console.log('Table created or already exists.');
      }

      completed++;
      if (completed === tableQueries.length) {
        connection.end();
        console.log('All queries finished. Connection closed.');
      }
    });
  });
});


app.get('/welcome/:username',(req,res) => {
    const role = req.query.role;
    res.send(`Welcome ${req.params.username} your role is ${role}`);
});

app.use((req,res,next) =>{
    console.log(`${req.method} request made to ${req.url}`);
    next();
});

app.use("/products", productRouter);
app.use("/categories", categoryRouter);
app.use("/books", booksRouter);


app.use('/{*splat}', (req, res) => { res.status(404).send('<h1>404 - Page Not Found</h1>'); });

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});