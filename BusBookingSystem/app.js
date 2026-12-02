const express = require('express');
const userRouter = require('./routes/users');
const busRouter = require('./routes/buses');
const bookingRouter = require('./routes/booking');
const db = require('./utils/db-connection');

require('./models');

const app = express();

app.use(express.json());

app.get('/welcome/:username',(req,res) => {
    const role = req.query.role;
    res.send(`Welcome ${req.params.username} your role is ${role}`);
});

app.use("/users", userRouter);
app.use("/buses", busRouter);
app.use("/booking", bookingRouter);

db.sync({alter:true}).then(() => {
    app.listen(3000, () => {
        console.log('Server is running on http://localhost:3000');
    });
}).catch((err) => {
    console.error('Sync error:', err);
});

app.use('/{*splat}', (req, res) => { res.status(404).send('<h1>404 - Page Not Found</h1>'); });
