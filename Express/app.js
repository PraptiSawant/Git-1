const express = require('express');

const app = express();

app.get('/welcome/:username',(req,res) => {
    const role = req.query.role;
    res.send(`Welcome ${req.params.username} your role is ${role}`);
});

app.use((req,res,next) =>{
    console.log(`${req.method} request made to ${req.url}`);
    next();
});

app.get('/products',(req,res) => {
    res.send("Here is the list of all products.");
});

app.post('/products',(req,res) => {
    res.send("A new product has been created.");
});

app.get('/categories',(req,res) => {
    res.send("Here is the list of all categories.");
});

app.post('/categories',(req,res) => {
    res.send("A new category has been created.");
});

app.use('/{*splat}', (req, res) => { res.status(404).send('<h1>404 - Page Not Found</h1>'); });

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});