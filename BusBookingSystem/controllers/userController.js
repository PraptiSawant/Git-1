const db = require('../utils/db-connection');
const User = require('../models/user');
const Booking = require('../models/bookings');
const { Bus } = require('../models');

const getAllUsers = async (req,res) =>{
    
    try {
        // Find all users
        const users = await User.findAll();
        res.status(200).send(users);
    }
    catch(err)
    {
        console.log(err.message);
    }
    // const getQry = 'SELECT * FROM USERS';

    //  db.execute(getQry, (err,result) => {
    //     if(err)
    //     {
    //         console.log(err.message);
    //         res.send(err.message);
    //         db.end();
    //         return;
    //     }

    //     console.log(result);
    //     res.status(200).send(result);
    // });
}

const addUser = async (req,res) => {

    try{
        
        const {name, email} = req.body;
        const user = await User.create({ name: name, email: email });
        res.status(200).send('Value has been inserted');
    }
    catch(err)
    {
        console.log(err.message);
    }    
    // const insertQry = 'INSERT INTO USERS (name,email) VALUES (?,?)';

    // db.execute(insertQry, [name,email], (err) => {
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

const updateUser = (req,res) =>{
    const id = req.params.id;
    const {name, email} = req.body;

    const updateQry = 'UPDATE users Set name = ? , email = ? where id = ?';

    db.execute(updateQry, [name,email,id], (err,res) => {
        if(err)
        {
            console.log(err.message);
            res.send(err.message);
            db.end();
            return;
        }

        if(res.affectedRows == 0)
        {
            res.status(404).send('user not found');
        }

        console.log('Value has been updated');
        res.status(200).send('Value has been updated');
    });

}

const delUser = (req,res) =>{
    const id = req.params.id;

    const delQry = 'DELETE FROM users where id = ?';

    db.execute(delQry, [id], (err) => {
        if(err)
        {
            console.log(err.message);
            res.send(err.message);
            db.end();
            return;
        }

        console.log('Value has been delted');
        res.status(200).send('Value has been delted');
    });

}

const getAllBookingsUser = async (req,res) => {
    try {
        // Find all users
        const userId = req.params.id;

        const bookings = await Booking.findAll({
            where:{
                UserId : userId
            },
            attributes: ['id', 'seatNumber'],
            include : [
                {model:Bus,
                attributes: ['busNumber']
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
    addUser,
    updateUser,
    delUser,
    getAllUsers,
    getAllBookingsUser
}