const express = require('express');
const db = require('./utils/db-connection');
const path = require('path');
const expDb = require('./models/Expenses');
const expRouter = require('./routes/expense');

const app = express();

app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'view', 'Expenses.html'));
});

app.use('/expenses', expRouter);

db.sync().then(() => {
    app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
})
.catch((err) => {
    console.log(err);
})