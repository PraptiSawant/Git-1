const { User } = require('../models');
const bus = require('../models/buses');
const { Op } = require('sequelize'); 
const Booking = require('../models/bookings');

const addBus = async (req,res) => {

    try{
        const { busNumber, totalSeats, availableSeats } = req.body;

        const newBus = await bus.create({
        busNumber,
        totalSeats,
        availableSeats
        });

        res.status(200).send('Value has been inserted');

    }
    catch(err)
    {
        console.log(err.message);
    }
    
    // const insertQry = 'INSERT INTO BUses (busNumber,totalSeats, availableSeats) VALUES (?,?,?)';

    // db.execute(insertQry, [busNumber,totalSeats, availableSeats], (err) => {
    //     if(err)
    //     {
    //         console.log(err.message);
    //         res.send(err.message);
    //         db.end();
    //         return;
    //     }

    //     console.log('Value has been inserted');
    //     res.status(200).send('Value has been inserted');
    // });
}

const getAvialableSeats = async (req,res) =>{

    try {
        const buses = await bus.findAll({
            where :{
                availableSeats:{
                    [Op.gt]:Number(req.params.seats)
                }
            }
        });
        res.status(200).json(buses);
    }
    catch(err)
    {
        console.log(err.message);
    }
//     const getQry = 'SELECT * FROM BUSES where availableSeats >= ?';

//      db.execute(getQry, [req.params.seats], (err,result) => {
//         if(err)
//         {
//             console.log(err.message);
//             res.send(err.message);
//             db.end();
//             return;
//         }

//         console.log(result);
//         res.status(200).send(result);
//     });
}


const getAllBookingsBus = async (req,res) => {
    try {
        // Find all users
        const busId = req.params.id;

        const bookings = await Booking.findAll({
            where:{
                BusId : busId
            },
            attributes: ['id', 'seatNumber'],
            include : [
                {model:User,
            }]
        });

        res.status(200).json(bookings);
    }
    catch(err)
    {
        console.log(err.message);
    }
};


module.exports = {
    addBus,
    getAvialableSeats,
    getAllBookingsBus
}