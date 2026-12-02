const express = require('express');
const productRouter = require('./routes/products');
const categoryRouter = require('./routes/categories');
const booksRouter = require('./routes/books');
const userRouter = require('./routes/users');
const studentRouter = require('./routes/students');
const courseRouter = require('./routes/course');

const db = require('./utils/db-connection');
require('./models')

const app = express();

app.use(express.json());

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

app.use("/users", userRouter);

app.use("/students", studentRouter);
app.use("/course", courseRouter);


db.sync({alter:true}).then(() => {
    app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
}).catch(() => {

})

app.use('/{*splat}', (req, res) => { res.status(404).send('<h1>404 - Page Not Found</h1>'); });

