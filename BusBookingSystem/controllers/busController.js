const db = require('../utils/db-connection');

const addBus = (req,res) => {
    const {busNumber,totalSeats, availableSeats} = req.body;
    
    const insertQry = 'INSERT INTO BUses (busNumber,totalSeats, availableSeats) VALUES (?,?,?)';

    db.execute(insertQry, [busNumber,totalSeats, availableSeats], (err) => {
        if(err)
        {
            console.log(err.message);
            res.send(err.message);
            db.end();
            return;
        }

        console.log('Value has been inserted');
        res.status(200).send('Value has been inserted');
    });
}

const getAvialableSeats = (req,res) =>{
    const getQry = 'SELECT * FROM BUSES where availableSeats >= ?';

     db.execute(getQry, [req.params.seats], (err,result) => {
        if(err)
        {
            console.log(err.message);
            res.send(err.message);
            db.end();
            return;
        }

        console.log(result);
        res.status(200).send(result);
    });
}


module.exports = {
    addBus,
    getAvialableSeats
}