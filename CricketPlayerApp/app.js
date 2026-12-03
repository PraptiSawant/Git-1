const express = require('express');
const db = require('./utils/db-connection');
const path = require('path');
const playerRouter = require('./routes/player');
const playerDb = require('./models/player');

const app = express();

app.use(express.json());
app.use(express.static('public'));

app.use('/players', playerRouter);

app.get('/', (req,res) => {
    res.sendFile(path.join(__dirname, "view", 'index.html'));
});

db.sync().then(() =>{
    app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
})
.catch((err) => {
        console.log(err);
})