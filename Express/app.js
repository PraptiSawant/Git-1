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

connection.connect((err) =>{
    if(err)
    {
        console.log('Connection failed');
        return;
    }

    console.log('Connection enabled.');

    const creationQry = `create table user (ID INT AUTO_INCREMENT PRIMARY KEY, Name VARCHAR(20), Email VARCHAR(20));`;

    connection.execute(creationQry, (err) => {
        if(err)
        {
            console.log(err);
            connection.end();
            return;
        }
        console.log('Table Created.');
    })
})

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