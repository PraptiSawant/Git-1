const express = require('express');
const coursesRouter = require('./routes/courses');
const studentsRouter = require('./routes/students')

const app = express();

app.get('/',(req,res) => {
    res.send(`Welcome to the Student & Course Portal API!`);
});

app.use((req,res,next) =>{
    console.log(`${req.method} request made to ${req.url}`);
    next();
});

app.use("/students", studentsRouter);
app.use("/courses", coursesRouter);

app.use('/{*splat}', (req, res) => { res.status(404).send('<h1>404 - Page Not Found</h1>'); });

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});