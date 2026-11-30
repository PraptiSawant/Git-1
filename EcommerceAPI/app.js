const express = require('express');
const userRouter = require('./routes/users');
const productRouter = require('./routes/products')
const cartRouter = require('./routes/cart')

const app = express();

app.get('/',(req,res) => {
    res.send(`Welcome to the Ecommece API!`);
});

app.use(express.static('public'));
app.use(express.json());

app.use("/users", userRouter);
app.use("/api/products", productRouter);
app.use("/cart", cartRouter);

app.use('/{*splat}', (req, res) => { res.status(404).send('<h1>404 - Page Not Found</h1>'); });

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});